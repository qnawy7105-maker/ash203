/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON bodies
app.use(express.json());

// Initialize Gemini Client
const aiApiKey = process.env.GEMINI_API_KEY;
let aiClient: GoogleGenAI | null = null;

function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    if (!aiApiKey) {
      console.warn('Warning: GEMINI_API_KEY environment variable is not defined.');
    }
    aiClient = new GoogleGenAI({
      apiKey: aiApiKey || 'MOCK_KEY_FOR_LINT_PASS',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// ── Secure Server-Side Gemini Proxy Endpoints ──

// General content generation (product desc, blog excerpts, page stories etc.)
app.post('/api/ai/generate', async (req, res) => {
  try {
    const { prompt, systemInstruction } = req.body;
    if (!prompt) {
      res.status(400).json({ error: 'Prompt is required' });
      return;
    }

    const ai = getAiClient();
    const result = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: systemInstruction ? { systemInstruction } : undefined,
    });

    res.json({ text: result.text || '' });
  } catch (error: any) {
    console.error('Error generating AI content:', error);
    res.status(500).json({ error: error?.message || 'Failed to generate content' });
  }
});

// Composed newsletter generating both a subject & body
app.post('/api/ai/newsletter', async (req, res) => {
  try {
    const ai = getAiClient();
    const result = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: 'اكتب موضوعاً وجسماً لنشرة بريدية إبداعية باللغة العربية لعلامة ترياق للخلطات العشبية الفاخرة. تتضمن النشرة نصيحة صحية مفيدة لإرخاء الأعصاب والتوازن وعرضاً ترويجياً لطيفاً لخلطتنا الجديدة. يجب أن تكون الاستجابة بصيغة JSON نظيفة فقط مع الحقلين التاليين subject و body.',
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'OBJECT' as any,
          properties: {
            subject: { type: 'STRING' as any, description: 'موضوع النشرة البريدية الملهم' },
            body: { type: 'STRING' as any, description: 'نص رسالة النشرة البريدية بطريقة فريدة وعذبة' },
          },
          required: ['subject', 'body'],
        },
      },
    });

    const parsedData = JSON.parse(result.text || '{}');
    res.json(parsedData);
  } catch (error: any) {
    console.error('Error composing AI newsletter:', error);
    res.status(500).json({ error: error?.message || 'Failed to compose newsletter' });
  }
});

// ── Mount Vite Middleware or Serve Static Build ──
async function serveApp() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server starting on port ${PORT}`);
  });
}

serveApp().catch((err) => {
  console.error('Failed to boot application server:', err);
});
