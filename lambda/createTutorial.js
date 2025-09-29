const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const jwt = require('jsonwebtoken');

const ddb = new DynamoDBClient({ region: 'eu-north-1' }); 

const TABLE = process.env.DDB_TABLE_TUTORIALS;

exports.handler = async (event) => {
  try {
    const token = event.headers.Authorization || '';
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'admin') return { statusCode: 403, body: JSON.stringify({ message: 'Forbidden' }) };

    const { title, skillTag, fileKey, fileName, uploadedBy } = JSON.parse(event.body);
    const tutorialId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const item = {
      tutorialId: { S: tutorialId },
      title: { S: title },
      skillTag: { S: skillTag },
      fileKey: { S: fileKey },
      fileName: { S: fileName },
      uploadedBy: { S: uploadedBy },
      createdAt: { S: new Date().toISOString() },
      likes: { N: '0' }
    };

    await ddb.send(new PutItemCommand({ TableName: TABLE, Item: item }));
    return { statusCode: 200, body: JSON.stringify({ tutorialId }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Create tutorial failed' }) };
  }
};
