import AWS from 'aws-sdk';
import fs from 'fs';

const s3 = new AWS.S3();

// File business logic
export const uploadFile = async (filePath: string, bucketName: string) => {
  try {
    const fileContent = fs.readFileSync(filePath);
    const params = {
      Bucket: bucketName,
      Key: filePath.split('/').pop(),
      Body: fileContent
    };
    const data = await s3.upload(params).promise();
    return data.Location;
  } catch (error) {
    console.error('FileService: Error uploading file', error);
    throw new Error('Internal server error');
  }
};

export const downloadFile = async (bucketName: string, key: string) => {
  try {
    const params = {
      Bucket: bucketName,
      Key: key
    };
    const data = await s3.getObject(params).promise();
    return data.Body;
  } catch (error) {
    console.error('FileService: Error downloading file', error);
    throw new Error('Internal server error');
  }
};