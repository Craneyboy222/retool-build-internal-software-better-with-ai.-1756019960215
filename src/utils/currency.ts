import { Logger } from './logger';

const logger = new Logger('CurrencyUtil');

export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  try {
    const formatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency
    }).format(amount);
    logger.info('Currency formatted successfully');
    return formatted;
  } catch (error) {
    logger.error('Failed to format currency', error);
    return '';
  }
};
