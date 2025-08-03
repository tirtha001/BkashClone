import React from 'react';

const rightItems = [
  { label: 'Tension', icon: '👤' },
  { label: 'TIRTHA BABU', icon: '📱' },
  { label: 'bKash Bundle', icon: '📦' },
  { label: 'Amar Offer', icon: '💡' },
    { label: '01775071909', icon: '📞' },
  { label: 'Priyo Number', icon: '📞' },
];

const BkashCache = () => {
  return (
    <div className="px-4 mt-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold text-gray-700">My bKash</h2>
        <span className="text-pink-600 text-sm font-medium cursor-pointer">
          Edit
        </span>
      </div>

      {/* Two Cards Side by Side */}
      <div className="flex gap-3">
        {/* Left: My Offers */}
        <div className="bg-pink-100 flex-1 max-w-[45%] rounded-xl p-4 shadow flex flex-col justify-center items-center">
          <div className="text-3xl mb-2">🎁</div>
          <div className="text-sm font-semibold text-gray-800">My Offers</div>
          <div className="text-[11px] text-gray-500">Tap to explore</div>
        </div>

        {/* Right: 2x2 Grid */}
        <div className="bg-white flex-[2] rounded-xl p-4 shadow grid grid-cols-2 gap-4 items-center justify-items-center">
          {rightItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-xs">
              <div className="text-3xl mb-1">{item.icon}</div>
              <div className="text-gray-700 text-center">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BkashCache;
