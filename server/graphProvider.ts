export type SubjectId = 'django' | 'ml' | 'graphics' | 'python' | 'node' | 'cross-topic';
export type DomainId = 'django' | 'ml' | 'graphics' | 'python' | 'node';

export interface GraphNodeContext {
  id: string;
  label: string;
  domain: DomainId;
  source: string;
  summary: string;
}

export interface GraphEdgeContext {
  from: string;
  to: string;
  label: string;
}

export interface GraphSubgraph {
  subject: SubjectId;
  activeModuleLabel: string;
  primaryDomain: DomainId;
  fencedDomains: DomainId[];
  fencedNotes: string[];
  nodes: GraphNodeContext[];
  edges: GraphEdgeContext[];
  contextReductionNote: string;
}

/**
 * Contract for plugging in your real Neo4j + FastAPI GraphED backend later.
 * Swap InMemoryCourseGraphProvider with ExternalGraphBackendProvider (or set GRAPH_BACKEND_URL).
 */
export interface GraphContextProvider {
  retrieveSubgraph(question: string, subject: SubjectId): Promise<GraphSubgraph>;
}

const COURSE_MODULES: Record<
  DomainId,
  {
    label: string;
    nodes: GraphNodeContext[];
    edges: GraphEdgeContext[];
    doNotMixHint: string;
  }
> = {
  django: {
    label: 'Django Web Development',
    doNotMixHint:
      'Focus strictly on Django web concepts (models.Model, ORM, migrations, views, templates, URLconfs). Never mix in Machine Learning neural networks (nn.Module, training weights) or 3D Graphics geometry meshes.',
    nodes: [
      {
        id: 'django-module',
        label: 'Django Module',
        domain: 'django',
        source: 'Django Web Course · Module Index',
        summary: 'Isolated course scope for Django web backend development.',
      },
      {
        id: 'django-model',
        label: 'models.Model',
        domain: 'django',
        source: 'Django Lecture 02 · 11:30',
        summary:
          'Python class defined in models.py inheriting from django.db.models.Model that maps to a database table.',
      },
      {
        id: 'django-fields',
        label: 'Field Attributes',
        domain: 'django',
        source: 'Django Lecture 02 · 16:04',
        summary:
          'Class attributes such as CharField, IntegerField, and ForeignKey defining table columns and validation.',
      },
      {
        id: 'django-migrations',
        label: 'Schema Migrations',
        domain: 'django',
        source: 'Django Lecture 03 · 07:12',
        summary:
          'makemigrations records model changes; migrate applies SQL schema updates to the database.',
      },
      {
        id: 'django-orm',
        label: 'Django ORM',
        domain: 'django',
        source: 'Django Lecture 04 · 19:42',
        summary:
          'Translates Python object queries into SQL and binds one database connection per request thread.',
      },
      {
        id: 'django-queryset',
        label: 'Lazy QuerySet',
        domain: 'django',
        source: 'Django Lecture 04 · 26:05',
        summary:
          'Chainable query builder that defers running SQL until rows are iterated, sliced, or evaluated.',
      },
    ],
    edges: [
      { from: 'django-module', to: 'django-model', label: 'stays inside' },
      { from: 'django-model', to: 'django-fields', label: 'declares' },
      { from: 'django-fields', to: 'django-migrations', label: 'generates' },
      { from: 'django-model', to: 'django-orm', label: 'queried via' },
      { from: 'django-orm', to: 'django-queryset', label: 'evaluates lazily as' },
    ],
  },
  ml: {
    label: 'Machine Learning',
    doNotMixHint:
      'Focus strictly on Machine Learning concepts (parameterized models, nn.Module, features, loss functions, gradient descent, backpropagation, training/validation). Never mix in Django database models or 3D meshes.',
    nodes: [
      {
        id: 'ml-module',
        label: 'ML Module',
        domain: 'ml',
        source: 'Machine Learning Course · Module Index',
        summary: 'Isolated course scope for supervised learning and neural networks.',
      },
      {
        id: 'ml-model',
        label: 'nn.Module / ML Model',
        domain: 'ml',
        source: 'ML Lecture 04 · 14:08',
        summary:
          'Parameterized mathematical function (e.g. subclassing torch.nn.Module) mapping input features to predictions.',
      },
      {
        id: 'ml-weights',
        label: 'Learnable Weights & Layers',
        domain: 'ml',
        source: 'ML Lecture 04 · 18:20',
        summary:
          'Stacked linear or convolutional layers holding weight tensors tuned from training examples.',
      },
      {
        id: 'ml-loss',
        label: 'Loss Function',
        domain: 'ml',
        source: 'ML Lecture 04 · 22:50',
        summary:
          'Quantifies prediction error (e.g. Cross-Entropy or MSE) between model output and ground truth.',
      },
      {
        id: 'ml-backprop',
        label: 'Backpropagation & Optimizer',
        domain: 'ml',
        source: 'ML Lecture 05 · 09:55',
        summary:
          'Computes gradients backward through layers so SGD or Adam updates model parameters.',
      },
    ],
    edges: [
      { from: 'ml-module', to: 'ml-model', label: 'stays inside' },
      { from: 'ml-model', to: 'ml-weights', label: 'contains' },
      { from: 'ml-weights', to: 'ml-loss', label: 'evaluated by' },
      { from: 'ml-loss', to: 'ml-backprop', label: 'minimized via' },
    ],
  },
  graphics: {
    label: '3D Graphics',
    doNotMixHint:
      'Focus strictly on 3D Computer Graphics concepts (3D mesh models, vertices, triangles, normals, UV coordinates, model/view/projection matrices, shaders, materials). Never mix in Django database models or Machine Learning.',
    nodes: [
      {
        id: 'gfx-module',
        label: '3D Graphics Module',
        domain: 'graphics',
        source: '3D Graphics Course · Module Index',
        summary: 'Isolated course scope for real-time 3D geometry and rendering pipelines.',
      },
      {
        id: 'gfx-mesh',
        label: '3D Mesh Model',
        domain: 'graphics',
        source: 'Graphics Lecture 07 · 06:40',
        summary:
          '3D asset defined by vertex positions, triangle indices, surface normals, and UV texture coordinates.',
      },
      {
        id: 'gfx-uv',
        label: 'Vertices & UV Maps',
        domain: 'graphics',
        source: 'Graphics Lecture 07 · 10:15',
        summary:
          'Maps 2D texture coordinates onto 3D surface geometry so materials wrap accurately.',
      },
      {
        id: 'gfx-matrix',
        label: 'Model Matrix',
        domain: 'graphics',
        source: 'Graphics Lecture 08 · 03:50',
        summary:
          'Transforms a model from local object space into world space (translation, rotation, scale).',
      },
      {
        id: 'gfx-shader',
        label: 'Vertex & Fragment Shaders',
        domain: 'graphics',
        source: 'Graphics Lecture 08 · 14:20',
        summary:
          'GPU programs that project vertices to screen space and compute final pixel lighting.',
      },
    ],
    edges: [
      { from: 'gfx-module', to: 'gfx-mesh', label: 'stays inside' },
      { from: 'gfx-mesh', to: 'gfx-uv', label: 'built from' },
      { from: 'gfx-uv', to: 'gfx-matrix', label: 'positioned by' },
      { from: 'gfx-matrix', to: 'gfx-shader', label: 'rendered through' },
    ],
  },
  python: {
    label: 'Python Core & Flask',
    doNotMixHint:
      'Focus strictly on Python runtime internals, GIL, WSGI servers, generators, decorators, and Flask routing.',
    nodes: [
      {
        id: 'py-gil',
        label: 'Python Runtime & GIL',
        domain: 'python',
        source: 'Python Core · Lecture 02 (12:15)',
        summary:
          'Global Interpreter Lock ensures only one thread executes Python bytecode at a time inside a process.',
      },
      {
        id: 'py-wsgi',
        label: 'WSGI Worker Thread',
        domain: 'python',
        source: 'Web Servers PDF · p. 09',
        summary:
          'Synchronous web server interface (like Gunicorn) handling one HTTP request per worker thread.',
      },
      {
        id: 'py-flask',
        label: 'Flask Routing',
        domain: 'python',
        source: 'Flask Essentials · Lecture 01 (18:40)',
        summary:
          'Maps URL patterns to lightweight Python view functions via @app.route decorators without requiring an ORM.',
      },
      {
        id: 'py-decorators',
        label: 'Python Decorators',
        domain: 'python',
        source: 'Python Core · Lecture 05 (08:30)',
        summary:
          'Higher-order functions that wrap callables to add routing, logging, or auth behavior cleanly.',
      },
    ],
    edges: [
      { from: 'py-gil', to: 'py-wsgi', label: 'shapes concurrency in' },
      { from: 'py-wsgi', to: 'py-flask', label: 'serves requests for' },
      { from: 'py-decorators', to: 'py-flask', label: 'registers routes in' },
    ],
  },
  node: {
    label: 'Node.js & Express',
    doNotMixHint:
      'Focus strictly on Node.js runtime, non-blocking event loop, libuv async I/O, and Express middleware/routing.',
    nodes: [
      {
        id: 'node-loop',
        label: 'Node Event Loop',
        domain: 'node',
        source: 'Node.js Lecture 01 · 21:04',
        summary:
          'Single-threaded non-blocking loop powered by libuv that delegates I/O and runs callbacks as they complete.',
      },
      {
        id: 'node-req',
        label: 'HTTP Request',
        domain: 'node',
        source: 'Node.js Lecture 03 · 04:12',
        summary: 'Incoming client request entering the Express application pipeline.',
      },
      {
        id: 'node-stack',
        label: 'Express Middleware Stack',
        domain: 'node',
        source: 'Node.js Lecture 03 · 11:45',
        summary:
          'Ordered functions registered via app.use() that inspect or transform (req, res, next).',
      },
      {
        id: 'node-next',
        label: 'next() Callback',
        domain: 'node',
        source: 'Node.js Lecture 03 · 15:10',
        summary:
          'Passes control to the next middleware or error handler in the stack without blocking the event loop.',
      },
      {
        id: 'node-route',
        label: 'Route Handler',
        domain: 'node',
        source: 'Node.js Lecture 03 · 19:02',
        summary: 'Final endpoint handler that writes and terminates the HTTP response.',
      },
    ],
    edges: [
      { from: 'node-loop', to: 'node-stack', label: 'keeps non-blocking' },
      { from: 'node-req', to: 'node-stack', label: 'enters' },
      { from: 'node-stack', to: 'node-next', label: 'advances via' },
      { from: 'node-next', to: 'node-route', label: 'reaches' },
    ],
  },
};

const ALL_DOMAINS: DomainId[] = ['django', 'ml', 'graphics', 'python', 'node'];

class InMemoryCourseGraphProvider implements GraphContextProvider {
  async retrieveSubgraph(question: string, subject: SubjectId): Promise<GraphSubgraph> {
    if (subject === 'cross-topic') {
      const q = question.toLowerCase();
      const mentionsNode = q.includes('node') || q.includes('express') || q.includes('event loop');
      const mentionsFlask = q.includes('flask');

      const nodes: GraphNodeContext[] = [
        COURSE_MODULES.python.nodes[0], // Python Runtime & GIL
        COURSE_MODULES.python.nodes[1], // WSGI Worker Thread
        COURSE_MODULES.django.nodes[4], // Django ORM
        COURSE_MODULES.django.nodes[5], // Lazy QuerySet
        ...(mentionsFlask ? [COURSE_MODULES.python.nodes[2]] : []),
        ...(mentionsNode ? [COURSE_MODULES.node.nodes[0], COURSE_MODULES.node.nodes[2]] : []),
      ];

      const edges: GraphEdgeContext[] = [
        { from: 'py-gil', to: 'py-wsgi', label: 'runs synchronously in' },
        { from: 'py-wsgi', to: 'django-orm', label: 'binds connection per' },
        { from: 'django-orm', to: 'django-queryset', label: 'defers SQL via' },
        ...(mentionsFlask ? [{ from: 'py-wsgi', to: 'py-flask', label: 'also serves' }] : []),
        ...(mentionsNode
          ? [
              { from: 'node-loop', to: 'py-wsgi', label: 'contrasts async vs sync with' },
              { from: 'node-loop', to: 'node-stack', label: 'powers' },
            ]
          : []),
      ];

      return {
        subject: 'cross-topic',
        activeModuleLabel: 'Cross-topic Bridge (Python + Django + Node.js)',
        primaryDomain: 'python',
        fencedDomains: ['ml', 'graphics'],
        fencedNotes: [
          'Machine Learning and 3D Graphics modules stayed fenced off because the cross-topic path connects backend runtime & framework courses.',
        ],
        nodes,
        edges,
        contextReductionNote: '72% less context sent',
      };
    }

    const mod = COURSE_MODULES[subject];
    const fencedDomains = ALL_DOMAINS.filter((d) => d !== subject).slice(0, 2);
    // For ambiguous "model" subjects, explicitly highlight the classic rival modules first
    const prioritizedFenced: DomainId[] =
      subject === 'django'
        ? ['ml', 'graphics']
        : subject === 'ml'
          ? ['django', 'graphics']
          : subject === 'graphics'
            ? ['django', 'ml']
            : fencedDomains;

    return {
      subject,
      activeModuleLabel: mod.label,
      primaryDomain: subject,
      fencedDomains: prioritizedFenced,
      fencedNotes: [mod.doNotMixHint],
      nodes: mod.nodes,
      edges: mod.edges,
      contextReductionNote: '75% less context sent',
    };
  }
}

/**
 * Drop-in adapter for your external FastAPI + Neo4j GraphED backend.
 * When GRAPH_BACKEND_URL is set, calls POST ${GRAPH_BACKEND_URL}/retrieve-subgraph
 * with { question, subject } expecting a GraphSubgraph JSON payload.
 */
class ExternalGraphBackendProvider implements GraphContextProvider {
  private readonly baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl.replace(/\/+$/, '');
  }

  async retrieveSubgraph(question: string, subject: SubjectId): Promise<GraphSubgraph> {
    const res = await fetch(`${this.baseUrl}/retrieve-subgraph`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question, subject }),
    });

    if (!res.ok) {
      throw new Error(`Graph backend responded with status ${res.status}`);
    }

    return (await res.json()) as GraphSubgraph;
  }
}

export function getGraphContextProvider(): GraphContextProvider {
  const externalUrl = process.env.GRAPH_BACKEND_URL?.trim();
  if (externalUrl) {
    return new ExternalGraphBackendProvider(externalUrl);
  }
  return new InMemoryCourseGraphProvider();
}
