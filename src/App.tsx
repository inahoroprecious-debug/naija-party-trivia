import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import './App.css';
import TriviaGame from './components/TriviaGame';

// Existing word databases — preserved
const WHO_SABI_WORDS = [
  { word: "Autonomy", forbidden: ["independence", "self"] },
  { word: "Irreplaceable", forbidden: ["unique", "only"] },
  { word: "Exorbitant", forbidden: ["expensive", "price"] },
  { word: "Meticulous", forbidden: ["careful", "detail"] },
  { word: "Incompetent", forbidden: ["unable", "skill"] },
  { word: "Inevitable", forbidden: ["unavoidable", "certain"] },
  { word: "Ambiguous", forbidden: ["unclear", "vague"] },
  { word: "Resilient", forbidden: ["strong", "recover"] },
  { word: "Hypocrisy", forbidden: ["pretend", "double"] },
  { word: "Unprecedented", forbidden: ["never", "first"] },
  { word: "Corruption", forbidden: ["bribe", "dishonest"] },
  { word: "Manipulation", forbidden: ["control", "trick"] },
  { word: "Discrimination", forbidden: ["unfair", "race"] },
  { word: "Procrastination", forbidden: ["delay", "later"] },
  { word: "Intimidation", forbidden: ["fear", "threat"] },
  { word: "Betrayal", forbidden: ["trust", "backstab"] },
  { word: "Narcissism", forbidden: ["self", "ego"] },
  { word: "Stereotype", forbidden: ["assume", "group"] },
  { word: "Peer pressure", forbidden: ["friends", "force"] },
  { word: "Reputation", forbidden: ["name", "image"] },
  { word: "Meteorite", forbidden: ["space", "rock"] },
  { word: "Artificial intelligence", forbidden: ["computer", "robot"] },
  { word: "Gravity", forbidden: ["pull", "fall"] },
  { word: "Photosynthesis", forbidden: ["plant", "sun"] },
  { word: "Satellite", forbidden: ["orbit", "space"] },
  { word: "Algorithm", forbidden: ["code", "steps"] },
  { word: "Biotechnology", forbidden: ["biology", "tech"] },
  { word: "Extinction", forbidden: ["die", "species"] },
  { word: "Electricity", forbidden: ["power", "current"] },
  { word: "Encryption", forbidden: ["code", "secret"] },
  { word: "Democracy", forbidden: ["vote", "people"] },
  { word: "Dictatorship", forbidden: ["ruler", "control"] },
  { word: "Constitution", forbidden: ["law", "rules"] },
  { word: "Sovereignty", forbidden: ["power", "nation"] },
  { word: "Referendum", forbidden: ["vote", "people"] },
  { word: "Diplomacy", forbidden: ["talk", "countries"] },
  { word: "Legislature", forbidden: ["laws", "parliament"] },
  { word: "Accountability", forbidden: ["responsible", "answer"] },
  { word: "Revolution", forbidden: ["change", "overthrow"] },
  { word: "Propaganda", forbidden: ["lie", "media"] },
  { word: "Inflation", forbidden: ["prices", "money"] },
  { word: "Bankruptcy", forbidden: ["broke", "debt"] },
  { word: "Monopoly", forbidden: ["only", "control"] },
  { word: "Investment", forbidden: ["money", "profit"] },
  { word: "Recession", forbidden: ["economy", "down"] },
  { word: "Entrepreneurship", forbidden: ["business", "start"] },
  { word: "Subsidy", forbidden: ["government", "help"] },
  { word: "Acquisition", forbidden: ["buy", "company"] },
  { word: "Cryptocurrency", forbidden: ["bitcoin", "digital"] },
  { word: "Negotiation", forbidden: ["deal", "talk"] },
  { word: "Anxiety", forbidden: ["worry", "nervous"] },
  { word: "Jealousy", forbidden: ["envy", "want"] },
  { word: "Empathy", forbidden: ["feel", "understand"] },
  { word: "Insecurity", forbidden: ["doubt", "unsure"] },
  { word: "Trauma", forbidden: ["hurt", "pain"] },
  { word: "Obsession", forbidden: ["fixated", "can't stop"] },
  { word: "Confidence", forbidden: ["sure", "belief"] },
  { word: "Frustration", forbidden: ["annoyed", "stuck"] },
  { word: "Nostalgia", forbidden: ["past", "memory"] },
  { word: "Inferiority complex", forbidden: ["less", "feel"] },
  { word: "Tsunami", forbidden: ["wave", "ocean"] },
  { word: "Earthquake", forbidden: ["shake", "ground"] },
  { word: "Drought", forbidden: ["dry", "no rain"] },
  { word: "Volcano", forbidden: ["lava", "mountain"] },
  { word: "Ecosystem", forbidden: ["nature", "animals"] },
  { word: "Peninsula", forbidden: ["land", "water"] },
  { word: "Glacier", forbidden: ["ice", "slow"] },
  { word: "Deforestation", forbidden: ["trees", "cut"] },
  { word: "Hurricane", forbidden: ["storm", "wind"] },
  { word: "Migration", forbidden: ["move", "animals"] },
  { word: "Hypothesis", forbidden: ["guess", "theory"] },
  { word: "Philosophy", forbidden: ["think", "meaning"] },
  { word: "Intelligence", forbidden: ["smart", "brain"] },
  { word: "Plagiarism", forbidden: ["copy", "steal"] },
  { word: "Curriculum", forbidden: ["subjects", "school"] },
  { word: "Contradiction", forbidden: ["opposite", "conflict"] },
  { word: "Interpretation", forbidden: ["meaning", "understand"] },
  { word: "Innovation", forbidden: ["new", "idea"] },
  { word: "Perspective", forbidden: ["view", "angle"] },
  { word: "Paradox", forbidden: ["contradict", "impossible"] },
  { word: "Microscope", forbidden: ["small", "see"] },
  { word: "Telescope", forbidden: ["far", "stars"] },
  { word: "Thermometer", forbidden: ["temperature", "hot"] },
  { word: "Compass", forbidden: ["direction", "north"] },
  { word: "Generator", forbidden: ["power", "electricity"] },
  { word: "Periscope", forbidden: ["see", "submarine"] },
  { word: "Incubator", forbidden: ["baby", "warm"] },
  { word: "Transformer", forbidden: ["change", "voltage"] },
  { word: "Excavator", forbidden: ["dig", "machine"] },
  { word: "Barcode", forbidden: ["scan", "lines"] },
  { word: "Double standard", forbidden: ["unfair", "different"] },
  { word: "Last resort", forbidden: ["final", "only"] },
  { word: "Hidden agenda", forbidden: ["secret", "plan"] },
  { word: "Conflict of interest", forbidden: ["personal", "bias"] },
  { word: "Identity crisis", forbidden: ["who", "self"] },
  { word: "Survival instinct", forbidden: ["live", "fight"] },
  { word: "Social hierarchy", forbidden: ["rank", "status"] },
  { word: "Economic downturn", forbidden: ["economy", "bad"] },
  { word: "False accusation", forbidden: ["lie", "blame"] },
  { word: "Intellectual property", forbidden: ["idea", "own"] },
  { word: "Independence", forbidden: ["free", "alone"] },
  { word: "Update", forbidden: ["new", "change"] },
  { word: "Vulnerability", forbidden: ["weak", "risk"] },
  { word: "Bureaucracy", forbidden: ["paperwork", "rules"] },
  { word: "Surveillance", forbidden: ["watch", "spy"] },
  { word: "Extortion", forbidden: ["threat", "money"] },
  { word: "Emancipation", forbidden: ["free", "release"] },
  { word: "Legitimacy", forbidden: ["legal", "valid"] },
  { word: "Displacement", forbidden: ["move", "force"] },
  { word: "Sustainability", forbidden: ["long", "future"] },
  { word: "Privatisation", forbidden: ["private", "sell"] },
  { word: "Globalisation", forbidden: ["world", "connect"] },
  { word: "Secularism", forbidden: ["non", "religion"] },
  { word: "Colonialism", forbidden: ["empire", "control"] },
  { word: "Capitalism", forbidden: ["money", "business"] },
  { word: "Socialism", forbidden: ["share", "government"] },
  { word: "Meritocracy", forbidden: ["ability", "talent"] },
  { word: "Oligarchy", forbidden: ["few", "power"] },
  { word: "Anonymity", forbidden: ["unknown", "name"] },
  { word: "Paranoia", forbidden: ["fear", "suspect"] },
  { word: "Resentment", forbidden: ["anger", "bitter"] },
  { word: "Redemption", forbidden: ["save", "forgive"] },
  { word: "Prejudice", forbidden: ["bias", "unfair"] },
  { word: "Deception", forbidden: ["lie", "trick"] },
  { word: "Scarcity", forbidden: ["little", "rare"] },
  { word: "Abundance", forbidden: ["plenty", "lots"] },
  { word: "Conspiracy", forbidden: ["secret", "plot"] },
  { word: "Consequence", forbidden: ["result", "outcome"] },
  { word: "Irreversible", forbidden: ["can't", "undo"] },
  { word: "Inflationary", forbidden: ["prices", "rising"] },
];

const MIME_WORDS = [
  "Pastor", "Coder", "King", "Sultan", "Actor", "Surgeon", "Detective", "Astronaut", "Politician", "Landlord",
  "Mechanic", "Referee", "Magician", "Bodyguard", "Beggar", "Prisoner", "Bride", "Groom", "Auctioneer", "Acrobat",
  "Impersonating", "Negotiating", "Proposing", "Smuggling", "Escaping", "Investigating", "Blackmailing", "Eavesdropping", "Kidnapping", "Gambling",
  "Cheating", "Flirting", "Snoring", "Sneezing", "Hiccupping", "Vomiting", "Fainting", "Wrestling", "Juggling", "Skating",
  "Diving", "Sprinting", "Boxing", "Surfing", "Gymnastics", "Marathon", "Chameleon", "Gorilla", "Kangaroo", "Peacock",
  "Crocodile", "Scorpion", "Flamingo", "Penguin", "Ostrich", "Octopus", "Ninja", "Vampire", "Zombie", "Mermaid",
  "Superhero", "Ghost", "Robot", "Alien", "Mopping", "Ironing", "Knitting", "Welding", "Fishing", "Farming",
  "Haggling", "Shaving", "Harvesting", "Sculpting", "Firefighting", "Quarrelling", "Moonwalking", "Hypnotising", "Celebrating", "Sleepwalking",
  "Crawling", "Sneaking", "Balancing", "Meditating", "Dancing", "Swimming", "Crying", "Laughing", "Praying", "Typing",
  "Driving", "Climbing", "Washing", "Brushing", "Singing", "Sleeping", "Punching", "Kicking", "Sweeping", "Drumming",
  "Painting", "Teaching", "Preaching", "Shopping", "Chewing", "Whistling", "Rowing", "Skiing", "Stretching", "Hopping",
  "Folding", "Pouring", "Roasting", "Ballerina", "Waiter", "Waitress", "Chef", "Barber", "Plumber", "Electrician",
  "Carpenter", "Teacher", "Doctor", "Nurse", "Dentist", "Pilot", "Sailor", "Farmer", "Butcher", "Tailor"
];

type Screen = 'home' | 'setup' | 'rules' | 'ready' | 'playing' | 'turnResult' | 'results' | 'trivia';

interface Team {
  name: string;
  score: number;
}

type WordItem = string | { word: string; forbidden: string[] };

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedGame, setSelectedGame] = useState<'who' | 'mime' | 'trivia' | null>(null);
  const [teams, setTeams] = useState<Team[]>([
    { name: 'Team A', score: 0 },
    { name: 'Team B', score: 0 },
  ]);
  const [teamAName, setTeamAName] = useState('Team A');
  const [teamBName, setTeamBName] = useState('Team B');
  const [numRounds, setNumRounds] = useState(5);
  const [currentTeamIndex, setCurrentTeamIndex] = useState(0);
  const [turnsCompleted, setTurnsCompleted] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [usedWords, setUsedWords] = useState<Set<number>>(new Set());
  const [currentWord, setCurrentWord] = useState<WordItem | null>(null);
  const [canSkip, setCanSkip] = useState(true);
  const [shuffling, setShuffling] = useState(false);
  const timerRef = useRef<number | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // Particle background (preserved)
  useEffect(() => {
    const canvas = bgCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; size: number; color: string }[] = [];
    const colors = ['#F1C40F', '#E67E22', '#8E44AD', '#3498DB'];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.6;
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // GSAP title animation
  useEffect(() => {
    if (titleRef.current && screen === 'home') {
      gsap.fromTo(titleRef.current,
        { scale: 0.5, opacity: 0, rotationX: -30 },
        { scale: 1, opacity: 1, rotationX: 0, duration: 1.2, ease: "back.out(1.7)" }
      );
    }
  }, [screen]);

  const getDeck = useCallback((): WordItem[] => {
    return selectedGame === 'who' ? WHO_SABI_WORDS : MIME_WORDS;
  }, [selectedGame]);

  const pickFreshWord = useCallback(() => {
    const deck = getDeck();
    const available = deck.map((_, i) => i).filter(i => !usedWords.has(i));
    if (available.length === 0) {
      // Reset if exhausted
      setUsedWords(new Set());
      return deck[Math.floor(Math.random() * deck.length)];
    }
    const idx = available[Math.floor(Math.random() * available.length)];
    setUsedWords(prev => new Set(prev).add(idx));
    return deck[idx];
  }, [getDeck, usedWords]);

  const selectGame = (game: 'who' | 'mime' | 'trivia') => {
    if (game === 'trivia') {
      setSelectedGame('trivia');
      setScreen('trivia');
      return;
    }
    setSelectedGame(game);
    setScreen('setup');
    setTeams([
      { name: teamAName, score: 0 },
      { name: teamBName, score: 0 },
    ]);
    setCurrentTeamIndex(0);
    setTurnsCompleted(0);
    setUsedWords(new Set());
  };

  const goToRules = () => {
    setTeams([
      { name: teamAName.trim() || 'Team A', score: 0 },
      { name: teamBName.trim() || 'Team B', score: 0 },
    ]);
    setScreen('rules');
  };

  const startGameFromRules = () => {
    setScreen('ready');
  };

  const startTeamTurn = () => {
    setShuffling(true);
    setCurrentWord(null);
    setCanSkip(true);
    // 35 seconds for Who Sabi Explain, 30 seconds for Mime Game
    setTimeLeft(selectedGame === 'who' ? 35 : 30);
    setIsPlaying(false);

    // Card shuffle animation delay
    setTimeout(() => {
      const word = pickFreshWord();
      setCurrentWord(word);
      setShuffling(false);
      setScreen('playing');
      setIsPlaying(true);
    }, 1800);
  };

  const endTurn = useCallback(() => {
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setScreen('turnResult');
  }, []);

  // Timer
  useEffect(() => {
    if (!isPlaying) return;
    timerRef.current = window.setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endTurn();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, endTurn]);

  const handleSkip = () => {
    if (!canSkip) return;
    setCanSkip(false);
    setShuffling(true);
    setCurrentWord(null);
    setTimeout(() => {
      const word = pickFreshWord();
      setCurrentWord(word);
      setShuffling(false);
    }, 800);
  };

  const scoreTurn = (correct: boolean) => {
    if (correct) {
      setTeams(prev => {
        const updated = [...prev];
        updated[currentTeamIndex].score += 1;
        return updated;
      });
    }

    const nextTurns = turnsCompleted + 1;
    setTurnsCompleted(nextTurns);
    const totalTurns = numRounds * 2;

    if (nextTurns >= totalTurns) {
      setScreen('results');
      return;
    }

    // Switch team and go to ready screen
    setCurrentTeamIndex(prev => (prev === 0 ? 1 : 0));
    setScreen('ready');
  };

  const resetGame = () => {
    setScreen('home');
    setSelectedGame(null);
    setTeams([
      { name: 'Team A', score: 0 },
      { name: 'Team B', score: 0 },
    ]);
    setTeamAName('Team A');
    setTeamBName('Team B');
    setNumRounds(5);
    setCurrentTeamIndex(0);
    setTurnsCompleted(0);
    setUsedWords(new Set());
    setCurrentWord(null);
    setIsPlaying(false);
  };

  const isWho = selectedGame === 'who';
  const currentTeam = teams[currentTeamIndex];

  return (
    <div className="app">
      <canvas ref={bgCanvasRef} className="particle-bg" />
      <AnimatePresence mode="wait">
        {/* HOME / GAME SELECTION */}
        {screen === 'home' && (
          <motion.div
            key="home"
            className="screen home-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h1 className="main-title" ref={titleRef}>NAIJA PARTY GAMES</h1>
            <p className="subtitle">Who Sabi Explain? • Mime Game</p>
            <div className="game-cards">
              <motion.div
                className="game-card who-card"
                whileHover={{ scale: 1.05, rotateY: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectGame('who')}
              >
                <img src="/assets/who-sabi-character.png" alt="Who Sabi Explain" className="character-img" />
                <h2>Who Sabi Explain?</h2>
                <p>Explain the word — avoid the forbidden ones!</p>
              </motion.div>
              <motion.div
                className="game-card mime-card"
                whileHover={{ scale: 1.05, rotateY: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectGame('mime')}
              >
                <img src="/assets/mime-character.png" alt="Mime Game" className="character-img" />
                <h2>Mime Game</h2>
                <p>Act it out! No talking allowed.</p>
              </motion.div>
              <motion.div
                className="game-card trivia-card"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => selectGame('trivia')}
              >
                <div className="trivia-icon">🧠</div>
                <h2>Naija Trivia</h2>
                <p>Host-controlled team trivia. Both teams can score!</p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* SETUP: Team names + rounds */}
        {screen === 'setup' && (
          <motion.div
            key="setup"
            className="screen setup-screen"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <img
              src={isWho ? '/assets/who-sabi-character.png' : '/assets/mime-character.png'}
              alt="character"
              className="setup-character"
            />
            <h2>{isWho ? 'Who Sabi Explain?' : 'Mime Game'}</h2>
            <div className="setup-form">
              <label>
                Team A Name
                <input value={teamAName} onChange={e => setTeamAName(e.target.value)} maxLength={20} />
              </label>
              <label>
                Team B Name
                <input value={teamBName} onChange={e => setTeamBName(e.target.value)} maxLength={20} />
              </label>
              <label>
                Number of Rounds
                <select value={numRounds} onChange={e => setNumRounds(Number(e.target.value))}>
                  {Array.from({ length: 40 }, (_, i) => i + 1).map(n => (
                    <option key={n} value={n}>
                      {n} round{n > 1 ? 's' : ''} ({n * 2} turns)
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <button className={`arcade-button ${!isWho ? 'mime-button' : ''}`} onClick={goToRules}>
              Continue to Rules
            </button>
          </motion.div>
        )}

        {/* RULES */}
        {screen === 'rules' && (
          <motion.div
            key="rules"
            className="screen rules-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h2>{isWho ? 'Who Sabi Explain? Rules' : 'Mime Game Rules'}</h2>
            <div className="rules-content">
              {isWho ? (
                <ul>
                  <li>Two teams take turns explaining words.</li>
                  <li>Each turn lasts <strong>30 seconds</strong>.</li>
                  <li>One word per turn.</li>
                  <li>Do <strong>not</strong> say the word itself.</li>
                  <li>Do <strong>not</strong> say any of the <em>Words Not to Mention</em>.</li>
                  <li>You can <strong>SKIP once</strong> per turn (timer keeps running).</li>
                  <li>Moderator decides if the guess is correct.</li>
                  <li>Correct = 1 point. Wrong = 0.</li>
                  <li>Teams alternate until all rounds are done.</li>
                  <li>Highest score wins!</li>
                </ul>
              ) : (
                <ul>
                  <li>Two teams take turns acting out words.</li>
                  <li>Each turn lasts <strong>30 seconds</strong>.</li>
                  <li>One word per turn.</li>
                  <li><strong>No talking</strong> or verbal clues.</li>
                  <li>Use only gestures and body movement.</li>
                  <li>You can <strong>SKIP once</strong> per turn (timer keeps running).</li>
                  <li>Moderator decides if the guess is correct.</li>
                  <li>Correct = 1 point. Wrong = 0.</li>
                  <li>Teams alternate until all rounds are done.</li>
                  <li>Highest score wins!</li>
                </ul>
              )}
            </div>
            <div className="scores-preview">
              <span>{teams[0].name}</span>
              <span className="vs">VS</span>
              <span>{teams[1].name}</span>
            </div>
            <button className={`arcade-button ${!isWho ? 'mime-button' : ''}`} onClick={startGameFromRules}>
              START GAME
            </button>
          </motion.div>
        )}

        {/* READY SCREEN */}
        {screen === 'ready' && (
          <motion.div
            key="ready"
            className="screen ready-screen"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="scoreboard">
              <div>{teams[0].name}: <strong>{teams[0].score}</strong></div>
              <div>{teams[1].name}: <strong>{teams[1].score}</strong></div>
            </div>
            <h2 className="ready-title">{currentTeam.name}, ARE YOU READY?</h2>
            <p className="turn-info">Turn {Math.floor(turnsCompleted / 2) + 1} of {numRounds}</p>
            <button
              className={`arcade-button big ${!isWho ? 'mime-button' : ''}`}
              onClick={startTeamTurn}
            >
              START {currentTeam.name.toUpperCase()}'S TURN
            </button>
          </motion.div>
        )}

        {/* PLAYING */}
        {screen === 'playing' && (
          <motion.div
            key="playing"
            className={`screen game-screen ${isWho ? 'who-theme' : 'mime-theme'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="game-header">
              <div className={`timer ${timeLeft <= 10 ? 'urgent' : ''}`}>{timeLeft}s</div>
              <div className="team-name">{currentTeam.name}</div>
              <div className="score-mini">{currentTeam.score} pts</div>
            </div>

            <div className="word-area">
              {shuffling ? (
                <motion.div
                  className="shuffle-cards"
                  animate={{ rotate: [0, 15, -15, 10, -10, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                >
                  <div className="fake-card" />
                  <div className="fake-card" />
                  <div className="fake-card" />
                </motion.div>
              ) : currentWord ? (
                <motion.div
                  className="word-card"
                  initial={{ scale: 0.4, rotateY: 90, opacity: 0 }}
                  animate={{ scale: 1, rotateY: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 180, damping: 14 }}
                >
                  {isWho && typeof currentWord !== 'string' ? (
                    <>
                      <h2 className="main-word">{currentWord.word}</h2>
                      <div className="forbidden">
                        <p>Words Not to Mention</p>
                        <ul>
                          {currentWord.forbidden.map((f, i) => (
                            <li key={i}>{f}</li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <h2 className="main-word mime-word">{currentWord as string}</h2>
                  )}
                </motion.div>
              ) : null}
            </div>

            <div className="game-controls">
              <button
                className={`control-btn skip ${!canSkip ? 'disabled' : ''}`}
                onClick={handleSkip}
                disabled={!canSkip}
              >
                {canSkip ? 'SKIP (1)' : 'SKIP USED'}
              </button>
              <button className="control-btn end-turn" onClick={endTurn}>
                END TURN
              </button>
            </div>
          </motion.div>
        )}

        {/* TURN RESULT (moderator scores) */}
        {screen === 'turnResult' && (
          <motion.div
            key="turnResult"
            className="screen turn-result-screen"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2>Did {currentTeam.name} get it right?</h2>
            <div className="result-buttons">
              <button className="arcade-button correct-btn" onClick={() => scoreTurn(true)}>
                YES — 1 Point
              </button>
              <button className="arcade-button wrong-btn" onClick={() => scoreTurn(false)}>
                NO — 0 Points
              </button>
            </div>
          </motion.div>
        )}

        {/* FINAL RESULTS */}
        {screen === 'results' && (
          <motion.div
            key="results"
            className="screen results-screen"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <h2>Game Over!</h2>
            <div className="final-scores">
              {teams.map((t, i) => (
                <div key={i} className="final-score">
                  <h3>{t.name}</h3>
                  <p className="big-score">{t.score}</p>
                </div>
              ))}
            </div>
            <p className="winner">
              {teams[0].score > teams[1].score
                ? `${teams[0].name} Wins!`
                : teams[1].score > teams[0].score
                ? `${teams[1].name} Wins!`
                : "It's a Tie!"}
            </p>
            <button className="arcade-button" onClick={resetGame}>
              Play Again
            </button>
          </motion.div>
        )}

        {screen === 'trivia' && (
          <TriviaGame
            onBack={() => { setScreen('home'); setSelectedGame(null); }}
            teamAName={teamAName}
            teamBName={teamBName}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
