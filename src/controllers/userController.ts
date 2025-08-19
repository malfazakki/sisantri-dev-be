import { Request, Response, NextFunction } from 'express';
import pool from '../config/db';

export const getUsers = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await pool.query('SELECT * FROM \"User"\ LIMIT 10');
    res.json(result.rows);
  } catch (error) {}
};
