import asyncHandler from 'express-async-handler';
import Blog from '../models/Blog.js';
import ContactMessage from '../models/ContactMessage.js';
import Project from '../models/Project.js';
import Testimonial from '../models/Testimonial.js';

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [projects, blogs, testimonials, messages, recentMessages, recentBlogs] = await Promise.all([
    Project.countDocuments(),
    Blog.countDocuments(),
    Testimonial.countDocuments(),
    ContactMessage.countDocuments(),
    ContactMessage.find().sort({ createdAt: -1 }).limit(4),
    Blog.find().sort({ createdAt: -1 }).limit(4)
  ]);

  res.json({
    stats: { projects, blogs, testimonials, messages },
    activity: [
      ...recentMessages.map((item) => ({ type: 'message', label: item.subject, createdAt: item.createdAt })),
      ...recentBlogs.map((item) => ({ type: 'blog', label: item.title, createdAt: item.createdAt }))
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 6)
  });
});
