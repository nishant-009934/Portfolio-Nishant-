import express from 'express';
import { createBlog, deleteBlog, getAllBlogs, getBlogBySlug, getBlogs, updateBlog } from '../controllers/blogController.js';
import { adminOnly, protect } from '../middleware/authMiddleware.js';
import { upload, uploadToCloudinary } from '../middleware/uploadMiddleware.js';

const router = express.Router();
router.route('/').get(getBlogs).post(protect, adminOnly, upload.single('coverImage'), uploadToCloudinary('portfolio/blogs'), createBlog);
router.get('/admin/all', protect, adminOnly, getAllBlogs);
router.route('/:slug').get(getBlogBySlug);
router.route('/:id').put(protect, adminOnly, upload.single('coverImage'), uploadToCloudinary('portfolio/blogs'), updateBlog).delete(protect, adminOnly, deleteBlog);

export default router;
