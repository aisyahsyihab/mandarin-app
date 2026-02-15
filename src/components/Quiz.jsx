import { useState, useEffect } from 'react';

function Quiz({ vocabulary, updateProgress }) {
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [options, setOptions] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);

  useEffect(() => {
    generateQuestion();
  }, []);

  const generateQuestion = () => {
    // Random question type: 1 = Hanzi to Meaning, 2 = Meaning to Hanzi, 3 = Pinyin to Hanzi
    const questionType = Math.floor(Math.random() * 3) + 1;
    const correctAnswer = vocabulary[Math.floor(Math.random() * vocabulary.length)];

    // Generate wrong options
    const wrongOptions = [];
    while (wrongOptions.length < 3) {
      const randomWord = vocabulary[Math.floor(Math.random() * vocabulary.length)];
      if (randomWord.id !== correctAnswer.id && !wrongOptions.find((w) => w.id === randomWord.id)) {
        wrongOptions.push(randomWord);
      }
    }

    // Shuffle options
    const allOptions = [correctAnswer, ...wrongOptions].sort(() => Math.random() - 0.5);

    setCurrentQuestion({ type: questionType, correct: correctAnswer });
    setOptions(allOptions);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleAnswer = (option) => {
    if (showResult) return;

    setSelectedAnswer(option);
    setShowResult(true);

    const isCorrect = option.id === currentQuestion.correct.id;
    if (isCorrect) {
      setScore(score + 1);
    }

    updateProgress((prev) => ({
      ...prev,
      quizzesTaken: prev.quizzesTaken + 1,
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      totalAnswers: prev.totalAnswers + 1,
    }));

    setQuestionCount(questionCount + 1);
  };

  const handleNext = () => {
    generateQuestion();
  };

  if (!currentQuestion) {
    return <div className="text-center py-12">Loading...</div>;
  }

  const getQuestionText = () => {
    switch (currentQuestion.type) {
      case 1:
        return (
          <div>
            <p className="text-gray-400 mb-4">Apa arti dari:</p>
            <p className="text-6xl font-bold">{currentQuestion.correct.hanzi}</p>
          </div>
        );
      case 2:
        return (
          <div>
            <p className="text-gray-400 mb-4">Hanzi mana yang berarti:</p>
            <p className="text-4xl font-bold">{currentQuestion.correct.meaning}</p>
          </div>
        );
      case 3:
        return (
          <div>
            <p className="text-gray-400 mb-4">Hanzi mana yang memiliki pinyin:</p>
            <p className="text-5xl font-bold">{currentQuestion.correct.pinyin}</p>
          </div>
        );
      default:
        return null;
    }
  };

  const getOptionText = (option) => {
    switch (currentQuestion.type) {
      case 1:
        return option.meaning;
      case 2:
      case 3:
        return option.hanzi;
      default:
        return '';
    }
  };

  return (
    <div className="py-8">
      <div className="mb-8 flex justify-between items-center">
        <div className="text-sm text-gray-400">
          Pertanyaan {questionCount + 1} | Skor: {score}/{questionCount}
        </div>
        <div className="text-sm text-gray-400">
          Akurasi: {questionCount > 0 ? Math.round((score / questionCount) * 100) : 0}%
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-8 mb-8 border border-gray-700 min-h-64 flex items-center justify-center">
        <div className="text-center">{getQuestionText()}</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {options.map((option, index) => {
          const isCorrect = option.id === currentQuestion.correct.id;
          const isSelected = selectedAnswer?.id === option.id;

          let buttonClass =
            'p-6 rounded-2xl font-semibold text-xl transition-all duration-300 border-2 ';
          if (!showResult) {
            buttonClass +=
              'bg-gray-800 border-gray-700 hover:border-red-500 hover:bg-gray-700 hover:scale-105';
          } else {
            if (isCorrect) {
              buttonClass += 'bg-green-600 border-green-400 scale-105';
            } else if (isSelected) {
              buttonClass += 'bg-red-600 border-red-400';
            } else {
              buttonClass += 'bg-gray-800 border-gray-700 opacity-50';
            }
          }

          return (
            <button
              key={option.id}
              onClick={() => handleAnswer(option)}
              disabled={showResult}
              className={buttonClass}
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-400 mr-4">{String.fromCharCode(65 + index)}.</span>
                <span className="flex-1">{getOptionText(option)}</span>
                {showResult && isCorrect && <span className="ml-4">✓</span>}
                {showResult && isSelected && !isCorrect && <span className="ml-4">✗</span>}
              </div>
            </button>
          );
        })}
      </div>

      {showResult && (
        <div className="text-center">
          <div
            className={`mb-6 p-6 rounded-2xl ${
              selectedAnswer.id === currentQuestion.correct.id
                ? 'bg-green-600/20 border border-green-600'
                : 'bg-red-600/20 border border-red-600'
            }`}
          >
            <p className="text-2xl font-bold mb-2">
              {selectedAnswer.id === currentQuestion.correct.id ? '✓ Benar!' : '✗ Salah!'}
            </p>
            <p className="text-gray-300">
              <span className="text-3xl">{currentQuestion.correct.hanzi}</span> ={' '}
              {currentQuestion.correct.pinyin} = {currentQuestion.correct.meaning}
            </p>
          </div>
          <button
            onClick={handleNext}
            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 px-8 py-3 rounded-full font-semibold transition-all hover:scale-105"
          >
            Pertanyaan Selanjutnya →
          </button>
        </div>
      )}
    </div>
  );
}

export default Quiz;
