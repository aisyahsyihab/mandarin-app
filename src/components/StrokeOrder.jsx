import { useState, useEffect, useRef } from 'react';
import HanziWriter from 'hanzi-writer';

function StrokeOrder({ vocabulary, updateProgress }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [writerInstance, setWriterInstance] = useState(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const writerRef = useRef(null);

  const currentWord = vocabulary[currentIndex];

  useEffect(() => {
    if (writerRef.current) {
      // Clear previous writer
      writerRef.current.innerHTML = '';

      // Create new Hanzi Writer instance
      const writer = HanziWriter.create(writerRef.current, currentWord.hanzi, {
        width: 300,
        height: 300,
        padding: 5,
        showOutline: true,
        strokeAnimationSpeed: 2,
        delayBetweenStrokes: 200,
        strokeColor: '#ef4444',
        outlineColor: '#374151',
        radicalColor: '#fbbf24',
        highlightColor: '#fbbf24',
      });

      setWriterInstance(writer);
    }
  }, [currentWord]);

  const handleAnimate = () => {
    if (writerInstance && !isAnimating) {
      setIsAnimating(true);
      writerInstance.animateCharacter({
        onComplete: () => setIsAnimating(false),
      });
    }
  };

  const handleQuiz = () => {
    if (writerInstance) {
      writerInstance.quiz({
        onMistake: (strokeData) => {
          console.log('Stroke salah:', strokeData);
        },
        onCorrectStroke: (strokeData) => {
          console.log('Stroke benar:', strokeData);
        },
        onComplete: (summaryData) => {
          alert(
            `Selesai! Total stroke: ${summaryData.totalMistakes === 0 ? 'Sempurna!' : `${summaryData.totalMistakes} kesalahan`}`
          );
          updateProgress((prev) => ({
            ...prev,
            charactersLearned: new Set([...prev.charactersLearned, currentWord.hanzi]),
          }));
        },
      });
    }
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % vocabulary.length);
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + vocabulary.length) % vocabulary.length);
  };

  const speakWord = () => {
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
          Karakter {currentIndex + 1} dari {vocabulary.length}
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2 max-w-md mx-auto">
          <div
            className="bg-gradient-to-r from-red-500 to-yellow-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentIndex + 1) / vocabulary.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 mb-8 border border-gray-700">
        <div className="text-center mb-6">
          <h2 className="text-4xl font-bold mb-2">{currentWord.hanzi}</h2>
          <p className="text-2xl text-gray-400 mb-1">{currentWord.pinyin}</p>
          <p className="text-xl text-gray-500">{currentWord.meaning}</p>
          <button
            onClick={speakWord}
            className="mt-4 bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded-full text-sm transition-colors"
          >
            🔊 Dengarkan
          </button>
        </div>

        <div className="flex justify-center mb-6">
          <div
            ref={writerRef}
            className="bg-gray-900/50 rounded-2xl border-2 border-gray-700"
          ></div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={handleAnimate}
            disabled={isAnimating}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 disabled:scale-100"
          >
            {isAnimating ? '⏳ Animasi...' : '▶️ Tunjukkan Urutan'}
          </button>
          <button
            onClick={handleQuiz}
            className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
          >
            ✍️ Latihan Menulis
          </button>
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
        <p>💡 Tip: Klik "Latihan Menulis" untuk mencoba menulis karakter sendiri!</p>
      </div>
    </div>
  );
}

export default StrokeOrder;
