const suggestions = [
  { label: 'Shikho', logo: '🏒'},
  { label: 'Quizmaster', logo: '🎭' },
  { label: '10 Minute School', logo: '⚓' },
  { label: 'QuizGiri', logo: '📙' },
  { label: 'Medha', logo: '♨' },
  { label: 'GameStar', logo: '🪂' },
];

const Suggestions = () => {
  return (
        <div className="px-4 mt-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold text-gray-700">Suggestions</h2>
        <span className="text-pink-600 text-sm font-medium cursor-pointer">
          See All
        </span>
      </div>
      <div className="flex overflow-x-auto space-x-4 scrollbar-hide">
        {suggestions.map((s, i) => (
          <div
            key={i}
            className="min-w-[100px] bg-white p-3 rounded-xl text-center text-xs shadow"
          >
            <div className="text-3xl mb-1">{s.logo}</div>
            <div className="text-gray-800 font-semibold">{s.label}</div>
          </div>
        ))}
      </div>
    </div>

  );
};


export default Suggestions;
