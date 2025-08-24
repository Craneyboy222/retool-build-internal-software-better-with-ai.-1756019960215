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
        if (!decoded) {
          return res.status(401).json({ message: 'Invalid token' });
        }

        const productsResult = await pool.query('SELECT * FROM Projects WHERE userId = $1', [decoded.userId]);
        res.status(200).json(productsResult.rows);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
      }
      break;
    case 'POST':
      try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
          return res.status(401).json({ message: 'Authorization token required' });
        }

        const decoded = verifyToken(token);
        if (!decoded) {
          return res.status(401).json({ message: 'Invalid token' });
        }

        const { name, description } = req.body;
        if (!name || !description) {
          return res.status(400).json({ message: 'Name and description are required' });
        }

        const result = await pool.query(
          'INSERT INTO Projects (userId, name, description) VALUES ($1, $2, $3) RETURNING *',
          [decoded.userId, name, description]
        );

        res.status(201).json(result.rows[0]);
      } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal server error' });
      }
      break;
    default:
      res.setHeader('Allow', ['GET', 'POST']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
