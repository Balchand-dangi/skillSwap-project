const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const s3 = new S3Client({ region: 'eu-north-1' }); 
const BUCKET = process.env.S3_BUCKET;

exports.handler = async (event) => {
  try {
    const { filename, contentType } = JSON.parse(event.body);
    const key = `uploads/${Date.now()}_${filename.replace(/[^a-zA-Z0-9.\-_]/g, '_')}`;

    const cmd = new PutObjectCommand({ Bucket: BUCKET, Key: key, ContentType: contentType || 'application/octet-stream' });
    const url = await getSignedUrl(s3, cmd, { expiresIn: 300 });

    return { statusCode: 200, body: JSON.stringify({ url, key }) };
  } catch (err) {
    console.error(err);
    return { statusCode: 500, body: JSON.stringify({ message: 'Error generating presigned URL' }) };
  }
};
