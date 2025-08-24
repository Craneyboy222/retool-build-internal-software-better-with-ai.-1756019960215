import { Logs } from '../models';

// Analytics business logic
export const trackUserAction = async (userId: string, action: string) => {
  try {
    await Logs.create({ userId, action, timestamp: new Date() });
  } catch (error) {
    console.error('AnalyticsService: Error tracking user action', error);
  }
};

export const generateReport = async (startDate: Date, endDate: Date) => {
  try {
    const logs = await Logs.findAll({
      where: { timestamp: { $between: [startDate, endDate] } }
    });
    return logs;
  } catch (error) {
    console.error('AnalyticsService: Error generating report', error);
    throw new Error('Internal server error');
  }
};