import { Router } from 'express';
import {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
} from '../controllers/userController.js';

const router = Router();

// GET /api/users - Get all users
router.get('/', getUsers);

// GET /api/users/:uuid - Get user by UUID
router.get('/:uuid', getUserById);

// POST /api/users - Create new user
router.post('/', createUser);

// PUT /api/users/:uuid - Update user
router.put('/:uuid', updateUser);

// DELETE /api/users/:uuid - Delete user
router.delete('/:uuid', deleteUser);

export default router;
