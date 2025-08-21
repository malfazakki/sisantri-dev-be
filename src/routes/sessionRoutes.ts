import { Router } from 'express';
import {
  getSessions,
  getSessionById,
  createSession,
  updateSession,
  deleteSession,
} from '../controllers/sessionController.js';

const router = Router();

// GET /api/sessions - Get all sessions
router.get('/', getSessions);

// GET /api/sessions/:uuid - Get session by UUID
router.get('/:uuid', getSessionById);

// POST /api/sessions - Create new session
router.post('/', createSession);

// PUT /api/sessions/:uuid - Update session
router.put('/:uuid', updateSession);

// DELETE /api/sessions/:uuid - Delete session
router.delete('/:uuid', deleteSession);

export default router;
