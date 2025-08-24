import { Logger } from './logger';

const logger = new Logger('ArrayUtil');

export const uniqueArray = <T>(arr: T[]): T[] => {
  try {
    const unique = Array.from(new Set(arr));
    logger.info('Array deduplicated successfully');
    return unique;
  } catch (error) {
    logger.error('Failed to deduplicate array', error);
    return [];
  }
};

export const chunkArray = <T>(arr: T[], chunkSize: number): T[][] => {
  try {
    const chunks: T[][] = [];
    for (let i = 0; i < arr.length; i += chunkSize) {
      chunks.push(arr.slice(i, i + chunkSize));
    }
    logger.info('Array chunked successfully');
    return chunks;
  } catch (error) {
    logger.error('Failed to chunk array', error);
    return [];
  }
};
