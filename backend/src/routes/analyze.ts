import { Router, Request, Response, NextFunction } from 'express';
import multer from 'multer';
import { analyzeAgreementWithGemini, askQuestionAboutAgreement } from '../services/geminiService.js';
import { extractTextFromPDF } from '../services/pdfService.js';
import { NOVA_CLOUD_AGREEMENT_TEXT, NOVA_CLOUD_ANALYSIS_MOCK } from '../utils/novaCloudDemo.js';

const upload = multer({
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.originalname.toLowerCase().endsWith('.pdf') || file.mimetype === 'text/plain') {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file format. Please upload a PDF or TXT file.'));
    }
  }
});

const router = Router();

/**
 * POST /api/analyze
 * Body: { text: string, title?: string, company?: string }
 */
router.post('/analyze', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { text, title, company } = req.body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      res.status(400).json({
        error: true,
        message: "No document text provided. Please paste or upload Terms & Conditions text."
      });
      return;
    }

    const analysis = await analyzeAgreementWithGemini(text, title, company);
    res.json({
      success: true,
      data: analysis,
      originalText: text
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/analyze-pdf
 * Multipart upload: field 'file'
 */
router.post('/analyze-pdf', upload.single('file'), async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({
        error: true,
        message: "No PDF file uploaded. Please select a valid PDF document."
      });
      return;
    }

    let extractedText = "";
    if (req.file.mimetype === 'text/plain' || req.file.originalname.endsWith('.txt')) {
      extractedText = req.file.buffer.toString('utf-8');
    } else {
      extractedText = await extractTextFromPDF(req.file.buffer);
    }

    const titleHint = req.file.originalname.replace(/\.(pdf|txt)$/i, '');
    const analysis = await analyzeAgreementWithGemini(extractedText, titleHint);

    res.json({
      success: true,
      data: analysis,
      originalText: extractedText
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/chat
 * Body: { text: string, question: string, previousAnalysis?: any }
 */
router.post('/chat', async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { text, question, previousAnalysis } = req.body;

    if (!text || !question) {
      res.status(400).json({
        error: true,
        message: "Both agreement text and a question are required."
      });
      return;
    }

    const answer = await askQuestionAboutAgreement(text, question, previousAnalysis);
    res.json({
      success: true,
      data: answer
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/demo
 * Returns NovaCloud demo data instantly
 */
router.get('/demo', (req: Request, res: Response) => {
  res.json({
    success: true,
    data: NOVA_CLOUD_ANALYSIS_MOCK,
    originalText: NOVA_CLOUD_AGREEMENT_TEXT
  });
});

export default router;
