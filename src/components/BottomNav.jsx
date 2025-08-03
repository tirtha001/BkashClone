import React from 'react';

const BottomNav = () => {
  return (
    <div className ="fixed bottom-0 left-0 w-full bg-white shadow-md flex justify-around items-center py-2 z-50 border-t rounded-t-xl">
      <div className="flex flex-col items-center text-pink-600">
        <span className="text-xl">🏠</span>
        <span className="text-xs">Home</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-xl">📷</span>
        <span className="text-xs">Scan QR</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-xl">🔍</span>
        <span className="text-xs">Search</span>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-xl">📩</span>
        <span className="text-xs">Inbox</span>
      </div>
    </div>
  );
};

export default BottomNav;
