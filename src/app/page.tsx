'use client';

import { useState, useEffect, useCallback } from 'react';
import { posts, Post } from '@/data/posts';

type GameState = 'playing' | 'revealed' | 'finished';

interface GameStats {
  correct: number;
  total: number;
  streak: number;
  bestStreak: number;
}

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [currentPost, setCurrentPost] = useState<Post | null>(null);
  const [usedPostIds, setUsedPostIds] = useState<Set<string>>(new Set());
  const [stats, setStats] = useState<GameStats>({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
  const [lastGuess, setLastGuess] = useState<{ correct: boolean; wasBot: boolean } | null>(null);
  const [isShaking, setIsShaking] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const getNextPost = useCallback(() => {
    const availablePosts = posts.filter(p => !usedPostIds.has(p.id));
    if (availablePosts.length === 0) {
      setGameState('finished');
      return;
    }
    const randomPost = availablePosts[Math.floor(Math.random() * availablePosts.length)];
    setCurrentPost(randomPost);
  }, [usedPostIds]);

  useEffect(() => {
    getNextPost();
  }, []);

  const handleGuess = (guessedBot: boolean) => {
    if (!currentPost || gameState !== 'playing') return;

    const isCorrect = guessedBot === currentPost.isBot;
    
    setLastGuess({ correct: isCorrect, wasBot: currentPost.isBot });
    setGameState('revealed');
    
    if (isCorrect) {
      setIsCelebrating(true);
      setTimeout(() => setIsCelebrating(false), 300);
    } else {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 300);
    }

    setStats(prev => {
      const newStreak = isCorrect ? prev.streak + 1 : 0;
      return {
        correct: prev.correct + (isCorrect ? 1 : 0),
        total: prev.total + 1,
        streak: newStreak,
        bestStreak: Math.max(prev.bestStreak, newStreak)
      };
    });

    setUsedPostIds(prev => new Set([...prev, currentPost.id]));
  };

  const handleNext = () => {
    setGameState('playing');
    setLastGuess(null);
    getNextPost();
  };

  const handleReset = () => {
    setUsedPostIds(new Set());
    setStats({ correct: 0, total: 0, streak: 0, bestStreak: 0 });
    setGameState('playing');
    setLastGuess(null);
    const randomPost = posts[Math.floor(Math.random() * posts.length)];
    setCurrentPost(randomPost);
  };

  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  const shareResults = () => {
    const text = `🤖 Bot or Not?\n\nI scored ${stats.correct}/${stats.total} (${accuracy}%)\nBest streak: ${stats.bestStreak} 🔥\n\nCan you tell the difference between human and AI?\n\nbotornot.vercel.app`;
    navigator.clipboard.writeText(text);
    alert('Results copied to clipboard!');
  };

  if (gameState === 'finished') {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-6">
        <div className="max-w-lg w-full text-center animate-fade-in">
          <h1 className="text-4xl font-bold mb-2">Game Complete! 🎉</h1>
          <p className="text-zinc-400 mb-8">You&apos;ve seen all the posts</p>
          
          <div className="bg-zinc-900 rounded-2xl p-8 mb-8 border border-zinc-800">
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div>
                <p className="text-4xl font-bold gradient-text">{stats.correct}/{stats.total}</p>
                <p className="text-zinc-500">Correct</p>
              </div>
              <div>
                <p className="text-4xl font-bold gradient-text">{accuracy}%</p>
                <p className="text-zinc-500">Accuracy</p>
              </div>
            </div>
            <div className="pt-6 border-t border-zinc-800">
              <p className="text-2xl font-bold text-orange-400">🔥 {stats.bestStreak}</p>
              <p className="text-zinc-500">Best Streak</p>
            </div>
          </div>

          <div className="space-y-4">
            <button
              onClick={shareResults}
              className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold transition-all"
            >
              📋 Share Results
            </button>
            <button
              onClick={handleReset}
              className="w-full py-4 px-6 bg-zinc-800 hover:bg-zinc-700 rounded-xl font-semibold transition-all"
            >
              🔄 Play Again
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 border-b border-zinc-800">
        <div className="max-w-lg mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Bot or Not? 🤖</h1>
            <p className="text-sm text-zinc-500">Can you tell the difference?</p>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="text-center">
              <p className="font-bold text-lg">{stats.correct}/{stats.total}</p>
              <p className="text-zinc-500">Score</p>
            </div>
            {stats.streak > 0 && (
              <div className="text-center">
                <p className="font-bold text-lg text-orange-400">🔥 {stats.streak}</p>
                <p className="text-zinc-500">Streak</p>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Progress bar */}
      <div className="h-1 bg-zinc-900">
        <div 
          className="progress-bar h-full" 
          style={{ width: `${(usedPostIds.size / posts.length) * 100}%` }}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="max-w-lg w-full">
          {currentPost && (
            <div 
              className={`
                bg-zinc-900 rounded-2xl p-6 border-2 transition-all duration-300
                ${gameState === 'revealed' && lastGuess?.correct ? 'card-correct border-green-500' : ''}
                ${gameState === 'revealed' && !lastGuess?.correct ? 'card-incorrect border-red-500' : ''}
                ${gameState === 'playing' ? 'border-zinc-800' : ''}
                ${isShaking ? 'animate-shake' : ''}
                ${isCelebrating ? 'animate-celebrate' : ''}
              `}
            >
              {/* Post content */}
              <div className="mb-6">
                <span className={`
                  inline-block px-3 py-1 rounded-full text-xs font-medium mb-4
                  ${currentPost.category === 'tweet' ? 'bg-blue-900/50 text-blue-300' : ''}
                  ${currentPost.category === 'review' ? 'bg-yellow-900/50 text-yellow-300' : ''}
                  ${currentPost.category === 'comment' ? 'bg-purple-900/50 text-purple-300' : ''}
                  ${currentPost.category === 'story' ? 'bg-pink-900/50 text-pink-300' : ''}
                  ${currentPost.category === 'opinion' ? 'bg-green-900/50 text-green-300' : ''}
                `}>
                  {currentPost.category}
                </span>
                <p className="text-lg leading-relaxed">{currentPost.content}</p>
              </div>

              {/* Reveal state */}
              {gameState === 'revealed' && lastGuess && (
                <div className={`
                  p-4 rounded-xl mb-6 animate-fade-in
                  ${lastGuess.correct ? 'bg-green-900/30' : 'bg-red-900/30'}
                `}>
                  <p className="font-bold text-lg mb-1">
                    {lastGuess.correct ? '✅ Correct!' : '❌ Wrong!'}
                  </p>
                  <p className="text-zinc-300">
                    This was written by {lastGuess.wasBot ? 'an AI 🤖' : 'a human 👤'}
                  </p>
                  {lastGuess.correct && stats.streak > 1 && (
                    <p className="text-orange-400 mt-2 font-medium">
                      🔥 {stats.streak} in a row!
                    </p>
                  )}
                </div>
              )}

              {/* Buttons */}
              {gameState === 'playing' ? (
                <div className="grid grid-cols-2 gap-4">
                  <button
                    onClick={() => handleGuess(true)}
                    className="btn-bot py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
                  >
                    🤖 Bot
                  </button>
                  <button
                    onClick={() => handleGuess(false)}
                    className="btn-human py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-2"
                  >
                    👤 Human
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleNext}
                  className="w-full py-4 px-6 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold text-lg transition-all"
                >
                  Next Post →
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="p-4 border-t border-zinc-800 text-center">
        <p className="text-sm text-zinc-500">
          Train your AI detection skills • {posts.length - usedPostIds.size} posts remaining
        </p>
        <a 
          href="/about" 
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors mt-2 inline-block"
        >
          How does this work? →
        </a>
      </footer>
    </main>
  );
}
