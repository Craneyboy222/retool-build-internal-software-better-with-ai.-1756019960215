import { Server } from 'socket.io';
import { Logger } from './loggerService';

const io = new Server();

export class NotificationService {
  static init(server: any) {
    io.attach(server);
    io.on('connection', (socket) => {
      Logger.info('New client connected');
      socket.on('disconnect', () => {
        Logger.info('Client disconnected');
      });
    });
  }

  static sendNotification(userId: number, message: string) {
    try {
      io.to(`user_${userId}`).emit('notification', message);
      Logger.info(`Notification sent to user ${userId}`);
    } catch (error) {
      Logger.error('Error sending notification', error);
      throw new Error('Could not send notification.');
    }
  }

  // Additional notification-related methods...
}