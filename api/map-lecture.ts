import { generateLectureConceptMap } from '../server/geminiService.ts';
import { mapApiError } from '../server/apiUtils.ts';

interface ApiRequest {
  method?: string;
  body?: {
    source?: unknown;
  };
}

interface ApiResponse {
  status(code: number): ApiResponse;
  json(body: unknown): void;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const source = typeof req.body?.source === 'string' ? req.body.source.trim() : '';
    if (!source || source.length > 300) {
      res.status(400).json({
        error: 'Please enter a YouTube URL, PDF filename, or lecture topic.',
      });
      return;
    }

    const mapped = await generateLectureConceptMap(source);
    res.status(200).json(mapped);
  } catch (error) {
    const mapped = mapApiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}
