import { Queue } from 'bull';
import { Logger } from './logger';

const logger = new Logger('QueueUtil');

export const createQueue = (name: string) => {
  try {
    const queue = new Queue(name);
    logger.info(`Queue created: ${name}`);
    return queue;
  } catch (error) {
    logger.error(`Failed to create queue: ${name}`, error);
  }
};

export const addToQueue = async (queue: Queue, data: any) => {
  try {
    await queue.add(data);
    logger.info(`Data added to queue: ${queue.name}`);
  } catch (error) {
    logger.error(`Failed to add data to queue: ${queue.name}`, error);
  }
};

export const processQueue = (queue: Queue, processFunction: Function) => {
  try {
    queue.process(processFunction);
    logger.info(`Processing queue: ${queue.name}`);
  } catch (error) {
    logger.error(`Failed to process queue: ${queue.name}`, error);
  }
};
