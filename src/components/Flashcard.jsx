import { useState } from 'react';

function Flashcard({ vocabulary, updateProgress }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showSide, setShowSide] = useState('hanzi'); // hanzi, pinyin, or meaning

  const currentWord = vocabulary[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    setShowSide('hanzi');
    setCurrentIndex((prev) => (prev + 1) % vocabulary.length);
    updateProgress((prev) => ({
      ...prev,
      flashcardsStudied: prev.flashcardsStudied + 1,
      charactersLearned: new Set([...prev.charactersLearned, currentWord.hanzi]),
    }));
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    setShowSide('hanzi');
    setCurrentIndex((prev) => (prev - 1 + vocabulary.length) % vocabulary.length);
  };

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      setShowSide('pinyin');
    } else {
      if (showSide === 'pinyin') {
        setShowSide('meaning');
      } else if (showSide === 'meaning') {
        setShowSide('hanzi');
        setIsFlipped(false);
      }
    }
  };

  const speakPinyin = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(currentWord.pinyin);
      utterance.lang = 'zh-CN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="py-8">
      <div className="mb-8 text-center">
        <div className="text-sm text-gray-400 mb-2">
          Kartu {currentIndex + 1} dari {vocabulary.length}
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2 max-w-md mx-auto">
          <div
            className="bg-gradient-to-r from-red-500 to-yellow-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / vocabulary.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="flex justify-center mb-8">
        <div
          onClick={handleFlip}
          className="relative w-80 h-96 cursor-pointer perspective group"
        >
          <div
            className={`w-full h-full transition-transform duration-500 transform-style-3d ${
              isFlipped ? 'rotate-y-180' : ''
            }`}
          >
            <div className="absolute w-full h-full bg-gradient-to-br from-red-600 to-red-800 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-8 backface-hidden border-4 border-red-400 group-hover:border-yellow-400 transition-colors">
              {showSide === 'hanzi' && (
                <>
                  <div className="text-8xl font-bold mb-4">{currentWord.hanzi}</div>
                  <div className="text-gray-200 text-sm">Klik untuk lihat Pinyin</div>
                </>
              )}
              {showSide === 'pinyin' && (
                <>
                  <div className="text-6xl font-bold mb-4">{currentWord.pinyin}</div>
                  <div className="text-gray-200 text-sm mb-4">Klik untuk lihat arti</div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      speakPinyin();
                    }}
                    className="mt-4 bg-white/20 hover:bg-white/30 px-6 py-3 rounded-full flex items-center gap-2 transition-colors"
                  >
                    <span>🔊</span>
                    <span>Dengarkan</span>
                  </button>
                </>
              )}
              {showSide === 'meaning' && (
                <>
                  <div className="text-4xl font-bold mb-4">{currentWord.meaning}</div>
                  <div className="text-gray-200 text-sm">Klik untuk kembali</div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={handlePrevious}
          className="bg-gray-700 hover:bg-gray-600 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
        >
          ← Sebelumnya
        </button>
        <button
          onClick={handleNext}
          className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
        >
          Selanjutnya →
        </button>
      </div>

      <div className="mt-12 text-center text-gray-400 text-sm">
        <p>💡 Tip: Klik kartu untuk melihat Pinyin dan arti</p>
      </div>
    </div>
  );
}

export default Flashcard;
