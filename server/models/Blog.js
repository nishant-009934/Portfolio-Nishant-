import mongoose from 'mongoose';

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, default: '' },
    content: { type: String, required: true },
    coverImage: { url: String, publicId: String },
    readTime: { type: Number, default: 3 },
    published: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Blog', blogSchema);
