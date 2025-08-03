import React from 'react';


const Header = () => {
  return (
    <div className="bg-pink-600 text-white p-4 flex items-center justify-between rounded-b-2xl">
      <div className="flex items-center gap-3">
        <img
          src="https://nationaltoday.com/wp-content/uploads/2022/10/456841065-min-1200x834.jpg"
          alt="Profile"
          className="w-12 h-12 rounded-full border-2 border-white"
        />
        <div>
          <h2 className="font-semibold text-sm">TIRTHA BABU</h2>
          <button className="bg-white text-pink-600 text-xs px-3 py-1 rounded-full mt-1">
            Tap for Balance
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 text-white text-xl">
        <span>🏆</span>
        <span>📨</span>
      </div>
    </div>
  );
};

export default Header;