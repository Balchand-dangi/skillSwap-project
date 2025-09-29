const { DynamoDBClient, GetItemCommand } = require('@aws-sdk/client-dynamodb');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


const ddb = new DynamoDBClient({ region: process.env.AWS_REGION });
const TABLE = process.env.DDB_TABLE_USERS;


exports.handler = async (event) => {
try {
const { email, password } = JSON.parse(event.body);
const res = await ddb.send(new GetItemCommand({ TableName: TABLE, Key: { email: { S: email } } }));
if (!res.Item) return { statusCode: 400, body: JSON.stringify({ message: 'User not found' }) };


const valid = await bcrypt.compare(password, res.Item.password.S);
if (!valid) return { statusCode: 400, body: JSON.stringify({ message: 'Wrong password' }) };


const token = jwt.sign({ email, role: res.Item.role.S }, process.env.JWT_SECRET, { expiresIn: '2h' });
return { statusCode: 200, body: JSON.stringify({ token }) };
} catch (err) {
console.error(err);
return { statusCode: 500, body: JSON.stringify({ message: 'Login failed' }) };
}
};