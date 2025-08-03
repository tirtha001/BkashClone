import React from 'react';

const myBkashFeatures = [
  { label: "Send Money", icon: "💸" },
  { label: "Mobile Recharge", icon: "📱" },
  { label: "Cash Out", icon: "🤲" },
  { label: "Make Payment", icon: "🛍️" },
  { label: "Pay Bill", icon: "⚡" },
  { label: "Loan", icon: "📄" },
];

const MyBkash = () => {
  return (
    <div className="px-4 py-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-gray-800">My bKash</h2>
        <button className="text-pink-600 text-sm font-medium">Edit</button>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-3 gap-4">
        {myBkashFeatures.map((feature, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center bg-white rounded-xl shadow-md p-4 text-center text-xs hover:shadow-lg transition"
          >
            <div className="text-2xl mb-2">{feature.icon}</div>
            <span className="text-gray-700">{feature.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyBkash;