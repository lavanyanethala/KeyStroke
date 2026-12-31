FRESHER_INTERVIEW_KB = {
    "core-java": [
        {"q": "What is JVM, JRE, and JDK?", "context": "JVM runs bytecode, JRE provides runtime libraries plus JVM, and JDK includes JRE plus development tools like javac."},
        {"q": "What is Polymorphism in Java?", "context": "Polymorphism allows one interface or parent reference to represent different underlying forms via method overloading and overriding."},
        {"q": "Difference between == and .equals()?", "context": "== compares object memory references while .equals() compares the actual content or state of two objects."},
        {"q": "Why is String immutable in Java?", "context": "String immutability enables String Pool caching, thread safety, security in class loading, and reliable hashcode caching."},
        {"q": "What is an Abstract Class vs Interface?", "context": "An abstract class can have state and constructors for is-a hierarchies, while an interface defines a contract supporting multiple inheritance."}
    ],
    "advanced-java": [
        {"q": "What is JDBC?", "context": "JDBC is a standard Java API for connecting to relational databases, executing SQL queries, and processing result sets."},
        {"q": "What is Dependency Injection in Spring?", "context": "Dependency Injection is a pattern where the Spring IoC container injects required dependencies into a class rather than the class creating them."},
        {"q": "What is a Servlet lifecycle?", "context": "A Servlet lifecycle consists of init() once at startup, service() for each request, and destroy() before shutdown."},
        {"q": "What is @Transactional?", "context": "@Transactional ensures a sequence of database operations executes atomically and rolls back if an exception occurs."}
    ],
    "mysql": [
        {"q": "What is a Primary Key vs Foreign Key?", "context": "A Primary Key uniquely identifies each row in a table, whereas a Foreign Key links to a Primary Key in another table to enforce referential integrity."},
        {"q": "What is Normalization?", "context": "Normalization organizes database tables to reduce data redundancy and prevent insertion, update, and deletion anomalies."},
        {"q": "What is an Index in MySQL?", "context": "An Index is a B-Tree data structure that speeds up SELECT queries at the cost of extra storage and slightly slower writes."},
        {"q": "Difference between WHERE and HAVING?", "context": "WHERE filters individual rows before grouping, while HAVING filters grouped rows after GROUP BY."}
    ],
    "frontend": [
        {"q": "What is the Virtual DOM in React?", "context": "The Virtual DOM is an in-memory representation of the real DOM that lets React diff changes and batch minimal browser updates."},
        {"q": "What is a Closure in JavaScript?", "context": "A Closure is a function that retains access to variables from its outer lexical scope even after the outer function has returned."},
        {"q": "What is Event Delegation?", "context": "Event Delegation attaches a single listener to a parent element to handle events bubbling up from multiple child elements."},
        {"q": "What is useEffect in React?", "context": "useEffect is a React hook for running side effects like data fetching, subscriptions, or DOM updates after render."}
    ],
    "python": [
        {"q": "What is a Decorator in Python?", "context": "A Decorator is a higher-order function that wraps another function to extend its behavior without modifying its source code."},
        {"q": "What is the GIL?", "context": "The Global Interpreter Lock is a mutex in CPython that allows only one thread to execute Python bytecode at a time."},
        {"q": "Difference between List and Tuple?", "context": "A List is mutable and dynamic, whereas a Tuple is immutable, faster, and can be used as a dictionary key."},
        {"q": "What is List Comprehension?", "context": "List Comprehension is a concise syntax for creating a new list by transforming or filtering items from an iterable."}
    ],
    "flask": [
        {"q": "What is a Flask Blueprint?", "context": "A Blueprint organizes a Flask app into modular, reusable components with their own routes, templates, and static files."},
        {"q": "What is WSGI?", "context": "WSGI is the Python standard interface between web servers and synchronous Python web applications like Flask."},
        {"q": "What is Jinja2?", "context": "Jinja2 is Flask's default templating engine for rendering dynamic HTML using Python-like expressions."}
    ],
    "fastapi": [
        {"q": "Why is FastAPI fast?", "context": "FastAPI is built on Starlette ASGI for async I/O and Pydantic for fast data validation and automatic OpenAPI docs."},
        {"q": "What is Pydantic in FastAPI?", "context": "Pydantic uses Python type hints to validate, parse, and serialize incoming request and outgoing response data."},
        {"q": "What is Depends() in FastAPI?", "context": "Depends() implements FastAPI Dependency Injection to share database sessions, auth checks, or logic across endpoints."}
    ],
    "django": [
        {"q": "What is Django MVT?", "context": "MVT stands for Model-View-Template, where Models manage data, Views handle logic, and Templates render HTML."},
        {"q": "What is Django ORM?", "context": "Django ORM maps Python classes to database tables so developers can query data using Python instead of raw SQL."},
        {"q": "What is Django Middleware?", "context": "Middleware is a hook framework that processes HTTP requests and responses globally before or after views execute."}
    ],
    "ml": [
        {"q": "What is Overfitting?", "context": "Overfitting happens when a model memorizes noise in training data and performs poorly on unseen test data."},
        {"q": "What is Gradient Descent?", "context": "Gradient Descent is an iterative optimization algorithm that updates parameters in the opposite direction of the loss gradient."},
        {"q": "What is Cross-Validation?", "context": "Cross-Validation splits data into multiple folds to reliably evaluate how well a machine learning model generalizes."}
    ],
    "dl": [
        {"q": "What is Backpropagation?", "context": "Backpropagation computes gradients of the loss function with respect to each weight using the chain rule."},
        {"q": "Why use Activation Functions?", "context": "Activation functions like ReLU introduce non-linearity so neural networks can learn complex patterns."},
        {"q": "What is Attention in Transformers?", "context": "Attention lets a model dynamically weigh the importance of different input tokens when generating predictions."}
    ],
    "dsa": [
        {"q": "What is Binary Search?", "context": "Binary Search finds a target in a sorted array in O(log n) time by repeatedly halving the search space."},
        {"q": "How does a Hash Table work?", "context": "A Hash Table maps keys to array indices via a hash function for O(1) average-case lookup, insert, and delete."},
        {"q": "What is Dynamic Programming?", "context": "Dynamic Programming solves complex problems by breaking them into overlapping subproblems and caching their results."}
    ]
}
