import express from 'express';
import cors from 'cors';
import multer from 'multer';

const app = express();

app.disable('x-powered-by');
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({extended: true, limit: '100kb'}));

app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'LumiHome AI Server is running',
    environment: process.env.NODE_ENV || 'development',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/v1', (_req, res) => {
  res.status(200).json({
    success: true,
    name: 'LumiHome AI Server',
    version: '1.0.0',
    modules: ['plant-recognition', 'transplant', 'diagnosis', 'plant-care'],
  });
});

app.use((req, res) => {
  res.status(404).json({success: false, message: 'Route not found', path: req.originalUrl});
});

app.use((error, _req, res, _next) => {
  console.error('API error:', {name: error.name, message: error.message});

  if (error instanceof multer.MulterError) {
    const statusCode = error.code === 'LIMIT_FILE_SIZE' || error.code === 'LIMIT_FILE_COUNT' || error.code === 'LIMIT_PART_COUNT' ? 413: 400;

    return res.status(statusCode).json({success: false, message: 'Image upload error', error: error.message});
  }

  if (error.message === 'Only JPEG and PNG images are allowed') {
    return res.status(400).json({success: false, message: error.message});
  }

  return res.status(500).json({success: false, message: 'Internal server error'});
});

export default app;
