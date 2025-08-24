import { Logger } from './logger';

const logger = new Logger('FormattingUtil');

export const formatJSON = (data: any): string => {
  try {
    const formatted = JSON.stringify(data, null, 2);
    logger.info('JSON formatted successfully');
    return formatted;
  } catch (error) {
    logger.error('Failed to format JSON', error);
    return '';
  }
};

export const formatNumber = (number: number, decimals: number = 2): string => {
  try {
    const formatted = number.toFixed(decimals);
    logger.info('Number formatted successfully');
    return formatted;
  } catch (error) {
    logger.error('Failed to format number', error);
    return '';
  }
};
