import express from 'express';
import { createMessage, deleteMessage, getMessages, markMessageRead } from '../controllers/contactController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';

const router = express.Router();
router.route('/').post(createMessage).get(protect, adminOnly, getMessages);
router.patch('/:id/read', protect, adminOnly, markMessageRead);
router.delete('/:id', protect, adminOnly, deleteMessage);

export default router;
