export type DomainId = 'django' | 'python' | 'ml' | 'graphics' | 'node';

export interface DomainTheme {
  id: DomainId;
  label: string;
  shortLabel: string;
  hexDark: string;
  hexLight: string;
  textClass: string;
  borderClass: string;
  bgSoftClass: string;
  dotClass: string;
}

export const DOMAIN_THEMES: Record<DomainId, DomainTheme> = {
  django: {
    id: 'django',
    label: 'Django Web',
    shortLabel: 'Django',
    hexDark: '#2DD4BF',
    hexLight: '#0D9488',
    textClass: 'text-teal-700 dark:text-teal-300',
    borderClass: 'border-teal-500/40 dark:border-teal-400/40',
    bgSoftClass: 'bg-teal-500/10 dark:bg-teal-400/12',
    dotClass: 'bg-teal-600 dark:bg-teal-400',
  },
  python: {
    id: 'python',
    label: 'Python Runtime',
    shortLabel: 'Python',
    hexDark: '#A78BFA',
    hexLight: '#7C3AED',
    textClass: 'text-violet-700 dark:text-violet-300',
    borderClass: 'border-violet-500/40 dark:border-violet-400/40',
    bgSoftClass: 'bg-violet-500/10 dark:bg-violet-400/12',
    dotClass: 'bg-violet-600 dark:bg-violet-400',
  },
  ml: {
    id: 'ml',
    label: 'Machine Learning',
    shortLabel: 'ML',
    hexDark: '#FBBF24',
    hexLight: '#D97706',
    textClass: 'text-amber-700 dark:text-amber-300',
    borderClass: 'border-amber-500/40 dark:border-amber-400/40',
    bgSoftClass: 'bg-amber-500/10 dark:bg-amber-400/12',
    dotClass: 'bg-amber-600 dark:bg-amber-400',
  },
  graphics: {
    id: 'graphics',
    label: '3D Graphics',
    shortLabel: 'Graphics',
    hexDark: '#F472B6',
    hexLight: '#DB2777',
    textClass: 'text-pink-700 dark:text-pink-300',
    borderClass: 'border-pink-500/40 dark:border-pink-400/40',
    bgSoftClass: 'bg-pink-500/10 dark:bg-pink-400/12',
    dotClass: 'bg-pink-600 dark:bg-pink-400',
  },
  node: {
    id: 'node',
    label: 'Node.js & Express',
    shortLabel: 'Node.js',
    hexDark: '#38BDF8',
    hexLight: '#0284C7',
    textClass: 'text-sky-700 dark:text-sky-300',
    borderClass: 'border-sky-500/40 dark:border-sky-400/40',
    bgSoftClass: 'bg-sky-500/10 dark:bg-sky-400/12',
    dotClass: 'bg-sky-600 dark:bg-sky-400',
  },
};

export interface HeroHeadlineOption {
  id: 'connect' | 'context' | 'work';
  angle: string;
  headline: string;
  subheadline: string;
}

export const HERO_HEADLINE_OPTIONS: HeroHeadlineOption[] = [
  {
    id: 'connect',
    angle: 'Answers that connect the dots',
    headline: 'Answers that connect the dots, not just match words.',
    subheadline:
      'Drop in your lectures or PDFs. GraphED maps every concept so answers stay grounded and show their work.',
  },
  {
    id: 'context',
    angle: 'Same word, different meaning',
    headline: 'Same word, different course. Answers that stay in context.',
    subheadline:
      'GraphED maps your videos and PDFs by module so Django never gets tangled with Machine Learning.',
  },
  {
    id: 'work',
    angle: 'See why the AI said what it said',
    headline: 'See the exact path behind every answer.',
    subheadline:
      'Turn lecture videos and PDFs into a living concept map where every AI answer shows its work.',
  },
];

export interface HeroGraphNode {
  id: string;
  label: string;
  domain: DomainId;
  x: number;
  y: number;
  summary: string;
  source: string;
  mobileVisible?: boolean;
}

export interface HeroGraphEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  onActivePath?: boolean;
  step?: number;
}

export const HERO_GRAPH_NODES: HeroGraphNode[] = [
  {
    id: 'py-runtime',
    label: 'Python Runtime',
    domain: 'python',
    x: 112,
    y: 120,
    summary: 'Executes Python bytecode inside one thread at a time via the Global Interpreter Lock.',
    source: 'Python Internals · 08:14',
    mobileVisible: true,
  },
  {
    id: 'wsgi-worker',
    label: 'WSGI Worker',
    domain: 'python',
    x: 274,
    y: 92,
    summary: 'Handles one synchronous HTTP request per worker thread before returning a response.',
    source: 'Web Servers PDF · p. 11',
    mobileVisible: true,
  },
  {
    id: 'django-orm',
    label: 'Django ORM',
    domain: 'django',
    x: 428,
    y: 164,
    summary: 'Translates Python classes into SQL and binds one database connection per active request thread.',
    source: 'Django Lecture 04 · 19:42',
    mobileVisible: true,
  },
  {
    id: 'queryset',
    label: 'Lazy QuerySet',
    domain: 'django',
    x: 562,
    y: 256,
    summary: 'Delays running SQL until iterated or sliced, keeping synchronous blocking short.',
    source: 'Django Lecture 04 · 26:05',
    mobileVisible: true,
  },
  {
    id: 'django-model',
    label: 'models.Model',
    domain: 'django',
    x: 348,
    y: 286,
    summary: 'Defines database schema fields and relationships in Django’s models.py.',
    source: 'Django Lecture 02 · 11:30',
    mobileVisible: true,
  },
  {
    id: 'ml-model',
    label: 'nn.Module',
    domain: 'ml',
    x: 126,
    y: 268,
    summary: 'Base class for neural network models in PyTorch — fenced outside Django queries.',
    source: 'ML Foundations · 14:08',
    mobileVisible: false,
  },
  {
    id: 'ml-loss',
    label: 'Loss Function',
    domain: 'ml',
    x: 204,
    y: 356,
    summary: 'Measures prediction error during gradient descent training loops.',
    source: 'ML Foundations · 22:50',
    mobileVisible: false,
  },
  {
    id: 'mesh-model',
    label: '3D Mesh Model',
    domain: 'graphics',
    x: 536,
    y: 86,
    summary: 'Collection of vertices, edges, and faces rendered in a 3D scene.',
    source: 'Graphics Lecture 07 · 06:40',
    mobileVisible: false,
  },
];

export const HERO_GRAPH_EDGES: HeroGraphEdge[] = [
  {
    id: 'e1',
    from: 'py-runtime',
    to: 'wsgi-worker',
    label: 'runs inside',
    onActivePath: true,
    step: 1,
  },
  {
    id: 'e2',
    from: 'wsgi-worker',
    to: 'django-orm',
    label: 'binds thread to',
    onActivePath: true,
    step: 2,
  },
  {
    id: 'e3',
    from: 'django-orm',
    to: 'queryset',
    label: 'evaluates via',
    onActivePath: true,
    step: 3,
  },
  {
    id: 'e4',
    from: 'django-model',
    to: 'django-orm',
    label: 'defines schema for',
  },
  {
    id: 'e5',
    from: 'django-model',
    to: 'queryset',
    label: 'returns',
  },
  {
    id: 'e6',
    from: 'ml-model',
    to: 'ml-loss',
    label: 'trained with',
  },
  {
    id: 'e7',
    from: 'py-runtime',
    to: 'ml-model',
    label: 'hosts',
  },
  {
    id: 'e8',
    from: 'mesh-model',
    to: 'django-orm',
    label: 'unrelated module',
  },
];

export interface ExplorerNode {
  id: string;
  label: string;
  domain: DomainId;
  x: number;
  y: number;
  source: string;
  summary: string;
  exampleQuestion: string;
}

export interface ExplorerEdge {
  id: string;
  source: string;
  target: string;
  label: string;
}

export const EXPLORER_NODES: ExplorerNode[] = [
  {
    id: 'python-gil',
    label: 'Python Runtime & GIL',
    domain: 'python',
    x: 150,
    y: 120,
    source: 'Python Core · Lecture 02 (12:15)',
    summary: 'Coordinates memory safety by letting one thread run Python bytecode at a time.',
    exampleQuestion: 'Why do CPU-heavy Django views block other requests?',
  },
  {
    id: 'wsgi',
    label: 'WSGI Server',
    domain: 'python',
    x: 310,
    y: 88,
    source: 'Python Web · PDF p. 09',
    summary: 'Standard interface connecting web servers like Gunicorn to Python web frameworks.',
    exampleQuestion: 'How does Gunicorn pass requests into Flask or Django?',
  },
  {
    id: 'flask-route',
    label: 'Flask Routing',
    domain: 'python',
    x: 140,
    y: 250,
    source: 'Flask Essentials · Lecture 01 (18:40)',
    summary: 'Maps URL patterns directly to lightweight Python view functions using decorators.',
    exampleQuestion: 'How is Flask routing different from Django URLconfs?',
  },
  {
    id: 'django-orm',
    label: 'Django ORM',
    domain: 'django',
    x: 470,
    y: 165,
    source: 'Django Web · Lecture 04 (19:42)',
    summary: 'Maps Python model classes to relational database tables and builds SQL queries.',
    exampleQuestion: 'How does Django translate Python filters into SQL?',
  },
  {
    id: 'django-model',
    label: 'Django Model',
    domain: 'django',
    x: 365,
    y: 280,
    source: 'Django Web · Lecture 02 (11:30)',
    summary: 'A Python class subclassing models.Model that defines table columns and constraints.',
    exampleQuestion: 'How do I define a Model in Django?',
  },
  {
    id: 'migrations',
    label: 'Schema Migrations',
    domain: 'django',
    x: 525,
    y: 320,
    source: 'Django Web · Lecture 03 (07:12)',
    summary: 'Versioned Python files that safely apply Django Model changes to your database.',
    exampleQuestion: 'What happens after I add a field to models.py?',
  },
  {
    id: 'queryset',
    label: 'Lazy QuerySet',
    domain: 'django',
    x: 635,
    y: 195,
    source: 'Django Web · Lecture 04 (26:05)',
    summary: 'Holds an unevaluated database query until your view loops over or slices results.',
    exampleQuestion: 'Why does chaining .filter() not hit the database immediately?',
  },
  {
    id: 'express',
    label: 'Express Middleware',
    domain: 'node',
    x: 690,
    y: 85,
    source: 'Node.js Course · Lecture 03 (15:10)',
    summary: 'Sequential functions that inspect or modify req/res and call next() to continue.',
    exampleQuestion: 'How does Express handle middleware in Node.js?',
  },
  {
    id: 'event-loop',
    label: 'Node Event Loop',
    domain: 'node',
    x: 530,
    y: 65,
    source: 'Node.js Course · Lecture 01 (21:04)',
    summary: 'Handles non-blocking I/O callbacks on a single thread without waiting for slow queries.',
    exampleQuestion: 'How does Node.js stay responsive without multi-threading?',
  },
  {
    id: 'nn-model',
    label: 'ML Neural Model',
    domain: 'ml',
    x: 165,
    y: 385,
    source: 'Machine Learning · Lecture 04 (14:08)',
    summary: 'Parameterized network layers trained on data to minimize prediction loss.',
    exampleQuestion: 'What is a Model in Machine Learning?',
  },
  {
    id: 'backprop',
    label: 'Backpropagation',
    domain: 'ml',
    x: 330,
    y: 410,
    source: 'Machine Learning · Lecture 05 (09:55)',
    summary: 'Computes gradients backward through layers so the optimizer updates model weights.',
    exampleQuestion: 'How do weights update after computing loss?',
  },
  {
    id: 'mesh-model',
    label: '3D Mesh Model',
    domain: 'graphics',
    x: 680,
    y: 365,
    source: '3D Graphics · Lecture 07 (06:40)',
    summary: 'Geometry representation built from vertices, triangles, normals, and UV maps.',
    exampleQuestion: 'What is a Model in 3D Graphics?',
  },
];

export const EXPLORER_EDGES: ExplorerEdge[] = [
  { id: 'x1', source: 'python-gil', target: 'wsgi', label: 'shapes concurrency in' },
  { id: 'x2', source: 'wsgi', target: 'django-orm', label: 'built on top of' },
  { id: 'x3', source: 'wsgi', target: 'flask-route', label: 'serves requests for' },
  { id: 'x4', source: 'python-gil', target: 'flask-route', label: 'prerequisite for' },
  { id: 'x5', source: 'django-model', target: 'django-orm', label: 'registers schema in' },
  { id: 'x6', source: 'django-model', target: 'migrations', label: 'generates' },
  { id: 'x7', source: 'django-orm', target: 'queryset', label: 'returns' },
  { id: 'x8', source: 'migrations', target: 'queryset', label: 'prerequisite for' },
  { id: 'x9', source: 'event-loop', target: 'express', label: 'powers' },
  { id: 'x10', source: 'event-loop', target: 'wsgi', label: 'contrasts with' },
  { id: 'x11', source: 'nn-model', target: 'backprop', label: 'trained with' },
  { id: 'x12', source: 'python-gil', target: 'nn-model', label: 'runs orchestration for' },
];

export interface DemoPathNode {
  id: string;
  label: string;
  domain: DomainId;
  source: string;
}

export interface DemoPathEdge {
  from: string;
  to: string;
  label: string;
}

export interface DemoScenario {
  id: string;
  category: 'Simple' | 'Same word, different meaning' | 'Multi-hop';
  question: string;
  contextLabel?: string;
  contextDomain: DomainId;
  fencedDomains: DomainId[];
  answer: string;
  codeSnippet?: string;
  nodes: DemoPathNode[];
  edges: DemoPathEdge[];
  sources: string[];
  responseTimeLabel: string;
  contextSavedLabel: string;
}

export const DEMO_SCENARIOS: Record<string, DemoScenario> = {
  simple: {
    id: 'simple',
    category: 'Simple',
    question: 'How does Express handle middleware in Node.js?',
    contextDomain: 'node',
    fencedDomains: ['ml', 'graphics'],
    answer:
      'Express passes every incoming HTTP request through a stack of middleware functions in the exact order you register them with app.use(). Each function receives (req, res, next), performs work like authentication or JSON parsing, and calls next() to hand control to the following layer — or sends a response to finish early.',
    codeSnippet: `app.use((req, res, next) => {\n  req.requestTime = Date.now();\n  next();\n});`,
    nodes: [
      { id: 'n1', label: 'HTTP Request', domain: 'node', source: 'Node.js Lecture 03 · 04:12' },
      { id: 'n2', label: 'app.use() Stack', domain: 'node', source: 'Node.js Lecture 03 · 11:45' },
      { id: 'n3', label: 'next() Callback', domain: 'node', source: 'Node.js Lecture 03 · 15:10' },
      { id: 'n4', label: 'Route Handler', domain: 'node', source: 'Node.js Lecture 03 · 19:02' },
    ],
    edges: [
      { from: 'n1', to: 'n2', label: 'enters' },
      { from: 'n2', to: 'n3', label: 'advances via' },
      { from: 'n3', to: 'n4', label: 'reaches' },
    ],
    sources: ['Node.js Lecture 03 · 11:45–19:02', 'Express Guide PDF · p. 6'],
    responseTimeLabel: '8.4s',
    contextSavedLabel: '78% less context sent',
  },
  ambiguous_django: {
    id: 'ambiguous_django',
    category: 'Same word, different meaning',
    question: 'What is a Model?',
    contextLabel: 'Studying Django',
    contextDomain: 'django',
    fencedDomains: ['ml', 'graphics'],
    answer:
      'In your Django course, a Model is a Python class in models.py that inherits from django.db.models.Model. Each class maps to one database table, and each attribute defines a column with validation rules. Machine Learning and 3D Graphics lectures were fenced off so they did not bleed into this answer.',
    codeSnippet: `class Course(models.Model):\n  title = models.CharField(max_length=120)\n  published = models.BooleanField(default=True)`,
    nodes: [
      { id: 'd1', label: 'Django Module', domain: 'django', source: 'Course boundary active' },
      { id: 'd2', label: 'models.Model', domain: 'django', source: 'Django Lecture 02 · 11:30' },
      { id: 'd3', label: 'Field Attributes', domain: 'django', source: 'Django Lecture 02 · 16:04' },
      { id: 'd4', label: 'SQL Table Schema', domain: 'django', source: 'Django Lecture 03 · 07:12' },
    ],
    edges: [
      { from: 'd1', to: 'd2', label: 'stays inside' },
      { from: 'd2', to: 'd3', label: 'declares' },
      { from: 'd3', to: 'd4', label: 'migrates to' },
    ],
    sources: ['Django Lecture 02 · 11:30', 'Django Lecture 03 · 07:12'],
    responseTimeLabel: '9.1s',
    contextSavedLabel: '74% less context sent',
  },
  ambiguous_ml: {
    id: 'ambiguous_ml',
    category: 'Same word, different meaning',
    question: 'What is a Model?',
    contextLabel: 'Studying Machine Learning',
    contextDomain: 'ml',
    fencedDomains: ['django', 'graphics'],
    answer:
      'In your Machine Learning course, a Model is a mathematical function with learnable weights (such as a subclass of nn.Module) that maps input features to predictions. You train it by comparing predictions against a loss function and adjusting weights through backpropagation. Django database models and 3D meshes stayed isolated.',
    codeSnippet: `class Classifier(nn.Module):\n  def __init__(self):\n    super().__init__()\n    self.linear = nn.Linear(128, 10)`,
    nodes: [
      { id: 'm1', label: 'ML Module', domain: 'ml', source: 'Course boundary active' },
      { id: 'm2', label: 'nn.Module', domain: 'ml', source: 'ML Lecture 04 · 14:08' },
      { id: 'm3', label: 'Learnable Weights', domain: 'ml', source: 'ML Lecture 04 · 18:20' },
      { id: 'm4', label: 'Loss & Backprop', domain: 'ml', source: 'ML Lecture 05 · 09:55' },
    ],
    edges: [
      { from: 'm1', to: 'm2', label: 'stays inside' },
      { from: 'm2', to: 'm3', label: 'contains' },
      { from: 'm3', to: 'm4', label: 'updated by' },
    ],
    sources: ['ML Lecture 04 · 14:08', 'ML Lecture 05 · 09:55'],
    responseTimeLabel: '9.3s',
    contextSavedLabel: '76% less context sent',
  },
  ambiguous_graphics: {
    id: 'ambiguous_graphics',
    category: 'Same word, different meaning',
    question: 'What is a Model?',
    contextLabel: 'Studying 3D Graphics',
    contextDomain: 'graphics',
    fencedDomains: ['django', 'ml'],
    answer:
      'In your 3D Graphics course, a Model is a geometric object defined by vertices, triangle faces, surface normals, and UV texture coordinates. It sits in local object space until a model matrix transforms it into the 3D scene for shading. Django and Machine Learning modules were fenced out.',
    codeSnippet: `const mesh = new THREE.Mesh(\n  geometry, // vertices + normals\n  material  // shader surface\n);`,
    nodes: [
      { id: 'g1', label: '3D Graphics Module', domain: 'graphics', source: 'Course boundary active' },
      { id: 'g2', label: '3D Mesh Model', domain: 'graphics', source: 'Graphics Lecture 07 · 06:40' },
      { id: 'g3', label: 'Vertices & UVs', domain: 'graphics', source: 'Graphics Lecture 07 · 10:15' },
      { id: 'g4', label: 'Model Matrix', domain: 'graphics', source: 'Graphics Lecture 08 · 03:50' },
    ],
    edges: [
      { from: 'g1', to: 'g2', label: 'stays inside' },
      { from: 'g2', to: 'g3', label: 'built from' },
      { from: 'g3', to: 'g4', label: 'positioned by' },
    ],
    sources: ['Graphics Lecture 07 · 06:40', 'Graphics Lecture 08 · 03:50'],
    responseTimeLabel: '8.8s',
    contextSavedLabel: '79% less context sent',
  },
  multihop: {
    id: 'multihop',
    category: 'Multi-hop',
    question: "How does Python's runtime affect how Django's ORM behaves?",
    contextDomain: 'python',
    fencedDomains: ['ml', 'graphics'],
    answer:
      "Because Python's standard runtime executes bytecode synchronously inside a single thread at a time (the GIL), classic Django deployments run one request per WSGI worker thread. Django's ORM is designed around this thread-per-request model: it keeps one database connection tied to each thread and evaluates QuerySets lazily so blocking SQL calls only happen when your view actually needs the rows.",
    nodes: [
      { id: 'mh1', label: 'Python Runtime & GIL', domain: 'python', source: 'Python Core · 12:15' },
      { id: 'mh2', label: 'WSGI Worker Thread', domain: 'python', source: 'Web Servers PDF · p. 09' },
      { id: 'mh3', label: 'Django ORM Connection', domain: 'django', source: 'Django Lecture 04 · 19:42' },
      { id: 'mh4', label: 'Lazy QuerySet', domain: 'django', source: 'Django Lecture 04 · 26:05' },
    ],
    edges: [
      { from: 'mh1', to: 'mh2', label: 'runs synchronously in' },
      { from: 'mh2', to: 'mh3', label: 'binds connection per' },
      { from: 'mh3', to: 'mh4', label: 'defers SQL via' },
    ],
    sources: [
      'Python Core Lecture 02 · 12:15',
      'Web Servers PDF · p. 09',
      'Django Lecture 04 · 19:42–26:05',
    ],
    responseTimeLabel: '10.2s',
    contextSavedLabel: '72% less context sent',
  },
};

export function matchCustomQuestion(rawQuery: string, activeCourse: DomainId): DemoScenario {
  const q = rawQuery.toLowerCase();

  if (q.includes('model')) {
    if (q.includes('ml') || q.includes('machine') || q.includes('neural') || q.includes('pytorch')) {
      return { ...DEMO_SCENARIOS.ambiguous_ml, question: rawQuery };
    }
    if (q.includes('3d') || q.includes('mesh') || q.includes('graphic') || q.includes('vertex')) {
      return { ...DEMO_SCENARIOS.ambiguous_graphics, question: rawQuery };
    }
    if (activeCourse === 'ml') return { ...DEMO_SCENARIOS.ambiguous_ml, question: rawQuery };
    if (activeCourse === 'graphics') return { ...DEMO_SCENARIOS.ambiguous_graphics, question: rawQuery };
    return { ...DEMO_SCENARIOS.ambiguous_django, question: rawQuery };
  }

  if (q.includes('middleware') || q.includes('express') || q.includes('node') || q.includes('event loop')) {
    return { ...DEMO_SCENARIOS.simple, question: rawQuery };
  }

  if (q.includes('python') || q.includes('gil') || q.includes('orm') || q.includes('runtime') || q.includes('queryset')) {
    return { ...DEMO_SCENARIOS.multihop, question: rawQuery };
  }

  if (q.includes('flask')) {
    return {
      id: 'custom-flask',
      category: 'Multi-hop',
      question: rawQuery,
      contextDomain: 'python',
      fencedDomains: ['ml', 'graphics'],
      answer:
        'Flask sits directly on top of WSGI just like Django, but leaves database models optional. Routes are declared with @app.route decorators that map URLs straight to Python functions, keeping the request lifecycle minimal when you do not need a built-in ORM.',
      nodes: [
        { id: 'f1', label: 'WSGI Server', domain: 'python', source: 'Web Servers PDF · p. 09' },
        { id: 'f2', label: 'Flask Routing', domain: 'python', source: 'Flask Lecture 01 · 18:40' },
        { id: 'f3', label: 'Django ORM', domain: 'django', source: 'Django Lecture 04 · 19:42' },
      ],
      edges: [
        { from: 'f1', to: 'f2', label: 'serves requests for' },
        { from: 'f2', to: 'f3', label: 'contrasts with built-in' },
      ],
      sources: ['Flask Lecture 01 · 18:40', 'Web Servers PDF · p. 09'],
      responseTimeLabel: '9.4s',
      contextSavedLabel: '75% less context sent',
    };
  }

  if (q.includes('migration')) {
    return {
      id: 'custom-migration',
      category: 'Simple',
      question: rawQuery,
      contextDomain: 'django',
      fencedDomains: ['ml', 'graphics'],
      answer:
        'In Django, migrations track changes you make to models.py as Python files. Running makemigrations records the diff, and migrate executes the generated SQL against your database without losing existing rows.',
      codeSnippet: `python manage.py makemigrations\npython manage.py migrate`,
      nodes: [
        { id: 'mig1', label: 'models.Model', domain: 'django', source: 'Django Lecture 02 · 11:30' },
        { id: 'mig2', label: 'Schema Migrations', domain: 'django', source: 'Django Lecture 03 · 07:12' },
        { id: 'mig3', label: 'Django ORM', domain: 'django', source: 'Django Lecture 04 · 19:42' },
      ],
      edges: [
        { from: 'mig1', to: 'mig2', label: 'generates' },
        { from: 'mig2', to: 'mig3', label: 'syncs tables for' },
      ],
      sources: ['Django Lecture 03 · 07:12', 'Django Lecture 02 · 11:30'],
      responseTimeLabel: '8.7s',
      contextSavedLabel: '77% less context sent',
    };
  }

  return {
    id: 'custom-unindexed',
    category: 'Simple',
    question: rawQuery,
    contextDomain: 'django',
    fencedDomains: ['ml', 'graphics'],
    answer:
      'I could not find a verified concept path for that topic inside the currently loaded lectures (Node.js, Python, Flask, Django, ML, and 3D Graphics). Rather than guessing, GraphED stays grounded in your course graph — try asking about Django Models, migrations, Flask routing, Express middleware, or how Python’s runtime affects Django’s ORM.',
    nodes: [
      { id: 'u1', label: 'Course Graph Boundary', domain: 'django', source: '6 indexed modules' },
      { id: 'u2', label: 'No Verified Path', domain: 'python', source: 'Hallucination guard active' },
    ],
    edges: [{ from: 'u1', to: 'u2', label: 'checked against' }],
    sources: ['Loaded library: Node.js, Python, Flask, Django (8 hours)'],
    responseTimeLabel: '4.1s',
    contextSavedLabel: 'Zero guesswork returned',
  };
}

export interface LectureSamplePreview {
  id: string;
  title: string;
  sourceType: 'YouTube lecture' | 'Course PDF';
  urlOrFile: string;
  domain: DomainId;
  concepts: string[];
  links: { from: string; to: string; rel: string }[];
}

export const SAMPLE_LECTURE_PREVIEWS: LectureSamplePreview[] = [
  {
    id: 'yt-django',
    title: 'CS50 Web — Django Models & Migrations (54 min)',
    sourceType: 'YouTube lecture',
    urlOrFile: 'https://youtube.com/watch?v=django-models-intro',
    domain: 'django',
    concepts: ['models.Model', 'ForeignKey', 'makemigrations', 'SQLite Table', 'QuerySet'],
    links: [
      { from: 'models.Model', to: 'ForeignKey', rel: 'relates via' },
      { from: 'models.Model', to: 'makemigrations', rel: 'tracks changes in' },
      { from: 'makemigrations', to: 'SQLite Table', rel: 'updates' },
      { from: 'SQLite Table', to: 'QuerySet', rel: 'queried through' },
    ],
  },
  {
    id: 'pdf-node',
    title: 'Node.js Event Loop & Express Notes.pdf (22 pages)',
    sourceType: 'Course PDF',
    urlOrFile: 'nodejs-event-loop-express-notes.pdf',
    domain: 'node',
    concepts: ['Call Stack', 'Libuv Event Loop', 'Async I/O', 'Express Middleware', 'next()'],
    links: [
      { from: 'Call Stack', to: 'Libuv Event Loop', rel: 'offloads to' },
      { from: 'Libuv Event Loop', to: 'Async I/O', rel: 'schedules' },
      { from: 'Async I/O', to: 'Express Middleware', rel: 'keeps non-blocking' },
      { from: 'Express Middleware', to: 'next()', rel: 'chains via' },
    ],
  },
];
