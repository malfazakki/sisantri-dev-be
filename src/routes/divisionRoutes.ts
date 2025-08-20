import { Router } from 'express';
import {
  getDivisions,
  getDivisionById,
  createDivision,
  updateDivision,
  deleteDivision,
} from '../controllers/divisionController.js';

const router = Router();

// GET /api/divisions - Get all divisions
router.get('/', getDivisions);

// GET /api/divisions/:id - Get division by ID
router.get('/:id', getDivisionById);

// POST /api/divisions - Create new division
router.post('/', createDivision);

// PUT /api/divisions/:id - Update division
router.put('/:id', updateDivision);

// DELETE /api/divisions/:id - Delete division
router.delete('/:id', deleteDivision);

export default router;
