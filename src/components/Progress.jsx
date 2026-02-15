function Progress({ progress }) {
  const accuracy =
    progress.totalAnswers > 0
      ? Math.round((progress.correctAnswers / progress.totalAnswers) * 100)
      : 0;

  const stats = [
    {
      label: 'Flashcard Dipelajari',
      value: progress.flashcardsStudied,
      icon: '🃏',
      color: 'from-blue-500 to-blue-600',
    },
    {
      label: 'Quiz Dikerjakan',
      value: progress.quizzesTaken,
      icon: '❓',
      color: 'from-green-500 to-green-600',
    },
    {
      label: 'Karakter Dikuasai',
      value: progress.charactersLearned.size,
      icon: '✍️',
      color: 'from-purple-500 to-purple-600',
    },
    {
      label: 'Akurasi Quiz',
      value: `${accuracy}%`,
      icon: '🎯',
      color: 'from-red-500 to-red-600',
    },
  ];

  const resetProgress = () => {
    if (
      confirm(
        'Apakah kamu yakin ingin reset semua progress? Tindakan ini tidak bisa dibatalkan.'
      )
    ) {
      localStorage.removeItem('mandarinProgress');
      window.location.reload();
    }
  };

  return (
    <div className="py-8">
      <div className="mb-12 text-center">
        <h2 className="text-4xl font-bold mb-2">Progress Belajar</h2>
        <p className="text-gray-400">Terus semangat belajar! 加油！</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 hover:border-gray-600 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span className="text-5xl">{stat.icon}</span>
              <div className={`text-4xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
            </div>
            <div className="text-xl text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {progress.totalAnswers > 0 && (
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-2xl border border-gray-700 mb-8">
          <h3 className="text-2xl font-bold mb-6 text-center">Detail Quiz</h3>
          <div className="grid grid-cols-2 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-green-500">{progress.correctAnswers}</div>
              <div className="text-gray-400 mt-2">Jawaban Benar</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-red-500">
                {progress.totalAnswers - progress.correctAnswers}
              </div>
              <div className="text-gray-400 mt-2">Jawaban Salah</div>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Akurasi</span>
              <span>{accuracy}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4">
              <div
                className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full transition-all duration-500"
                style={{ width: `${accuracy}%` }}
              ></div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gradient-to-br from-yellow-600/20 to-red-600/20 p-8 rounded-2xl border border-yellow-600/50 mb-8">
        <div className="flex items-start gap-4">
          <span className="text-4xl">🏆</span>
          <div>
            <h3 className="text-xl font-bold mb-2">Level Pembelajaran</h3>
            <p className="text-gray-300 mb-4">
              {progress.charactersLearned.size >= 50
                ? 'Luar biasa! Kamu sudah menguasai 50+ karakter! 🎉'
                : progress.charactersLearned.size >= 30
                  ? 'Hebat! Kamu sudah mempelajari 30+ karakter!'
                  : progress.charactersLearned.size >= 10
                    ? 'Bagus! Terus tingkatkan!'
                    : 'Mulai yang bagus! Lanjutkan belajar!'}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-gray-700 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-yellow-500 to-red-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min((progress.charactersLearned.size / 60) * 100, 100)}%` }}
                ></div>
              </div>
              <span className="text-sm text-gray-400">{progress.charactersLearned.size}/60</span>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={resetProgress}
          className="bg-gray-700 hover:bg-red-600 px-6 py-3 rounded-full text-sm transition-all hover:scale-105"
        >
          🔄 Reset Progress
        </button>
      </div>
    </div>
  );
}

export default Progress;
