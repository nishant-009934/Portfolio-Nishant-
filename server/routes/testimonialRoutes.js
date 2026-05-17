import express from 'express';
import { createTestimonial, deleteTestimonial, getTestimonials, updateTestimonial } from '../controllers/testimonialController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';
import { upload, uploadToCloudinary } from '../middleware/uploadMiddleware.js';

const router = express.Router();
router.route('/').get(getTestimonials).post(protect, adminOnly, upload.single('avatar'), uploadToCloudinary('portfolio/testimonials'), createTestimonial);
router.route('/:id').put(protect, adminOnly, upload.single('avatar'), uploadToCloudinary('portfolio/testimonials'), updateTestimonial).delete(protect, adminOnly, deleteTestimonial);

export default router;
