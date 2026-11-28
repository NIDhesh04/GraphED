import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import type { DomainId, GraphSubgraph, SubjectId } from './graphProvider.ts';

const PRIMARY_GEMINI_MODEL = 'gemini-4-hydrogen';
const FALLBACK_GEMINI_MODEL = 'gemini-3.1-flash-lite';

let cachedClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error(
      'GEMINI_API_KEY is not configured. Please check your API key in Settings > Secrets.'
    ) as Error & { statusCode?: number };
    err.statusCode = 503;
    throw err;
  }

  if (!cachedClient) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return cachedClient;
}

export interface AskGraphResult {
  question: string;
  subject: SubjectId;
  contextDomain: DomainId;
  fencedDomains: DomainId[];
  answer: string;
  codeSnippet?: string;
  nodes: Array<{
    id: string;
    label: string;
    domain: DomainId;
    source: string;
  }>;
  edges: Array<{
    from: string;
    to: string;
    label: string;
  }>;
  sources: string[];
  responseTimeLabel: string;
  contextSavedLabel: string;
  inScope: boolean;
}

export interface MappedLectureResult {
  title: string;
  domain: DomainId;
  concepts: string[];
  links: Array<{ from: string; to: string; rel: string }>;
}

const VALID_DOMAINS = new Set<DomainId>(['django', 'ml', 'graphics', 'python', 'node']);

function sanitizeDomain(value: string | undefined, fallback: DomainId): DomainId {
  if (value && VALID_DOMAINS.has(value as DomainId)) {
    return value as DomainId;
  }
  return fallback;
}

function isTransientOverload(error: unknown): boolean {
  const msg = error instanceof Error ? error.message : String(error);
  return (
    msg.includes('503') ||
    msg.includes('UNAVAILABLE') ||
    msg.includes('500') ||
    msg.includes('ECONNRESET') ||
    msg.includes('fetch failed')
  );
}

let primaryCooldownUntil = 0;

async function generateWithResilience<T>(
  runner: (model: string, thinkingLevel?: ThinkingLevel) => Promise<T>
): Promise<T> {
  const now = Date.now();

  if (now >= primaryCooldownUntil) {
    try {
      return await runner(PRIMARY_GEMINI_MODEL, ThinkingLevel.LOW);
    } catch (error: unknown) {
      if (!isTransientOverload(error)) {
        throw error;
      }
      // Briefly route to fast fallback for 60s while primary model recovers from 503 high demand
      primaryCooldownUntil = Date.now() + 60_000;
      try {
        return await runner(FALLBACK_GEMINI_MODEL, undefined);
      } catch {
        throw error;
      }
    }
  }

  return await runner(FALLBACK_GEMINI_MODEL, undefined);
}

export async function generateGraphGroundedAnswer(
  question: string,
  subgraph: GraphSubgraph
): Promise<AskGraphResult> {
  const ai = getGeminiClient();
  const startedAt = Date.now();

  const graphContextBlock = JSON.stringify(
    {
      activeSubject: subgraph.subject,
      activeModule: subgraph.activeModuleLabel,
      fencedOutSubjects: subgraph.fencedDomains,
      scopingRules: subgraph.fencedNotes,
      availableNodes: subgraph.nodes,
      availableEdges: subgraph.edges,
    },
    null,
    2
  );

  const systemInstruction = `You are GraphED, a course-aware AI study assistant backed by a knowledge graph.

STRICT RULES:
1. Stay strictly inside the active subject module provided in the graph context.
2. Same word, different meaning:
   - If the active subject is "django" and the user asks about a "Model" (or any overloaded term), answer ONLY about Django's database models (django.db.models.Model, fields, migrations, ORM). Explicitly note in one short phrase that unrelated courses (like Machine Learning and 3D Graphics) stayed fenced off.
   - If the active subject is "ml" and the user asks about a "Model", answer ONLY about Machine Learning models (nn.Module, learnable weights, layers, loss, backpropagation). Explicitly note that Django and 3D Graphics stayed fenced off.
   - If the active subject is "graphics" and the user asks about a "Model", answer ONLY about 3D Graphics mesh models (vertices, faces, normals, UV coordinates, model matrices, shaders). Explicitly note that Django and Machine Learning stayed fenced off.
   - If the active subject is "cross-topic", connect the dots step-by-step across the linked backend modules (e.g. Python Runtime -> WSGI Worker -> Django ORM -> Lazy QuerySet).
3. If the user asks a valid question within the active subject that goes slightly beyond the seed nodes, still answer accurately for THAT EXACT subject and construct a crisp 3-to-4 node concept path showing how the ideas connect inside that subject.
4. If the user asks about something completely unrelated to programming/courses (e.g. cooking recipes or sports), set inScope to false and politely explain that it is outside the loaded course graph rather than making up lecture citations.
5. Style: Clear, direct, smart non-expert language. 2 to 4 concise sentences for "answer". Never mention "spreading activation", "Leiden clustering", "BERTScore", "ROUGE", "NLI", "ontology", "geodesic", or "topological".
6. Include a short, practical 2–5 line "codeSnippet" when helpful for the active subject (otherwise return an empty string "").
7. Return 2 to 4 ordered "pathNodes" and connecting "pathEdges" whose "from" and "to" IDs match the IDs in "pathNodes" so the UI can draw the glowing reasoning path.`;

  const response = await generateWithResilience((model, thinkingLevel) =>
    ai.models.generateContent({
      model,
      contents: `Active graph context:\n${graphContextBlock}\n\nStudent question: "${question}"`,
      config: {
        systemInstruction,
        ...(thinkingLevel ? { thinkingConfig: { thinkingLevel } } : {}),
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: {
              type: Type.STRING,
              description: 'Concise 2-4 sentence answer strictly grounded in the active subject.',
            },
            codeSnippet: {
              type: Type.STRING,
              description: 'Optional short 2-5 line code example matching the active subject, or empty string.',
            },
            inScope: {
              type: Type.BOOLEAN,
              description: 'True if the question fits the active subject or loaded course library.',
            },
            pathNodes: {
              type: Type.ARRAY,
              description: '2 to 4 ordered concept nodes forming the reasoning path.',
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  label: { type: Type.STRING },
                  domain: {
                    type: Type.STRING,
                    description: 'One of: django, ml, graphics, python, node',
                  },
                  source: {
                    type: Type.STRING,
                    description: 'Short lecture or PDF citation such as Django Lecture 02 · 11:30',
                  },
                },
                required: ['id', 'label', 'domain', 'source'],
              },
            },
            pathEdges: {
              type: Type.ARRAY,
              description: 'Directed edges linking consecutive pathNodes.',
              items: {
                type: Type.OBJECT,
                properties: {
                  from: { type: Type.STRING },
                  to: { type: Type.STRING },
                  label: {
                    type: Type.STRING,
                    description: 'Short relationship label like stays inside, declares, built on top of',
                  },
                },
                required: ['from', 'to', 'label'],
              },
            },
            sources: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: '1 to 3 concise lecture or PDF references.',
            },
          },
          required: ['answer', 'codeSnippet', 'inScope', 'pathNodes', 'pathEdges', 'sources'],
        },
      },
    })
  );

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error('Gemini returned an empty response.');
  }

  const parsed = JSON.parse(rawText) as {
    answer: string;
    codeSnippet?: string;
    inScope: boolean;
    pathNodes: Array<{ id: string; label: string; domain: string; source: string }>;
    pathEdges: Array<{ from: string; to: string; label: string }>;
    sources: string[];
  };

  const elapsedSec = Math.max(0.4, (Date.now() - startedAt) / 1000).toFixed(1);

  const sanitizedNodes = (parsed.pathNodes ?? []).slice(0, 5).map((node, index) => ({
    id: node.id || `n-${index + 1}`,
    label: node.label || 'Concept',
    domain: sanitizeDomain(node.domain, subgraph.primaryDomain),
    source: node.source || `${subgraph.activeModuleLabel}`,
  }));

  const nodeIds = new Set(sanitizedNodes.map((n) => n.id));
  const sanitizedEdges = (parsed.pathEdges ?? []).filter(
    (edge) => nodeIds.has(edge.from) && nodeIds.has(edge.to)
  );

  return {
    question,
    subject: subgraph.subject,
    contextDomain: subgraph.primaryDomain,
    fencedDomains: subgraph.fencedDomains,
    answer: parsed.answer,
    codeSnippet: parsed.codeSnippet?.trim() ? parsed.codeSnippet.trim() : undefined,
    nodes:
      sanitizedNodes.length > 0
        ? sanitizedNodes
        : subgraph.nodes.slice(0, 3).map((n) => ({
            id: n.id,
            label: n.label,
            domain: n.domain,
            source: n.source,
          })),
    edges: sanitizedEdges,
    sources:
      parsed.sources && parsed.sources.length > 0
        ? parsed.sources.slice(0, 3)
        : [`${subgraph.activeModuleLabel} Graph`],
    responseTimeLabel: `${elapsedSec}s`,
    contextSavedLabel: parsed.inScope ? subgraph.contextReductionNote : 'Out-of-scope guard active',
    inScope: Boolean(parsed.inScope),
  };
}

export async function generateLectureConceptMap(sourceInput: string): Promise<MappedLectureResult> {
  const ai = getGeminiClient();

  const response = await generateWithResilience((model, thinkingLevel) =>
    ai.models.generateContent({
      model,
      contents: `A student submitted this lecture link, PDF filename, or topic: "${sourceInput}".
Extract a clean mini knowledge graph preview with 5 core concepts and 4 labeled directed relationships showing how ideas in that lecture connect.`,
      config: {
        systemInstruction:
          'You are GraphED mapping a lecture into a concise, accurate concept graph. Pick the closest domain tag from: django, ml, graphics, python, node. Keep concept labels short (2-4 words) and relationship labels active (e.g. "built on top of", "prerequisite for", "generates", "trained with").',
        ...(thinkingLevel ? { thinkingConfig: { thinkingLevel } } : {}),
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            domain: { type: Type.STRING },
            concepts: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            links: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  from: { type: Type.STRING },
                  to: { type: Type.STRING },
                  rel: { type: Type.STRING },
                },
                required: ['from', 'to', 'rel'],
              },
            },
          },
          required: ['title', 'domain', 'concepts', 'links'],
        },
      },
    })
  );

  const rawText = (response.text ?? '').trim();
  if (!rawText) {
    throw new Error('Gemini returned an empty concept map.');
  }

  const parsed = JSON.parse(rawText) as {
    title: string;
    domain: string;
    concepts: string[];
    links: Array<{ from: string; to: string; rel: string }>;
  };

  return {
    title: parsed.title || sourceInput,
    domain: sanitizeDomain(parsed.domain, 'django'),
    concepts: (parsed.concepts ?? []).slice(0, 5),
    links: (parsed.links ?? []).slice(0, 4),
  };
}
