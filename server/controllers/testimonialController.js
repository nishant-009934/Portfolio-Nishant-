import asyncHandler from 'express-async-handler';
import Testimonial from '../models/Testimonial.js';

export const getTestimonials = asyncHandler(async (_req, res) => {
  res.json(await Testimonial.find().sort({ createdAt: -1 }));
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.create({
    name: req.body.name,
    role: req.body.role,
    company: req.body.company,
    quote: req.body.quote,
    rating: Number(req.body.rating || 5),
    avatar: req.uploadedImage
  });
  res.status(201).json(testimonial);
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) {
    res.status(404);
    throw new Error('Testimonial not found');
  }
  testimonial.name = req.body.name ?? testimonial.name;
  testimonial.role = req.body.role ?? testimonial.role;
  testimonial.company = req.body.company ?? testimonial.company;
  testimonial.quote = req.body.quote ?? testimonial.quote;
  testimonial.rating = req.body.rating ?? testimonial.rating;
  if (req.uploadedImage) testimonial.avatar = req.uploadedImage;
  res.json(await testimonial.save());
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) {
    res.status(404);
    throw new Error('Testimonial not found');
  }
  await testimonial.deleteOne();
  res.json({ message: 'Testimonial deleted' });
});
