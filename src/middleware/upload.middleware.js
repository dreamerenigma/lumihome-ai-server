import multer from 'multer';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const uploadDirectory = path.join(os.tmpdir(), 'lumihome-ai-uploads');

fs.mkdirSync(uploadDirectory, { recursive: true });

const allowedMimeTypes = {'image/jpeg': '.jpg', 'image/png': '.png'};

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {callback(null, uploadDirectory)},

  filename: (_req, file, callback) => {
    const extension = allowedMimeTypes[file.mimetype];

    callback(null, `${randomUUID()}${extension}`);
  },
});

const fileFilter = (_req, file, callback) => {
  if (!allowedMimeTypes[file.mimetype]) {
    return callback(new Error('Only JPEG and PNG images are allowed'));
  }

  callback(null, true);
};

const upload = multer({storage, fileFilter, limits: {fileSize: 10 * 1024 * 1024, files: 5, fields: 10, parts: 15}});

export const uploadPlantImages = upload.array('images', 5);

export const cleanupUploadedFiles = async (files = []) => {
  await Promise.all(
    files.map(async (file) => {
      try {
        await fs.promises.unlink(file.path);
      } catch (error) {
        if (error.code !== 'ENOENT') {
          console.error('Temporary image cleanup error:', error.message);
        }
      }
    }),
  );
};
