import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    techStack: [{ type: String, trim: true }],
    thumbnail: { url: String, publicId: String },
    githubUrl: String,
    liveUrl: String,
    featured: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model('Project', projectSchema);
