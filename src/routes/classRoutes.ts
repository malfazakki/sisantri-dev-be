import { Router } from 'express';
import {
  getClasses,
  getClassById,
  createClass,
  updateClass,
  deleteClass,
} from '../controllers/classController.js';

const router = Router();

// GET /api/classes - Get all classes
router.get('/', getClasses);

// GET /api/classes/:uuid - Get class by UUID
router.get('/:uuid', getClassById);

// POST /api/classes - Create new class
router.post('/', createClass);

// PUT /api/classes/:uuid - Update class
router.put('/:uuid', updateClass);

// DELETE /api/classes/:uuid - Delete class
router.delete('/:uuid', deleteClass);

export default router;
