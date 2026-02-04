const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const fs = require('fs').promises;
const path = require('path');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.mimetype === 'text/plain') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and text files are allowed'));
    }
  }
});

// Ensure uploads directory exists
const ensureUploadsDir = async () => {
  try {
    await fs.access('uploads');
  } catch {
    await fs.mkdir('uploads', { recursive: true });
  }
};

// Upload and process astrology documents for fine-tuning
router.post('/document', upload.single('document'), async (req, res) => {
  try {
    await ensureUploadsDir();
    
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }
    
    let extractedText = '';
    
    if (req.file.mimetype === 'application/pdf') {
      const dataBuffer = await fs.readFile(req.file.path);
      const pdfData = await pdfParse(dataBuffer);
      extractedText = pdfData.text;
    } else if (req.file.mimetype === 'text/plain') {
      extractedText = await fs.readFile(req.file.path, 'utf8');
    }
    
    // Save processed text for training
    const processedFileName = `processed-${Date.now()}.txt`;
    const processedPath = path.join('training_data', processedFileName);
    
    // Ensure training_data directory exists
    try {
      await fs.access('training_data');
    } catch {
      await fs.mkdir('training_data', { recursive: true });
    }
    
    await fs.writeFile(processedPath, extractedText);
    
    // Clean up original file
    await fs.unlink(req.file.path);
    
    res.json({
      message: 'Document processed successfully',
      filename: req.file.originalname,
      processedFile: processedFileName,
      textLength: extractedText.length,
      preview: extractedText.substring(0, 200) + '...'
    });
    
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Failed to process document' });
  }
});

// Get list of processed training documents
router.get('/training-data', async (req, res) => {
  try {
    const files = await fs.readdir('training_data');
    const fileDetails = await Promise.all(
      files.map(async (file) => {
        const filePath = path.join('training_data', file);
        const stats = await fs.stat(filePath);
        return {
          filename: file,
          size: stats.size,
          created: stats.birthtime,
          modified: stats.mtime
        };
      })
    );
    
    res.json(fileDetails);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve training data' });
  }
});

// Fine-tune model with uploaded documents
router.post('/fine-tune', async (req, res) => {
  try {
    const { modelType = 'openai', trainingFiles } = req.body;
    
    // This is a placeholder for fine-tuning logic
    // In a real implementation, you would:
    // 1. Prepare training data in the required format
    // 2. Upload to the AI service
    // 3. Start the fine-tuning job
    // 4. Monitor progress
    
    res.json({
      message: 'Fine-tuning job started',
      modelType,
      status: 'pending',
      jobId: `ft-${Date.now()}`,
      estimatedTime: '30-60 minutes'
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Failed to start fine-tuning' });
  }
});

module.exports = router;