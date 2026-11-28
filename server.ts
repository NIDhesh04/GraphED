import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  generateGraphGroundedAnswer,
  generateLectureConceptMap,
} from './server/geminiService.ts';
import { getGraphContextProvider, type SubjectId } from './server/graphProvider.ts';
import { VALID_SUBJECTS, mapApiError } from './server/apiUtils.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      graphBackendMode: process.env.GRAPH_BACKEND_URL ? 'external' : 'in-memory',
    });
  });

  app.post('/api/ask', async (req, res) => {
    try {
      const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
      const rawSubject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : 'django';

      if (!question || question.length > 500) {
        res.status(400).json({
          error: 'Please enter a question between 1 and 500 characters.',
        });
        return;
      }

      const subject: SubjectId = VALID_SUBJECTS.has(rawSubject as SubjectId)
        ? (rawSubject as SubjectId)
        : 'django';

      const graphProvider = getGraphContextProvider();
      const subgraph = await graphProvider.retrieveSubgraph(question, subject);
      const result = await generateGraphGroundedAnswer(question, subgraph);

      res.json(result);
    } catch (error) {
      const mapped = mapApiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  app.post('/api/map-lecture', async (req, res) => {
    try {
      const source = typeof req.body?.source === 'string' ? req.body.source.trim() : '';
      if (!source || source.length > 300) {
        res.status(400).json({
          error: 'Please enter a YouTube URL, PDF filename, or lecture topic.',
        });
        return;
      }

      const mapped = await generateLectureConceptMap(source);
      res.json(mapped);
    } catch (error) {
      const mapped = mapApiError(error);
      res.status(mapped.status).json({ error: mapped.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`GraphED server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
