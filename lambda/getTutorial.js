const { DynamoDBClient, ScanCommand } = require('@aws-sdk/client-dynamodb');
const jwt = require('jsonwebtoken');

const ddb = new DynamoDBClient({ region: 'eu-north-1' });

const TABLE = process.env.DDB_TABLE_TUTORIALS;

exports.handler = async (event) => {
  try {
    const token = event.headers.Authorization || '';
    jwt.verify(token, process.env.JWT_SECRET); // only validate token

    const res = await ddb.send(new ScanCommand({ TableName: TABLE, Limit: 100 }));
    const items = (res.Items || []).map(i => ({
      tutorialId: i.tutorialId.S,
      title: i.title.S,
      skillTag: i.skillTag.S,
      fileKey: i.fileKey.S,
      fileName: i.fileName.S,
      uploadedBy: i.uploadedBy.S,
      createdAt: i.createdAt.S,
      likes: Number(i.likes.N)
    }));

    items.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
    return { statusCode: 200, body: JSON.stringify({ items }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Get tutorials failed' }) };
  }
};
