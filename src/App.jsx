import { useState, useEffect } from 'react';
import Flashcard from './components/Flashcard';
import Quiz from './components/Quiz';
import StrokeOrder from './components/StrokeOrder';
import Progress from './components/Progress';
import { hsk1Vocabulary } from './data/vocabulary';

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [progress, setProgress] = useState({
    flashcardsStudied: 0,
    quizzesTaken: 0,
    correctAnswers: 0,
    totalAnswers: 0,
    charactersLearned: new Set(),
  });

  // Load progress from localStorage
  useEffect(() => {
    const savedProgress = localStorage.getItem('mandarinProgress');
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      setProgress({
        ...parsed,
        charactersLearned: new Set(parsed.charactersLearned),
      });
    }
  }, []);

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem(
      'mandarinProgress',
      JSON.stringify({
        ...progress,
        charactersLearned: Array.from(progress.charactersLearned),
      })
    );
  }, [progress]);

  const updateProgress = (updates) => {
    setProgress((prev) => ({ ...prev, ...updates }));
  };

  const renderView = () => {
    switch (currentView) {
      case 'flashcard':
        return <Flashcard vocabulary={hsk1Vocabulary} updateProgress={updateProgress} />;
      case 'quiz':
        return <Quiz vocabulary={hsk1Vocabulary} updateProgress={updateProgress} />;
      case 'stroke':
        return <StrokeOrder vocabulary={hsk1Vocabulary} updateProgress={updateProgress} />;
      case 'progress':
        return <Progress progress={progress} />;
      default:
        return (
          <div className="text-center py-12">
            <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-yellow-500">
              学中文 📚
            </h1>
            <p className="text-xl text-gray-400 mb-12">Belajar Mandarin HSK 1-2</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <FeatureCard
                icon="🃏"
                title="Flashcard"
                description="Pelajari kosakata dengan kartu bolak-balik"
                onClick={() => setCurrentView('flashcard')}
              />
              <FeatureCard
                icon="❓"
                title="Quiz"
                description="Test pemahaman dengan pilihan ganda"
                onClick={() => setCurrentView('quiz')}
              />
              <FeatureCard
                icon="✍️"
                title="Stroke Order"
                description="Belajar cara menulis karakter Hanzi"
                onClick={() => setCurrentView('stroke')}
              />
              <FeatureCard
                icon="📊"
                title="Progress"
                description="Lihat perkembangan belajarmu"
                onClick={() => setCurrentView('progress')}
              />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navigation */}
      {currentView !== 'home' && (
        <nav className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 p-4 mb-8">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <span className="text-xl">←</span>
              <span>Kembali</span>
            </button>
            <h2 className="text-xl font-semibold">
              {currentView === 'flashcard' && '🃏 Flashcard'}
              {currentView === 'quiz' && '❓ Quiz'}
              {currentView === 'stroke' && '✍️ Stroke Order'}
              {currentView === 'progress' && '📊 Progress'}
            </h2>
            <div className="w-24"></div>
          </div>
        </nav>
      )}

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4">{renderView()}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-red-500 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-red-500/20 text-left group"
    >
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">{icon}</div>
      <h3 className="text-2xl font-bold mb-2 group-hover:text-red-400 transition-colors">
        {title}
      </h3>
      <p className="text-gray-400">{description}</p>
    </button>
  );
}

export default App;
