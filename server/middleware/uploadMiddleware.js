import multer from 'multer';
import streamifier from 'streamifier';
import cloudinary from '../config/cloudinary.js';

const storage = multer.memoryStorage();
export const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only image uploads are allowed'));
  }
});

export const uploadToCloudinary = (folder) => (req, res, next) => {
  if (!req.file) return next();
  if (!process.env.CLOUDINARY_CLOUD_NAME) {
    req.uploadedImage = { url: '', publicId: '' };
    return next();
  }

  const stream = cloudinary.uploader.upload_stream(
    { folder, resource_type: 'image' },
    (error, result) => {
      if (error) return next(error);
      req.uploadedImage = { url: result.secure_url, publicId: result.public_id };
      next();
    }
  );
  streamifier.createReadStream(req.file.buffer).pipe(stream);
};
