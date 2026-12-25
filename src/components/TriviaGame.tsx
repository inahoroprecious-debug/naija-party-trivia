import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { TRIVIA_QUESTIONS, type TriviaQuestion } from '../data/triviaQuestions';

interface TriviaProps {
  onBack: () => void;
  teamAName: string;
  teamBName: string;
}

export default function TriviaGame({ onBack, teamAName, teamBName }: TriviaProps) {
  const [questions, setQuestions] = useState<TriviaQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [teamAScore, setTeamAScore] = useState(0);
  const [teamBScore, setTeamBScore] = useState(0);
  const [teamAAnswer, setTeamAAnswer] = useState<number | null>(null);
  const [teamBAnswer, setTeamBAnswer] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isLocked, setIsLocked] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [roundComplete, setRoundComplete] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [selectingFor, setSelectingFor] = useState<'A' | 'B' | null>(null);

  // Shuffle and pick 50 questions
  useEffect(() => {
    const shuffled = [...TRIVIA_QUESTIONS].sort(() => Math.random() - 0.5).slice(0, Math.min(50, TRIVIA_QUESTIONS.length));
    // Shuffle options for each
    const prepared = shuffled.map(q => {
      const opts = [...q.options];
      const correct = opts[q.correctIndex];
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return { ...q, options: opts as [string, string, string, string], correctIndex: opts.indexOf(correct) };
    });
    setQuestions(prepared);
  }, []);

  const currentQuestion = questions[currentIndex];
  const currentRound = Math.floor(currentIndex / 10) + 1;

  const lockAnswers = useCallback(() => {
    setIsLocked(true);
    setShowResult(true);
    if (currentQuestion) {
      if (teamAAnswer === currentQuestion.correctIndex) setTeamAScore(s => s + 10);
      if (teamBAnswer === currentQuestion.correctIndex) setTeamBScore(s => s + 10);
    }
  }, [currentQuestion, teamAAnswer, teamBAnswer]);

  useEffect(() => {
    if (!currentQuestion || isLocked || showResult) return;
    if (timeLeft <= 0) {
      lockAnswers();
      return;
    }
    const t = setTimeout(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, isLocked, showResult, currentQuestion, lockAnswers]);

  const handleOptionSelect = (index: number) => {
    if (isLocked || !selectingFor) return;
    if (selectingFor === 'A') setTeamAAnswer(index);
    else setTeamBAnswer(index);
    setSelectingFor(null);
  };

  const bothSubmitted = teamAAnswer !== null && teamBAnswer !== null;

  const nextQuestion = () => {
    if (currentIndex + 1 >= questions.length) {
      setGameOver(true);
      return;
    }
    if ((currentIndex + 1) % 10 === 0) {
      setRoundComplete(true);
      return;
    }
    setCurrentIndex(i => i + 1);
    resetQuestion();
  };

  const continueAfterRound = () => {
    setRoundComplete(false);
    setCurrentIndex(i => i + 1);
    resetQuestion();
  };

  const resetQuestion = () => {
    setTeamAAnswer(null);
    setTeamBAnswer(null);
    setTimeLeft(20);
    setIsLocked(false);
    setShowResult(false);
    setSelectingFor(null);
  };

  const restart = () => {
    setCurrentIndex(0);
    setTeamAScore(0);
    setTeamBScore(0);
    setGameOver(false);
    setRoundComplete(false);
    resetQuestion();
    // reshuffle
    window.location.reload();
  };

  if (questions.length === 0) return <div className="screen">Loading questions…</div>;

  if (gameOver) {
    const winner = teamAScore > teamBScore ? teamAName : teamBScore > teamAScore ? teamBName : null;
    return (
      <motion.div className="screen results-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2>Trivia Complete!</h2>
        <div className="final-scores">
          <div className="final-score"><h3>{teamAName}</h3><p className="big-score">{teamAScore}</p></div>
          <div className="final-score"><h3>{teamBName}</h3><p className="big-score">{teamBScore}</p></div>
        </div>
        <p className="winner">{winner ? `${winner} Wins!` : "It's a Draw!"}</p>
        <button className="arcade-button" onClick={restart}>Play Again</button>
        <button className="arcade-button" style={{ marginLeft: 12 }} onClick={onBack}>Main Menu</button>
      </motion.div>
    );
  }

  if (roundComplete) {
    return (
      <motion.div className="screen ready-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h2>Round {currentRound} Complete!</h2>
        <div className="scoreboard">
          <div>{teamAName}: <strong>{teamAScore}</strong></div>
          <div>{teamBName}: <strong>{teamBScore}</strong></div>
        </div>
        <p>Leading: {teamAScore > teamBScore ? teamAName : teamBScore > teamAScore ? teamBName : 'Draw'}</p>
        <button className="arcade-button big" onClick={continueAfterRound}>Continue to Next Round</button>
      </motion.div>
    );
  }

  if (!currentQuestion) return null;

  return (
    <div className="screen trivia-screen">
      <div className="trivia-header">
        <div className="scoreboard">
          <div className="team-score a">{teamAName}: <strong>{teamAScore}</strong></div>
          <div className="team-score b">{teamBName}: <strong>{teamBScore}</strong></div>
        </div>
        <div className="round-info">Round {currentRound} • Question {currentIndex + 1} of {questions.length}</div>
        <div className={`timer ${timeLeft <= 5 ? 'urgent' : ''}`}>{timeLeft}s</div>
      </div>

      <motion.div className="trivia-question" key={currentIndex} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <h2>{currentQuestion.question}</h2>
        <div className="options-grid">
          {currentQuestion.options.map((opt, i) => {
            let cls = 'option-card';
            if (showResult) {
              if (i === currentQuestion.correctIndex) cls += ' correct';
              else if (i === teamAAnswer || i === teamBAnswer) cls += ' wrong';
            } else if (i === teamAAnswer) cls += ' selected-a';
            else if (i === teamBAnswer) cls += ' selected-b';
            return (
              <button key={i} className={cls} onClick={() => handleOptionSelect(i)} disabled={isLocked || !selectingFor}>
                <span className="option-letter">{String.fromCharCode(65 + i)}</span>
                {opt}
              </button>
            );
          })}
        </div>
      </motion.div>

      {!showResult && (
        <div className="host-controls">
          <button className="control-btn" onClick={() => setSelectingFor('A')} disabled={teamAAnswer !== null}>
            {teamAAnswer !== null ? `${teamAName} ✓` : `Select for ${teamAName}`}
          </button>
          <button className="control-btn" onClick={() => setSelectingFor('B')} disabled={teamBAnswer !== null}>
            {teamBAnswer !== null ? `${teamBName} ✓` : `Select for ${teamBName}`}
          </button>
          {bothSubmitted && (
            <button className="arcade-button" onClick={lockAnswers}>Reveal Answer</button>
          )}
        </div>
      )}

      {showResult && (
        <div className="result-area">
          <p className="explanation">{currentQuestion.explanation}</p>
          <button className="arcade-button big" onClick={nextQuestion}>
            {currentIndex + 1 >= questions.length ? 'See Final Results' : 'Next Question'}
          </button>
        </div>
      )}

      <button className="back-link" onClick={onBack}>← Back to Menu</button>
    </div>
  );
}
