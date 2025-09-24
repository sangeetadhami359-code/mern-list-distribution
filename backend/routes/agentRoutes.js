import express from 'express';
import { createAgent, getAgents } from '../controllers/agentController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(protect, admin, createAgent).get(protect, admin, getAgents);

export default router;