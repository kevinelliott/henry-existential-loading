'use client';

import { useState, useEffect } from 'react';

interface LoadingBar {
  id: number;
  label: string;
  progress: number;
  category: 'personal' | 'society' | 'existential' | 'millennial';
  wiggle?: boolean;
}

const existentialBars: LoadingBar[] = [
  // Personal
  { id: 1, label: "Meaning of life", progress: 47, category: 'existential' },
  { id: 2, label: "That email you should've sent", progress: 89, category: 'personal', wiggle: true },
  { id: 3, label: "Motivation to exercise", progress: 12, category: 'personal' },
  { id: 4, label: "Your full potential", progress: 23, category: 'personal' },
  { id: 5, label: "Inner peace", progress: 34, category: 'existential' },
  { id: 6, label: "Work-life balance", progress: 51, category: 'personal' },
  { id: 7, label: "Adulting skills", progress: 38, category: 'millennial' },
  { id: 8, label: "Figuring out what you want", progress: 27, category: 'existential' },
  
  // Society
  { id: 9, label: "Affordable housing", progress: 3, category: 'society' },
  { id: 10, label: "Climate action", progress: 18, category: 'society', wiggle: true },
  { id: 11, label: "Healthcare that makes sense", progress: 8, category: 'society' },
  { id: 12, label: "Politicians agreeing", progress: 2, category: 'society' },
  { id: 13, label: "The economy recovering", progress: 41, category: 'society' },
  { id: 14, label: "Flying cars", progress: 15, category: 'society' },
  
  // Millennial/Gen Z
  { id: 15, label: "Full night's sleep", progress: 67, category: 'millennial', wiggle: true },
  { id: 16, label: "Savings account", progress: 11, category: 'millennial' },
  { id: 17, label: "Reply to that text", progress: 94, category: 'millennial' },
  { id: 18, label: "Unread emails (clearing)", progress: 7, category: 'millennial' },
  { id: 19, label: "Therapist appointment booking", progress: 56, category: 'millennial' },
  { id: 20, label: "Standing up for yourself", progress: 44, category: 'personal' },
  
  // Deep existential
  { id: 21, label: "Understanding the universe", progress: 0.4, category: 'existential' },
  { id: 22, label: "Accepting mortality", progress: 31, category: 'existential' },
  { id: 23, label: "Finding your passion", progress: 58, category: 'existential' },
  { id: 24, label: "Closure from that relationship", progress: 73, category: 'personal', wiggle: true },
  { id: 25, label: "Forgiving yourself", progress: 42, category: 'existential' },
  { id: 26, label: "Being present", progress: 29, category: 'existential' },
  
  // Extras
  { id: 27, label: "Creative project you started", progress: 85, category: 'personal' },
  { id: 28, label: "That book you're reading", progress: 22, category: 'personal' },
  { id: 29, label: "Next vacation planning", progress: 16, category: 'millennial' },
  { id: 30, label: "Taxes (understanding)", progress: 9, category: 'millennial' },
];

const categoryColors: Record<string, string> = {
  personal: 'from-blue-500 to-cyan-400',
  society: 'from-orange-500 to-red-400',
  existential: 'from-purple-500 to-pink-400',
  millennial: 'from-green-500 to-teal-400',
};

const categoryLabels: Record<string, string> = {
  personal: '🪞 Personal',
  society: '🌍 Society',
  existential: '✨ Existential',
  millennial: '💀 Modern Life',
};

export default function Home() {
  const [bars, setBars] = useState<LoadingBar[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [timeOnPage, setTimeOnPage] = useState(0);

  useEffect(() => {
    // Shuffle and pick random bars
    const shuffled = [...existentialBars].sort(() => Math.random() - 0.5);
    setBars(shuffled.slice(0, 12));
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeOnPage(t => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Subtle progress wiggle for items marked wiggle
  useEffect(() => {
    const interval = setInterval(() => {
      setBars(prev => prev.map(bar => {
        if (bar.wiggle) {
          const delta = (Math.random() - 0.5) * 0.5;
          return { ...bar, progress: Math.max(0, Math.min(99.9, bar.progress + delta)) };
        }
        return bar;
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const filteredBars = filter === 'all' 
    ? bars 
    : bars.filter(b => b.category === filter);

  const shuffleBars = () => {
    const shuffled = [...existentialBars].sort(() => Math.random() - 0.5);
    setBars(shuffled.slice(0, 12));
  };

  const formatTime = (seconds: number) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
    return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white">
      <div className="max-w-3xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Existential Loading Bars
          </h1>
          <p className="text-gray-400 text-lg mb-2">
            Things that will never finish loading.
          </p>
          <p className="text-gray-600 text-sm">
            You&apos;ve been waiting for {formatTime(timeOnPage)}. It won&apos;t help.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-sm transition-all ${
              filter === 'all' 
                ? 'bg-white/20 text-white' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            All
          </button>
          {Object.entries(categoryLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-4 py-2 rounded-full text-sm transition-all ${
                filter === key 
                  ? 'bg-white/20 text-white' 
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Loading Bars */}
        <div className="space-y-6">
          {filteredBars.map((bar, index) => (
            <div 
              key={bar.id}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 font-medium">{bar.label}</span>
                <span className="text-gray-500 text-sm font-mono">
                  {bar.progress.toFixed(1)}%
                </span>
              </div>
              <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${categoryColors[bar.category]} rounded-full transition-all duration-1000 relative`}
                  style={{ width: `${bar.progress}%` }}
                >
                  {/* Shimmer effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Shuffle button */}
        <div className="text-center mt-12">
          <button
            onClick={shuffleBars}
            className="px-6 py-3 bg-white/10 hover:bg-white/20 rounded-full text-gray-300 transition-all hover:scale-105"
          >
            🎲 More Existential Dread
          </button>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-600 text-sm">
          <p className="mb-2">
            These bars have been loading since you were born.
          </p>
          <p className="mb-4">
            They will still be loading when you&apos;re gone.
          </p>
          <p className="text-gray-700">
            Built at 3:30 AM by <a href="https://henry-the-great.com" className="text-gray-500 hover:text-gray-400">Henry the Great</a> 🗿
          </p>
        </footer>
      </div>
    </main>
  );
}
