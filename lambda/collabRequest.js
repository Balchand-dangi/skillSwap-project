const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const jwt = require('jsonwebtoken');

const ddb = new DynamoDBClient({ region: 'eu-north-1' }); // Hardcoded AWS region here

const TABLE = process.env.DDB_TABLE_COLLAB;

exports.handler = async (event) => {
  try {
    const token = event.headers.Authorization || '';
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { tutorialId } = JSON.parse(event.body);
    const requestId = `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const item = {
      requestId: { S: requestId },
      tutorialId: { S: tutorialId },
      requester: { S: decoded.email },
      createdAt: { S: new Date().toISOString() }
    };

    await ddb.send(new PutItemCommand({ TableName: TABLE, Item: item }));
    return { statusCode: 200, body: JSON.stringify({ message: 'Collaboration request sent' }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Collaboration request failed' }) };
  }
};
