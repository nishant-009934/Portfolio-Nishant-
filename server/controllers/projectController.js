import asyncHandler from 'express-async-handler';
import Project from '../models/Project.js';

const parseTags = (value) => (Array.isArray(value) ? value : String(value || '').split(','))
  .map((tag) => tag.trim())
  .filter(Boolean);

export const getProjects = asyncHandler(async (req, res) => {
  const filter = req.query.featured === 'true' ? { featured: true } : {};
  const projects = await Project.find(filter).sort({ createdAt: -1 });
  res.json(projects);
});

export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  res.json(project);
});

export const createProject = asyncHandler(async (req, res) => {
  const project = await Project.create({
    title: req.body.title,
    description: req.body.description,
    techStack: parseTags(req.body.techStack),
    githubUrl: req.body.githubUrl,
    liveUrl: req.body.liveUrl,
    featured: req.body.featured === 'true' || req.body.featured === true,
    thumbnail: req.uploadedImage
  });
  res.status(201).json(project);
});

export const updateProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  project.title = req.body.title ?? project.title;
  project.description = req.body.description ?? project.description;
  project.techStack = req.body.techStack ? parseTags(req.body.techStack) : project.techStack;
  project.githubUrl = req.body.githubUrl ?? project.githubUrl;
  project.liveUrl = req.body.liveUrl ?? project.liveUrl;
  if (req.body.featured !== undefined) project.featured = req.body.featured === 'true' || req.body.featured === true;
  if (req.uploadedImage) project.thumbnail = req.uploadedImage;
  res.json(await project.save());
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }
  await project.deleteOne();
  res.json({ message: 'Project deleted' });
});
