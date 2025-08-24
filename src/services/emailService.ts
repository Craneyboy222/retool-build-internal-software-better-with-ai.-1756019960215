import nodemailer from 'nodemailer';
import { Logger } from './loggerService';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export class EmailService {
  static async sendEmail(to: string, subject: string, text: string) {
    try {
      await transporter.sendMail({ from: process.env.SMTP_USER, to, subject, text });
      Logger.info(`Email sent to ${to}`);
    } catch (error) {
      Logger.error('Error sending email', error);
      throw new Error('Email could not be sent.');
    }
  }

  // Additional email-related methods...
}