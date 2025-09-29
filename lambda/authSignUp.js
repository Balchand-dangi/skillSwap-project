const { DynamoDBClient, PutItemCommand } = require('@aws-sdk/client-dynamodb');
const bcrypt = require('bcryptjs');


const ddb = new DynamoDBClient({ region: 'eu-north-1' });

const TABLE = process.env.DDB_TABLE_USERS;


exports.handler = async (event) => {
try {
const { email, password } = JSON.parse(event.body);
const hashed = await bcrypt.hash(password, 10);
await ddb.send(new PutItemCommand({
TableName: TABLE,
Item: {
email: { S: email },
password: { S: hashed },
role: { S: 'user' }
}
}));


return { statusCode: 200, body: JSON.stringify({ message: 'Signup success' }) };
} catch (err) {
console.error(err);
return { statusCode: 500, body: JSON.stringify({ message: 'Signup failed' }) };
}
};