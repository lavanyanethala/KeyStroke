import { useState, useEffect, useRef, useCallback } from 'react';
import { TECHNOLOGIES, generatePrompt } from './data/prompts';
import { playKeySound } from './utils/sound';
import './App.css';

const ARENA_HEIGHT = 480;
const SPAWN_Y = ARENA_HEIGHT - 64;
const LANES = [12, 32, 52, 72];

const WIKI_TOPICS = {
  'core-java': [
    'Java_virtual_machine', 'Polymorphism_(computer_science)', 'Encapsulation_(computer_programming)',
    'Inheritance_(object-oriented_programming)', 'Garbage_collection_(computer_science)',
    'Thread_(computing)', 'Exception_handling', 'Java_bytecode'
  ],
  'advanced-java': [
    'Java_Database_Connectivity', 'Jakarta_Servlet', 'Spring_Framework',
    'Dependency_injection', 'Java_Server_Pages', 'Hibernate_(framework)', 'Microservices'
  ],
  mysql: [
    'MySQL', 'Primary_key', 'Foreign_key', 'Database_index',
    'Database_normalization', 'SQL', 'Join_(SQL)', 'Database_transaction'
  ],
  frontend: [
    'Virtual_DOM', 'React_(software)', 'Closure_(computer_programming)',
    'Document_Object_Model', 'Cascading_Style_Sheets', 'JavaScript', 'Event_bubbling'
  ],
  python: [
    'Python_(programming_language)', 'List_comprehension', 'Decorator_pattern',
    'Global_interpreter_lock', 'Generator_(computer_programming)', 'Tuple', 'Lambda_calculus'
  ],
  flask: [
    'Flask_(web_framework)', 'Web_Server_Gateway_Interface', 'Jinja_(template_engine)',
    'REST', 'HTTP', 'JSON'
  ],
  fastapi: [
    'FastAPI', 'Asynchronous_Server_Gateway_Interface', 'OpenAPI_Specification',
    'Dependency_injection', 'JSON_Web_Token', 'OAuth'
  ],
  django: [
    'Django_(web_framework)', 'Object%E2%80%93relational_mapping', 'Model%E2%80%93view%E2%80%93controller',
    'Middleware', 'Cross-site_request_forgery', 'SQL_injection'
  ],
  ml: [
    'Machine_learning', 'Overfitting', 'Gradient_descent', 'Cross-validation_(statistics)',
    'Random_forest', 'Support_vector_machine', 'Linear_regression'
  ],
  dl: [
    'Deep_learning', 'Backpropagation', 'Activation_function', 'Rectifier_(neural_networks)',
    'Transformer_(deep_learning_architecture)', 'Convolutional_neural_network', 'Attention_(machine_learning)'
  ],
  dsa: [
    'Binary_search', 'Hash_table', 'Dynamic_programming', 'Linked_list',
    'Binary_tree', 'Breadth-first_search', 'Depth-first_search', 'Quicksort'
  ]
};

function tokenizeText(raw) {
  return raw
    .split(/\s+/)
    .map((t) => t.replace(/[^a-zA-Z0-9]/g, ''))
    .filter((t) => t.length > 0);
}

export default function App() {
  const [screen, setScreen] = useState('home'); // 'home' | 'play'
  const [playMode, setPlayMode] = useState('rise'); // 'rise' | 'focus'
  const [tech, setTech] = useState('core-java');
  const [aiError, setAiError] = useState('');
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const aiKey = import.meta.env.VITE_GEMINI_API_KEY || '';

  // Word Rise Game State
  const [gameState, setGameState] = useState('ready'); // 'ready' | 'playing' | 'paused' | 'gameover'
  const [items, setItems] = useState([]);
  const [typed, setTyped] = useState('');
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(() => Number(localStorage.getItem('keystroke_game_best') || 0));
  const [lives, setLives] = useState(3);
  const [cleared, setCleared] = useState(0);
  const [streak, setStreak] = useState(0);
  const [missFlash, setMissFlash] = useState(false);
  const [completedDef, setCompletedDef] = useState('');
  const [soundOn, setSoundOn] = useState(true);

  // Focus Type State
  const [focusText, setFocusText] = useState(() => generatePrompt('definitions', 'core-java'));
  const [focusTyped, setFocusTyped] = useState('');
  const [focusStart, setFocusStart] = useState(null);
  const [focusEnd, setFocusEnd] = useState(null);
  const [focusTotalKeys, setFocusTotalKeys] = useState(0);
  const [focusCorrectKeys, setFocusCorrectKeys] = useState(0);
  const [focusNow, setFocusNow] = useState(Date.now());
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('keystroke_history') || '[]');
    } catch {
      return [];
    }
  });

  const tokenQueueRef = useRef([]);
  const nextIdRef = useRef(1);
  const groupCounterRef = useRef(0);
  const laneIdxRef = useRef(0);
  const seenDefsRef = useRef([]);
  const lastFrameRef = useRef(null);
  const spawnTimerRef = useRef(0);
  const itemsRef = useRef([]);
  const typedRef = useRef('');
  const gameStateRef = useRef('ready');
  const level = Math.floor(cleared / 10) + 1;

  itemsRef.current = items;
  typedRef.current = typed;
  gameStateRef.current = gameState;

  const fetchDefinition = useCallback(async (selectedTech) => {
    const topics = WIKI_TOPICS[selectedTech] || WIKI_TOPICS['core-java'];
    const unseen = topics.filter((t) => !seenDefsRef.current.includes(t));
    const pool = unseen.length > 0 ? unseen : topics;
    if (unseen.length === 0) seenDefsRef.current = [];
    const topic = pool[Math.floor(Math.random() * pool.length)];
    seenDefsRef.current.push(topic);

    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${topic}`
    );

    if (!res.ok) {
      throw new Error(`Remote API error (${res.status})`);
    }

    const data = await res.json();
    const extract = (data.extract || '').split('. ')[0].trim();
    if (!extract) {
      throw new Error('Empty definition returned');
    }

    const cleanDef = extract.endsWith('.') ? extract : `${extract}.`;
    return { raw: cleanDef, display: `${data.title} — ${cleanDef}` };
  }, []);

  const refillQueue = useCallback(() => {
    groupCounterRef.current += 1;
    const group = groupCounterRef.current;
    const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
    // Fisher-Yates shuffle for non-repeating a-z practice
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    const tokens = letters.map((text, idx) => ({
      text,
      group,
      isStart: idx === 0,
      isEnd: idx === letters.length - 1,
      defText: ''
    }));
    tokenQueueRef.current.push(...tokens);
  }, []);

  const startRiseGame = useCallback(() => {
    setAiError('');
    tokenQueueRef.current = [];
    groupCounterRef.current = 0;
    refillQueue();
    setItems([]);
    setTyped('');
    setCompletedDef('');
    setScore(0);
    setLives(3);
    setCleared(0);
    setStreak(0);
    spawnTimerRef.current = 1800;
    lastFrameRef.current = null;
    setScreen('play');
    setGameState('playing');
  }, [refillQueue]);

  const startFocusSession = useCallback(
    async (nextTech = tech) => {
      setAiError('');
      setIsLoadingAi(true);
      try {
        const { raw } = await fetchDefinition(nextTech);
        setFocusText(raw);
        setFocusTyped('');
        setFocusStart(null);
        setFocusEnd(null);
        setFocusTotalKeys(0);
        setFocusCorrectKeys(0);
        setScreen('play');
      } catch (err) {
        setAiError(err.message || 'Failed to generate AI definition.');
      } finally {
        setIsLoadingAi(false);
      }
    },
    [tech, fetchDefinition]
  );

  const handleStart = () => {
    if (playMode === 'rise') {
      startRiseGame(tech);
    } else {
      startFocusSession(tech);
    }
  };

  // Word Rise animation loop
  // Live timer for Focus Typing WPM
  useEffect(() => {
    if (screen !== 'play' || playMode !== 'focus' || !focusStart || focusEnd) return;
    const id = setInterval(() => setFocusNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [screen, playMode, focusStart, focusEnd]);

  useEffect(() => {
    if (screen !== 'play' || playMode !== 'rise' || gameState !== 'playing') return;

    let animId;
    const speedPxPerSec = 55 + (level - 1) * 10;
    const spawnIntervalMs = Math.max(600, 1300 - (level - 1) * 100);

    const tick = (timestamp) => {
      if (lastFrameRef.current === null) lastFrameRef.current = timestamp;
      const dt = Math.min(timestamp - lastFrameRef.current, 100);
      lastFrameRef.current = timestamp;
      spawnTimerRef.current += dt;

      let shouldSpawn = false;
      if (spawnTimerRef.current >= spawnIntervalMs) {
        spawnTimerRef.current = 0;
        shouldSpawn = true;
      }

      setItems((prev) => {
        const dy = (speedPxPerSec * dt) / 1000;
        const moved = prev.map((item) => ({ ...item, y: item.y - dy }));
        const escaped = moved.filter((item) => item.y <= 16);
        const remaining = moved.filter((item) => item.y > 16);

        if (escaped.length > 0) {
          setTyped('');
          setStreak(0);
          setLives((l) => {
            const nextLives = Math.max(0, l - escaped.length);
            if (nextLives === 0) setGameState('gameover');
            return nextLives;
          });
        }

        if (shouldSpawn) {
          if (tokenQueueRef.current.length < 4) {
            refillQueue(tech);
          }
          const nextToken = tokenQueueRef.current.shift();
          if (nextToken) {
            const laneX = LANES[laneIdxRef.current % LANES.length];
            laneIdxRef.current += 1;
            remaining.push({
              id: nextIdRef.current++,
              text: nextToken.text,
              group: nextToken.group,
              isStart: nextToken.isStart,
              isEnd: nextToken.isEnd,
              defText: nextToken.defText,
              x: laneX,
              y: SPAWN_Y
            });
          }
        }

        return remaining;
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [screen, playMode, gameState, level, tech, refillQueue]);

  // Live timer for Focus Typing WPM
  useEffect(() => {
    if (screen !== 'play' || playMode !== 'focus' || !focusStart || focusEnd) return;
    const id = setInterval(() => setFocusNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [screen, playMode, focusStart, focusEnd]);

  useEffect(() => {
    if (gameState === 'gameover' && score > bestScore) {
      setBestScore(score);
      localStorage.setItem('keystroke_game_best', String(score));
    }
  }, [gameState, score, bestScore]);

  // Global keyboard handler
  // Live timer for Focus Typing WPM
  useEffect(() => {
    if (screen !== 'play' || playMode !== 'focus' || !focusStart || focusEnd) return;
    const id = setInterval(() => setFocusNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [screen, playMode, focusStart, focusEnd]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (['SELECT', 'INPUT'].includes(document.activeElement?.tagName)) {
        return;
      }

      if (screen === 'home') {
        if (e.key === 'Enter') {
          e.preventDefault();
          handleStart();
        }
        return;
      }

      if (playMode === 'focus') {
        const isDone = focusTyped.length >= focusText.length && focusText.length > 0;
        if (e.key === 'Escape') {
          e.preventDefault();
          startFocusSession(tech);
          return;
        }
        if (isDone) {
          if (e.key === 'Enter') {
            e.preventDefault();
            startFocusSession(tech);
          }
          return;
        }
        if (e.key === 'Backspace') {
          e.preventDefault();
          setFocusTyped((prev) => prev.slice(0, -1));
          return;
        }
        if (e.key.length !== 1) return;
        e.preventDefault();
        if (!focusStart) setFocusStart(Date.now());
        const isCorrect = e.key === focusText[focusTyped.length];
        setFocusTotalKeys((k) => k + 1);
        if (isCorrect) setFocusCorrectKeys((k) => k + 1);
        playKeySound(isCorrect ? 'hit' : 'miss');
        const next = focusTyped + e.key;
        setFocusTyped(next);
        if (next.length >= focusText.length) {
          const end = Date.now();
          setFocusEnd(end);
          const mins = Math.max((end - (focusStart || end)) / 60000, 0.01);
          const finalWpm = Math.round(focusText.length / 5 / mins);
          const finalAcc =
            focusTotalKeys + 1 > 0
              ? Math.round(((focusCorrectKeys + (isCorrect ? 1 : 0)) / (focusTotalKeys + 1)) * 100)
              : 100;
          const entry = {
            tech: TECHNOLOGIES.find((t) => t.id === tech)?.label || tech,
            wpm: finalWpm,
            acc: finalAcc
          };
          setHistory((prev) => {
            const updated = [entry, ...prev].slice(0, 4);
            localStorage.setItem('keystroke_history', JSON.stringify(updated));
            return updated;
          });
        }
        return;
      }

      // Word Rise mode
      const currentState = gameStateRef.current;
      if (currentState !== 'playing') {
        if (e.key === 'Enter') {
          e.preventDefault();
          startRiseGame(tech);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        startRiseGame(tech);
        return;
      }

      if (e.key === 'p' || e.key === 'P') {
        if (currentState === 'playing' || currentState === 'paused') {
          e.preventDefault();
          lastFrameRef.current = null;
          setGameState((s) => (s === 'playing' ? 'paused' : 'playing'));
          return;
        }
      }

      if (e.key === 'Backspace') {
        e.preventDefault();
        setTyped((prev) => prev.slice(0, -1));
        return;
      }

      if (e.key.length !== 1) return;
      e.preventDefault();

      const currentItems = itemsRef.current;
      if (currentItems.length === 0) return;
      const target = currentItems[0];
      const nextTyped = typedRef.current + e.key;

      if (target.text.startsWith(nextTyped)) {
        if (soundOn) playKeySound('hit');
        if (nextTyped === target.text) {
          if (target.isEnd && target.defText) {
            setCompletedDef(target.defText);
          }
          setItems((prev) => prev.slice(1));
          setTyped('');
          setCleared((c) => c + 1);
          setStreak((s) => {
            const nextStreak = s + 1;
            setScore((sc) => sc + 10 * Math.min(5, Math.floor(nextStreak / 3) + 1));
            return nextStreak;
          });
        } else {
          setTyped(nextTyped);
        }
      } else {
        if (soundOn) playKeySound('miss');
        setStreak(0);
        setMissFlash(true);
        setTimeout(() => setMissFlash(false), 150);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  if (screen === 'home') {
    return (
      <div className="home-screen">
        <header className="studio-header">
          <div className="brand">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ color: 'var(--pastel-pink)' }}
              aria-hidden="true"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10" />
            </svg>
            <h1>Keystroke</h1>
            <span className="brand-tag">Interview Prep</span>
          </div>

          <div className="mode-pills">
            <button
              type="button"
              className={`mode-pill ${playMode === 'rise' ? 'active' : ''}`}
              onClick={() => setPlayMode('rise')}
            >
              Letter Rise
            </button>
            <button
              type="button"
              className={`mode-pill ${playMode === 'focus' ? 'active' : ''}`}
              onClick={() => setPlayMode('focus')}
            >
              Focus Typing
            </button>
          </div>
        </header>

        <main className="home-hero">
          <div className="home-copy">
            <h2>{playMode === 'rise' ? 'BUILD PURE KEYSTROKE REFLEXES.' : 'TYPE LIKE YOU THINK.'}</h2>
            <p>
              {playMode === 'rise'
                ? 'Clear rising a–z letters before they reach the top. Fast, clean alphabet speed practice.'
                : 'Turn fresher interview concepts into muscle memory with full-sentence focus across 11 technologies.'}
            </p>

            {playMode === 'focus' && (
              <div className="tech-grid" role="group" aria-label="Select technology">
                {TECHNOLOGIES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`tech-chip ${tech === t.id ? 'active' : ''}`}
                    onClick={() => setTech(t.id)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}

            <button type="button" className="restart-btn" onClick={handleStart} disabled={isLoadingAi}>
              {isLoadingAi ? 'Generating...' : 'Start Typing'}
            </button>

            {aiError && (
              <p style={{ color: 'var(--accent-vermilion)', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
                {aiError}
              </p>
            )}

            {history.length > 0 && (
              <div className="recent-strip">
                <span className="recent-title">Recent:</span>
                {history.map((h, i) => (
                  <span key={i} className="recent-chip">
                    {h.tech} · {h.wpm} WPM · {h.acc}%
                  </span>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

  if (playMode === 'focus') {
    const isDone = focusTyped.length >= focusText.length && focusText.length > 0;
    const elapsed = focusStart ? Math.max(((focusEnd || focusNow) - focusStart) / 60000, 0.01) : 0;
    const wpm = focusStart ? Math.round(focusCorrectKeys / 5 / elapsed) : 0;
    const acc =
      focusTotalKeys > 0 ? Math.round((focusCorrectKeys / focusTotalKeys) * 100) : 100;

    return (
      <div className="fullscreen-game focus-layout">
        <div className="game-hud top-hud">
          <button type="button" className="subtle-reset" onClick={() => setScreen('home')}>
            ← Home
          </button>
          <span>TECH: <strong>{TECHNOLOGIES.find((t) => t.id === tech)?.label}</strong></span>
          <span>WPM: <strong>{wpm}</strong></span>
          <span>ACC: <strong>{acc}%</strong></span>
          <button type="button" className="subtle-reset" onClick={() => startFocusSession(tech)}>
            Next
          </button>
        </div>

        <div className="focus-stage" style={{ position: 'relative' }}>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${focusText.length > 0 ? Math.round((focusTyped.length / focusText.length) * 100) : 0}%`
              }}
            />
          </div>
          {!isDone ? (
            <div className="focus-prompt">
              {focusText.split('').map((char, idx) => {
                let cls = 'char-pending';
                if (idx < focusTyped.length) {
                  cls = focusTyped[idx] === char ? 'char-correct' : 'char-wrong';
                } else if (idx === focusTyped.length) {
                  cls = 'char-current';
                }
                return (
                  <span key={idx} className={cls}>
                    {char}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="summary-card">
              <div className="summary-badge">Definition Complete</div>
              <div className="summary-stats">
                <div>
                  <span className="summary-num accent-amber">{wpm}</span>
                  <span className="summary-lbl">WPM</span>
                </div>
                <div>
                  <span className="summary-num accent-emerald">{acc}%</span>
                  <span className="summary-lbl">Accuracy</span>
                </div>
              </div>
              <button type="button" className="restart-btn" onClick={() => startFocusSession(tech)}>
                Next Definition
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="fullscreen-game">
      <section className={`game-arena fullscreen-arena ${missFlash ? 'arena-miss' : ''}`}>
        <div className="game-hud">
          <button type="button" className="subtle-reset" onClick={() => setScreen('home')}>
            ← Home
          </button>
          <span>SCORE: <strong>{score}</strong></span>
          <span>LVL: <strong>{level}</strong></span>
          <span>STREAK: <strong>{streak}</strong></span>
          <span className="lives-hud">
            LIVES: <strong>{lives} / 3</strong>
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              className="subtle-reset"
              onClick={() => setSoundOn((s) => !s)}
            >
              {soundOn ? 'Sound On' : 'Muted'}
            </button>
            <button
              type="button"
              className="subtle-reset"
              onClick={() => {
                lastFrameRef.current = null;
                setGameState((s) => (s === 'playing' ? 'paused' : 'playing'));
              }}
            >
              {gameState === 'paused' ? 'Resume' : 'Pause'}
            </button>
            <button type="button" className="subtle-reset" onClick={() => startRiseGame(tech)}>
              Restart
            </button>
          </div>
        </div>

        {gameState === 'paused' && (
          <div className="game-overlay">
            <div className="summary-badge">Paused</div>
            <button
              type="button"
              className="restart-btn"
              onClick={() => {
                lastFrameRef.current = null;
                setGameState('playing');
              }}
            >
              Resume Game
            </button>
          </div>
        )}

        {completedDef && (
          <div className="def-preview-bar">{completedDef}</div>
        )}

        {gameState === 'gameover' && (
          <div className="game-overlay">
            <div className="summary-badge">Game Over</div>
            <div className="summary-stats">
              <div>
                <span className="summary-num accent-amber">{score}</span>
                <span className="summary-lbl">Score (Best {bestScore})</span>
              </div>
              <div>
                <span className="summary-num accent-emerald">{cleared}</span>
                <span className="summary-lbl">Words Cleared</span>
              </div>
              <div>
                <span className="summary-num">{level}</span>
                <span className="summary-lbl">Level</span>
              </div>
            </div>
            <button type="button" className="restart-btn" onClick={() => startRiseGame(tech)}>
              Play Again
            </button>
          </div>
        )}

        {gameState === 'playing' &&
          items.map((item, idx) => {
            const isTarget = idx === 0;
            return (
              <div
                key={item.id}
                className={`rising-word shape-${item.id % 4} ${isTarget ? 'is-target' : ''}`}
                style={{ left: `${item.x}%`, top: `${item.y}px` }}
              >
                {item.isStart && <span className="word-group-tag">#{item.group}</span>}
                {isTarget ? (
                  <span className="word-rest">{item.text.slice(typed.length)}</span>
                ) : (
                  item.text
                )}
              </div>
            );
          })}
      </section>
    </div>
  );
}
