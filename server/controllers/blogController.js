import asyncHandler from 'express-async-handler';
import Blog from '../models/Blog.js';

const slugify = (value) => String(value || '')
  .toLowerCase()
  .trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');

const estimateReadTime = (content) => Math.max(1, Math.ceil(String(content || '').split(/\s+/).filter(Boolean).length / 220));

export const getBlogs = asyncHandler(async (req, res) => {
  const blogs = await Blog.find({ published: true }).sort({ createdAt: -1 });
  res.json(blogs);
});

export const getAllBlogs = asyncHandler(async (_req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});

export const getBlogBySlug = asyncHandler(async (req, res) => {
  const blog = await Blog.findOne({ slug: req.params.slug });
  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }
  res.json(blog);
});

export const createBlog = asyncHandler(async (req, res) => {
  const content = req.body.content || '';
  const blog = await Blog.create({
    title: req.body.title,
    slug: req.body.slug ? slugify(req.body.slug) : slugify(req.body.title),
    excerpt: req.body.excerpt,
    content,
    coverImage: req.uploadedImage,
    readTime: req.body.readTime || estimateReadTime(content),
    published: req.body.published === 'true' || req.body.published === true
  });
  res.status(201).json(blog);
});

export const updateBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }
  blog.title = req.body.title ?? blog.title;
  blog.slug = req.body.slug ? slugify(req.body.slug) : blog.slug;
  blog.excerpt = req.body.excerpt ?? blog.excerpt;
  blog.content = req.body.content ?? blog.content;
  blog.readTime = req.body.readTime || estimateReadTime(blog.content);
  if (req.body.published !== undefined) blog.published = req.body.published === 'true' || req.body.published === true;
  if (req.uploadedImage) blog.coverImage = req.uploadedImage;
  res.json(await blog.save());
});

export const deleteBlog = asyncHandler(async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) {
    res.status(404);
    throw new Error('Blog not found');
  }
  await blog.deleteOne();
  res.json({ message: 'Blog deleted' });
});
