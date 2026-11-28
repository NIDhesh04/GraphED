import { generateGraphGroundedAnswer } from '../server/geminiService.ts';
import { getGraphContextProvider, type SubjectId } from '../server/graphProvider.ts';
import { VALID_SUBJECTS, mapApiError } from '../server/apiUtils.ts';

interface ApiRequest {
  method?: string;
  body?: {
    question?: unknown;
    subject?: unknown;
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

    res.status(200).json(result);
  } catch (error) {
    const mapped = mapApiError(error);
    res.status(mapped.status).json({ error: mapped.message });
  }
}
