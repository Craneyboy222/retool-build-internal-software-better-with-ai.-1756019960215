import { Logger } from './logger';

const logger = new Logger('StringUtil');

export const capitalize = (str: string): string => {
  try {
    const capitalized = str.charAt(0).toUpperCase() + str.slice(1);
    logger.info('String capitalized successfully');
    return capitalized;
  } catch (error) {
    logger.error('Failed to capitalize string', error);
    return '';
  }
};

export const slugify = (str: string): string => {
  try {
    const slug = str
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
    logger.info('String slugified successfully');
    return slug;
  } catch (error) {
    logger.error('Failed to slugify string', error);
    return '';
  }
};
