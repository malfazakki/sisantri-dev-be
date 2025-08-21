import { Router } from 'express';
import divisionRoutes from './divisionRoutes.js';
import userRoutes from './userRoutes.js';
import classRoutes from './classRoutes.js';
import sessionRoutes from './sessionRoutes.js';

const router = Router();

// Division routes
router.use('/divisions', divisionRoutes);

// User routes
router.use('/users', userRoutes);

// Class routes
router.use('/classes', classRoutes);

// Session routes
router.use('/sessions', sessionRoutes);

export default router;
