import asyncHandler from 'express-async-handler';
import ContactMessage from '../models/ContactMessage.js';

export const createMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.create(req.body);
  res.status(201).json(message);
});

export const getMessages = asyncHandler(async (_req, res) => {
  res.json(await ContactMessage.find().sort({ createdAt: -1 }));
});

export const markMessageRead = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error('Message not found');
  }
  message.read = true;
  res.json(await message.save());
});

export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await ContactMessage.findById(req.params.id);
  if (!message) {
    res.status(404);
    throw new Error('Message not found');
  }
  await message.deleteOne();
  res.json({ message: 'Contact message deleted' });
});
