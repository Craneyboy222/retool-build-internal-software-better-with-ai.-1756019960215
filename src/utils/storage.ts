import { S3 } from 'aws-sdk';
import { Logger } from './logger';

const s3 = new S3();
const logger = new Logger('StorageUtil');

export const uploadFile = async (bucket: string, key: string, body: Buffer) => {
  try {
    const params = { Bucket: bucket, Key: key, Body: body };
    await s3.upload(params).promise();
    logger.info(`File uploaded to ${bucket}/${key}`);
  } catch (error) {
    logger.error(`Failed to upload file to ${bucket}/${key}`, error);
  }
};

export const downloadFile = async (bucket: string, key: string): Promise<Buffer | null> => {
  try {
    const params = { Bucket: bucket, Key: key };
    const data = await s3.getObject(params).promise();
    logger.info(`File downloaded from ${bucket}/${key}`);
    return data.Body as Buffer;
  } catch (error) {
    logger.error(`Failed to download file from ${bucket}/${key}`, error);
    return null;
  }
};
