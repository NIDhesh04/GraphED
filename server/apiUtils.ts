import type { SubjectId } from './graphProvider.ts';

export const VALID_SUBJECTS = new Set<SubjectId>([
  'django',
  'ml',
  'graphics',
  'python',
  'node',
  'cross-topic',
]);

export function mapApiError(error: unknown): { status: number; message: string } {
  const errObj = error as { status?: number; statusCode?: number; message?: string };
  let rawMessage = errObj?.message ?? 'Unexpected error while contacting Gemini.';

  if (rawMessage.startsWith('{')) {
    try {
      const parsed = JSON.parse(rawMessage) as { error?: { message?: string; code?: number } };
      if (parsed.error?.message) {
        rawMessage = parsed.error.message;
      }
    } catch {
      // Keep original string if not JSON
    }
  }

  if (errObj?.statusCode === 503 || rawMessage.includes('GEMINI_API_KEY')) {
    return {
      status: 503,
      message: 'Gemini API key is not configured. Please set GEMINI_API_KEY in environment variables.',
    };
  }
  if (rawMessage.includes('403') || rawMessage.includes('PERMISSION_DENIED') || rawMessage.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'Gemini API key was rejected. Please verify your GEMINI_API_KEY environment variable.',
    };
  }
  if (rawMessage.includes('429') || rawMessage.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'Gemini rate limit reached. Please wait a moment and try again.',
    };
  }
  if (rawMessage.includes('high demand') || rawMessage.includes('UNAVAILABLE')) {
    return {
      status: 503,
      message: 'Gemini is temporarily experiencing high demand. Please click Retry in a moment.',
    };
  }
  if (rawMessage.includes('404') || rawMessage.includes('NOT_FOUND')) {
    return {
      status: 502,
      message: 'Configured Gemini model was not found upstream.',
    };
  }
  return {
    status: 500,
    message: rawMessage,
  };
}
