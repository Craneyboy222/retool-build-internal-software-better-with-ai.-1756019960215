import { NextApiRequest, NextApiResponse } from 'next';
import { verifyToken } from '../../utils/auth';
import { pool } from '../../db';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
          return res.status(401).json({ message: 'Authorization token required' });
        }

        const decoded = verifyToken(token);
        if (!decoded || decoded.role !== 'admin') {
          return res.status(403).json({ message: 'Forbidden' });
        }

        const logsResult = await pool.query('SELECT * FROM Logs');
        res.status(200).json(logsResult.rows);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
