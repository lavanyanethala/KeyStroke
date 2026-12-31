export const TECHNOLOGIES = [
  { id: 'core-java', label: 'Core Java' },
  { id: 'advanced-java', label: 'Advanced Java' },
  { id: 'mysql', label: 'MySQL' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'python', label: 'Python' },
  { id: 'flask', label: 'Flask' },
  { id: 'fastapi', label: 'FastAPI' },
  { id: 'django', label: 'Django' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'dl', label: 'Deep Learning' },
  { id: 'dsa', label: 'DSA' }
];

export const DEFINITIONS_BY_TECH = {
  'core-java': [
    'JVM (Java Virtual Machine): An abstract computing machine that enables a computer to run Java bytecode on any platform.',
    'Polymorphism: The ability of a Java object to take many forms, allowing a parent reference to invoke overridden child methods at runtime.',
    'Encapsulation: Bundling data fields and methods together inside a class while restricting direct access using private modifiers.'
  ],
  'advanced-java': [
    'JDBC (Java Database Connectivity): A standard Java API for connecting and executing queries against relational databases.',
    'Servlet: A server-side Java component that handles HTTP requests and generates dynamic web responses.',
    'Spring IoC Container: Manages the lifecycle and dependencies of application objects using Dependency Injection.'
  ],
  mysql: [
    'Primary Key: A column or set of columns that uniquely identifies each row in a MySQL table and cannot contain NULL values.',
    'Index: A data structure, typically a B-Tree, that speeds up data retrieval operations on a database table at the cost of extra writes.',
    'INNER JOIN: A SQL clause that returns only the rows where there is a matching value in both joined tables.'
  ],
  frontend: [
    'Virtual DOM: A lightweight in-memory representation of the real DOM that lets React batch and minimize expensive browser updates.',
    'Closure: A JavaScript function that remembers and accesses variables from its outer lexical scope even after the outer function returns.',
    'Event Delegation: Attaching a single event listener to a parent element to handle events bubbling up from multiple child elements.'
  ],
  python: [
    'List Comprehension: A concise Python syntax for creating a new list by applying an expression to each item in an iterable.',
    'Decorator: A higher-order function in Python that wraps another function to extend its behavior without modifying its source code.',
    'GIL (Global Interpreter Lock): A mutex in CPython that allows only one thread to execute Python bytecode at a time.'
  ],
  flask: [
    'Flask Blueprint: A way to organize a Flask application into modular, reusable components with their own routes and templates.',
    'WSGI (Web Server Gateway Interface): A standard specification that defines how web servers communicate with Python web applications like Flask.',
    'Jinja2: The default templating engine used by Flask to render dynamic HTML pages with Python-like expressions.'
  ],
  fastapi: [
    'Pydantic Model: A Python class used by FastAPI to validate, parse, and serialize request and response data using type hints.',
    'ASGI (Asynchronous Server Gateway Interface): A Python standard that supports async/await, WebSockets, and high-concurrency I/O in FastAPI.',
    'Dependency Injection in FastAPI: A system using Depends() to share database sessions, auth checks, or logic cleanly across route handlers.'
  ],
  django: [
    'Django ORM: An object-relational mapper that lets developers interact with database tables using Python classes instead of raw SQL.',
    'MVT (Model-View-Template): Django architectural pattern where Models handle data, Views handle logic, and Templates handle presentation.',
    'Django Middleware: A hook framework that processes requests and responses globally before or after they reach a view.'
  ],
  ml: [
    'Overfitting: When a machine learning model learns noise in the training data too closely and performs poorly on unseen test data.',
    'Gradient Descent: An iterative optimization algorithm that updates model parameters in the opposite direction of the loss gradient.',
    'Cross-Validation: A resampling technique that splits data into multiple folds to evaluate how well a model generalizes.'
  ],
  dl: [
    'Backpropagation: An algorithm that computes gradients of the loss function with respect to each weight using the chain rule.',
    'Activation Function: A non-linear function like ReLU or Sigmoid applied to a neuron output so neural networks can learn complex patterns.',
    'Attention Mechanism: A layer that lets a model dynamically weigh the importance of different input tokens when making predictions.'
  ],
  dsa: [
    'Binary Search: A divide-and-conquer algorithm that finds a target in a sorted array in O(log n) time by halving the search space.',
    'Hash Table: A data structure that maps keys to values using a hash function for O(1) average-case lookup, insert, and delete.',
    'Dynamic Programming: Solving complex problems by breaking them into overlapping subproblems and storing their results to avoid recomputation.'
  ]
};

export const CODE_BY_TECH = {
  'core-java': {
    beginner: [
      'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, Java!");\n  }\n}',
      'int[] nums = {2, 4, 6, 8};\nfor (int n : nums) {\n  System.out.println(n * 2);\n}'
    ],
    intermediate: [
      'List<String> names = List.of("Ana", "Bob", "Cara");\nnames.stream()\n  .filter(s -> s.startsWith("A"))\n  .forEach(System.out::println);',
      'Map<String, Integer> scores = new HashMap<>();\nscores.put("Alice", 95);\nint val = scores.getOrDefault("Bob", 0);'
    ],
    advanced: [
      'CompletableFuture.supplyAsync(() -> fetchUser(id))\n  .thenApply(User::getName)\n  .thenAccept(System.out::println);',
      'public record Result<T>(\n  boolean ok,\n  T value,\n  String error\n) {}'
    ]
  },
  'advanced-java': {
    beginner: [
      'Connection conn = DriverManager.getConnection(url, user, pass);\nPreparedStatement ps = conn.prepareStatement(\n  "SELECT * FROM users WHERE id = ?"\n);',
      '@WebServlet("/hello")\npublic class HelloServlet extends HttpServlet {\n  protected void doGet(HttpServletRequest req, HttpServletResponse res) {}\n}'
    ],
    intermediate: [
      '@RestController\n@RequestMapping("/api/users")\npublic class UserController {\n  @GetMapping("/{id}")\n  public User get(@PathVariable Long id) {\n    return service.find(id);\n  }\n}',
      '@Service\npublic class OrderService {\n  private final OrderRepo repo;\n  public OrderService(OrderRepo repo) {\n    this.repo = repo;\n  }\n}'
    ],
    advanced: [
      '@Transactional(rollbackFor = Exception.class)\npublic void transfer(Long from, Long to, BigDecimal amt) {\n  debit(from, amt);\n  credit(to, amt);\n}',
      'ExecutorService pool = Executors.newVirtualThreadPerTaskExecutor();\npool.submit(() -> processTask());'
    ]
  },
  mysql: {
    beginner: [
      'SELECT id, name, email\nFROM users\nWHERE active = 1\nORDER BY created_at DESC\nLIMIT 10;',
      'INSERT INTO products (name, price)\nVALUES ("Keyboard", 79.99);'
    ],
    intermediate: [
      'SELECT u.name, COUNT(o.id) AS orders\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id\nGROUP BY u.id;',
      'CREATE INDEX idx_users_email\nON users (email);'
    ],
    advanced: [
      'WITH ranked AS (\n  SELECT name, score,\n    DENSE_RANK() OVER (ORDER BY score DESC) AS rnk\n  FROM players\n)\nSELECT * FROM ranked WHERE rnk <= 3;',
      'START TRANSACTION;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nCOMMIT;'
    ]
  },
  frontend: {
    beginner: [
      'const prices = [10, 25, 40];\nconst doubled = prices.map((p) => p * 2);\nconsole.log(doubled);',
      'const [count, setCount] = useState(0);\nconst increment = () => setCount((c) => c + 1);'
    ],
    intermediate: [
      'async function getUser(id) {\n  const res = await fetch(`/api/users/${id}`);\n  if (!res.ok) throw new Error("Failed");\n  return res.json();\n}',
      'const debounce = (fn, ms = 300) => {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), ms);\n  };\n};'
    ],
    advanced: [
      'type Result<T, E = Error> =\n  | { ok: true; value: T }\n  | { ok: false; error: E };',
      'const activeItems = useMemo(\n  () => items.filter((i) => i.active),\n  [items]\n);'
    ]
  },
  python: {
    beginner: [
      'squares = [\n  x ** 2 for x in range(10)\n  if x % 2 == 0\n]',
      'def greet(name: str = "World") -> str:\n  return f"Hello, {name}!"'
    ],
    intermediate: [
      'with open("data.json", "r") as f:\n  payload = json.load(f)',
      'counts = {\n  word: words.count(word)\n  for word in set(words)\n}'
    ],
    advanced: [
      'def retry(times=3):\n  def deco(fn):\n    def wrap(*a, **kw):\n      return fn(*a, **kw)\n    return wrap\n  return deco',
      'async def fetch_all(urls):\n  return await asyncio.gather(*(fetch(u) for u in urls))'
    ]
  },
  flask: {
    beginner: [
      'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n  return {"status": "ok"}',
      '@app.route("/users/<int:user_id>")\ndef get_user(user_id):\n  return {"id": user_id}'
    ],
    intermediate: [
      'from flask import request, jsonify\n\n@app.post("/items")\ndef create():\n  data = request.get_json()\n  return jsonify(data), 201',
      'bp = Blueprint(\n  "auth",\n  __name__,\n  url_prefix="/auth"\n)'
    ],
    advanced: [
      '@app.errorhandler(404)\ndef not_found(err):\n  return jsonify({"error": "Not found"}), 404',
      'def create_app():\n  app = Flask(__name__)\n  app.register_blueprint(api_bp)\n  return app'
    ]
  },
  fastapi: {
    beginner: [
      'from fastapi import FastAPI\napp = FastAPI()\n\n@app.get("/health")\nasync def health():\n  return {"ok": True}',
      '@app.get("/items/{item_id}")\nasync def read_item(item_id: int, q: str | None = None):\n  return {"item_id": item_id, "q": q}'
    ],
    intermediate: [
      'class UserIn(BaseModel):\n  name: str\n  email: EmailStr\n\n@app.post("/users")\nasync def create(user: UserIn):\n  return user',
      'def get_db():\n  db = SessionLocal()\n  try:\n    yield db\n  finally:\n    db.close()'
    ],
    advanced: [
      '@app.get("/me")\nasync def me(user: User = Depends(get_current_user)):\n  return user',
      'app.add_middleware(\n  CORSMiddleware,\n  allow_origins=["*"],\n  allow_methods=["*"]\n)'
    ]
  },
  django: {
    beginner: [
      'from django.http import JsonResponse\n\ndef health(request):\n  return JsonResponse({"status": "ok"})',
      'class Article(models.Model):\n  title = models.CharField(max_length=120)\n  created_at = models.DateTimeField(auto_now_add=True)'
    ],
    intermediate: [
      'posts = Article.objects\n  .filter(published=True)\n  .order_by("-created_at")[:10]',
      'path(\n  "articles/<int:pk>/",\n  views.article_detail,\n  name="article-detail"\n)'
    ],
    advanced: [
      'users = User.objects\n  .select_related("profile")\n  .prefetch_related("roles")\n  .all()',
      '@transaction.atomic\ndef place_order(user, items):\n  return Order.objects.create(user=user)'
    ]
  },
  ml: {
    beginner: [
      'from sklearn.model_selection import train_test_split\nX_train, X_test, y_train, y_test = train_test_split(\n  X, y, test_size=0.2\n)',
      'model = LinearRegression()\nmodel.fit(X_train, y_train)\npreds = model.predict(X_test)'
    ],
    intermediate: [
      'from sklearn.metrics import accuracy_score\npreds = model.predict(X_test)\nacc = accuracy_score(y_test, preds)',
      'scores = cross_val_score(\n  RandomForestClassifier(),\n  X, y, cv=5\n)'
    ],
    advanced: [
      'pipe = Pipeline([\n  ("scaler", StandardScaler()),\n  ("clf", LogisticRegression(max_iter=1000))\n])',
      'grid = GridSearchCV(\n  SVC(),\n  {"C": [0.1, 1, 10]},\n  cv=5\n)'
    ]
  },
  dl: {
    beginner: [
      'import torch\nx = torch.tensor([1.0, 2.0, 3.0], requires_grad=True)\ny = (x ** 2).sum()\ny.backward()',
      'layer = torch.nn.Linear(\n  in_features=128,\n  out_features=64\n)'
    ],
    intermediate: [
      'model = nn.Sequential(\n  nn.Linear(784, 256),\n  nn.ReLU(),\n  nn.Dropout(0.2),\n  nn.Linear(256, 10)\n)',
      'optimizer = torch.optim.AdamW(\n  model.parameters(),\n  lr=3e-4,\n  weight_decay=0.01\n)'
    ],
    advanced: [
      'optimizer.zero_grad()\nloss = criterion(model(x), y)\nloss.backward()\noptimizer.step()',
      'scores = (q @ k.transpose(-2, -1)) / math.sqrt(d_k)\nattn = torch.softmax(scores, dim=-1) @ v'
    ]
  },
  dsa: {
    beginner: [
      'def binary_search(arr, target):\n  lo, hi = 0, len(arr) - 1\n  while lo <= hi:\n    mid = (lo + hi) // 2\n    return mid',
      'seen = set()\nfor x in nums:\n  if x in seen:\n    return True\n  seen.add(x)'
    ],
    intermediate: [
      'def two_sum(nums, target):\n  seen = {}\n  for i, x in enumerate(nums):\n    if target - x in seen:\n      return [seen[target - x], i]\n    seen[x] = i',
      'from collections import deque\nq = deque([root])\nwhile q:\n  node = q.popleft()'
    ],
    advanced: [
      'def lru_get(cache, key):\n  val = cache.pop(key)\n  cache[key] = val\n  return val',
      'dp = [0] * (n + 1)\ndp[1] = 1\nfor i in range(2, n + 1):\n  dp[i] = dp[i - 1] + dp[i - 2]'
    ]
  }
};

export const LEARNING_TIPS = [
  'Touch typing builds muscle memory: keep your index fingers on F and J, and avoid looking down at the keyboard.',
  'Accuracy always beats raw speed. Slow down to eliminate errors, and your words-per-minute will naturally rise.',
  'When learning a new programming concept, type out examples by hand instead of copy-pasting to strengthen recall.',
  'Break large problems into small, testable functions. Each function should do one thing well and have a clear name.',
  'Read error messages from top to bottom—they usually tell you the exact file, line number, and reason something failed.',
  'Consistent daily practice of 10 to 15 minutes builds faster, more reliable typing habits than occasional long sessions.'
];

export function generatePrompt(mode, tech = 'core-java', codeLevel = 'beginner') {
  if (mode === 'code') {
    const techPool = CODE_BY_TECH[tech] || CODE_BY_TECH['core-java'];
    const pool = techPool[codeLevel] || techPool.beginner;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  if (mode === 'learning') {
    return LEARNING_TIPS[Math.floor(Math.random() * LEARNING_TIPS.length)];
  }
  const defPool = DEFINITIONS_BY_TECH[tech] || DEFINITIONS_BY_TECH['core-java'];
  return defPool[Math.floor(Math.random() * defPool.length)];
}
