import { Router } from 'express';
import authmiddleware from '../middleware/auth.middleware.js';
import * as taskController from '../controllers/taskController.js';

const router = Router();

const { authUser } = authmiddleware;

// All routes require authentication
router.post('/', authUser, taskController.createTask);
router.get('/', authUser, taskController.getMyTasks);
router.put('/:id', authUser, taskController.updateTask);
router.delete('/:id', authUser, taskController.deleteTask);

export default router;
