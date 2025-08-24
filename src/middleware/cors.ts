import cors from 'cors';

export const corsOptions = {
  origin: 'https://yourdomain.com',
  optionsSuccessStatus: 200
};

export const corsMiddleware = cors(corsOptions);