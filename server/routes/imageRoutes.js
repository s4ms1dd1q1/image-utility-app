import { Router } from 'express';
import multer from 'multer';
import sharp from 'sharp';
import archiver from 'archiver';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDir = path.join(__dirname, '..', 'uploads');

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB
});

export const imageRouter = Router();

// POST /api/images/compress
imageRouter.post('/compress', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const quality = parseInt(req.body.quality) || 80;
    const format = req.body.format || 'jpeg';

    let pipeline = sharp(req.file.buffer);
    const meta = await sharp(req.file.buffer).metadata();

    switch (format) {
      case 'jpeg':
      case 'jpg':
        pipeline = pipeline.jpeg({ quality, mozjpeg: true });
        break;
      case 'png':
        pipeline = pipeline.png({ quality, compressionLevel: 9 });
        break;
      case 'webp':
        pipeline = pipeline.webp({ quality });
        break;
      case 'avif':
        pipeline = pipeline.avif({ quality });
        break;
      default:
        pipeline = pipeline.jpeg({ quality, mozjpeg: true });
    }

    const outputBuffer = await pipeline.toBuffer();

    res.set({
      'Content-Type': `image/${format === 'jpg' ? 'jpeg' : format}`,
      'Content-Disposition': `attachment; filename="compressed.${format}"`,
      'X-Original-Size': req.file.size.toString(),
      'X-Compressed-Size': outputBuffer.length.toString(),
      'X-Original-Width': (meta.width || 0).toString(),
      'X-Original-Height': (meta.height || 0).toString(),
      'Access-Control-Expose-Headers': 'X-Original-Size, X-Compressed-Size, X-Original-Width, X-Original-Height',
    });

    res.send(outputBuffer);
  } catch (err) {
    console.error('Compress error:', err);
    res.status(500).json({ error: 'Failed to compress image' });
  }
});

// POST /api/images/resize
imageRouter.post('/resize', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const width = req.body.width ? parseInt(req.body.width) : null;
    const height = req.body.height ? parseInt(req.body.height) : null;
    const percentage = req.body.percentage ? parseInt(req.body.percentage) : null;
    const format = req.body.format || 'jpeg';
    const quality = parseInt(req.body.quality) || 80;
    const fit = req.body.fit || 'inside';

    let pipeline = sharp(req.file.buffer);

    if (percentage) {
      const meta = await sharp(req.file.buffer).metadata();
      const newWidth = Math.round((meta.width || 0) * (percentage / 100));
      const newHeight = Math.round((meta.height || 0) * (percentage / 100));
      pipeline = pipeline.resize(newWidth, newHeight, { fit: 'fill' });
    } else if (width || height) {
      pipeline = pipeline.resize(width, height, { fit, withoutEnlargement: false });
    }

    switch (format) {
      case 'jpeg':
      case 'jpg':
        pipeline = pipeline.jpeg({ quality });
        break;
      case 'png':
        pipeline = pipeline.png({ quality });
        break;
      case 'webp':
        pipeline = pipeline.webp({ quality });
        break;
      case 'avif':
        pipeline = pipeline.avif({ quality });
        break;
    }

    const outputBuffer = await pipeline.toBuffer();
    const outputMeta = await sharp(outputBuffer).metadata();

    res.set({
      'Content-Type': `image/${format === 'jpg' ? 'jpeg' : format}`,
      'Content-Disposition': `attachment; filename="resized.${format}"`,
      'X-Output-Width': (outputMeta.width || 0).toString(),
      'X-Output-Height': (outputMeta.height || 0).toString(),
      'X-Output-Size': outputBuffer.length.toString(),
      'Access-Control-Expose-Headers': 'X-Output-Width, X-Output-Height, X-Output-Size',
    });

    res.send(outputBuffer);
  } catch (err) {
    console.error('Resize error:', err);
    res.status(500).json({ error: 'Failed to resize image' });
  }
});

// POST /api/images/convert
imageRouter.post('/convert', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });

    const format = req.body.format || 'webp';
    const quality = parseInt(req.body.quality) || 80;

    let pipeline = sharp(req.file.buffer);

    switch (format) {
      case 'jpeg':
      case 'jpg':
        pipeline = pipeline.jpeg({ quality });
        break;
      case 'png':
        pipeline = pipeline.png({ quality });
        break;
      case 'webp':
        pipeline = pipeline.webp({ quality });
        break;
      case 'avif':
        pipeline = pipeline.avif({ quality });
        break;
    }

    const outputBuffer = await pipeline.toBuffer();

    res.set({
      'Content-Type': `image/${format === 'jpg' ? 'jpeg' : format}`,
      'Content-Disposition': `attachment; filename="converted.${format}"`,
    });

    res.send(outputBuffer);
  } catch (err) {
    console.error('Convert error:', err);
    res.status(500).json({ error: 'Failed to convert image' });
  }
});

// POST /api/images/bulk
imageRouter.post('/bulk', upload.array('images', 50), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No images uploaded' });
    }

    const format = req.body.format || 'webp';
    const quality = parseInt(req.body.quality) || 80;
    const resizeWidth = req.body.width ? parseInt(req.body.width) : null;
    const resizeHeight = req.body.height ? parseInt(req.body.height) : null;

    res.set({
      'Content-Type': 'application/zip',
      'Content-Disposition': 'attachment; filename="processed-images.zip"',
    });

    const archive = archiver('zip', { zlib: { level: 5 } });
    archive.pipe(res);

    for (let i = 0; i < req.files.length; i++) {
      const file = req.files[i];
      let pipeline = sharp(file.buffer);

      if (resizeWidth || resizeHeight) {
        pipeline = pipeline.resize(resizeWidth, resizeHeight, { fit: 'inside' });
      }

      switch (format) {
        case 'jpeg':
        case 'jpg':
          pipeline = pipeline.jpeg({ quality });
          break;
        case 'png':
          pipeline = pipeline.png({ quality });
          break;
        case 'webp':
          pipeline = pipeline.webp({ quality });
          break;
        case 'avif':
          pipeline = pipeline.avif({ quality });
          break;
      }

      const outputBuffer = await pipeline.toBuffer();
      const baseName = path.parse(file.originalname).name;
      archive.append(outputBuffer, { name: `${baseName}.${format}` });
    }

    await archive.finalize();
  } catch (err) {
    console.error('Bulk error:', err);
    if (!res.headersSent) {
      res.status(500).json({ error: 'Failed to process images' });
    }
  }
});
