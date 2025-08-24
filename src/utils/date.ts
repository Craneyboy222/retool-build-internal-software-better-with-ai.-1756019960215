import { format, parseISO } from 'date-fns';
import { Logger } from './logger';

const logger = new Logger('DateUtil');

export const formatDate = (date: Date, dateFormat: string = 'yyyy-MM-dd'): string => {
  try {
    const formatted = format(date, dateFormat);
    logger.info('Date formatted successfully');
    return formatted;
  } catch (error) {
    logger.error('Failed to format date', error);
    return '';
  }
};

export const parseDate = (dateString: string): Date | null => {
  try {
    const date = parseISO(dateString);
    logger.info('Date parsed successfully');
    return date;
  } catch (error) {
    logger.error('Failed to parse date', error);
    return null;
  }
};
