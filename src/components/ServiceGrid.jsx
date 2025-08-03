import React from 'react';

const services = [
  { label: "Send Money", icon: "💸" },
  { label: "Mobile Recharge", icon: "📱" },
  { label: "Cash Out", icon: "🤲" },
  { label: "Make Payment", icon: "🛍️" },
  { label: "Add Money", icon: "👛" },
  { label: "Pay Bill", icon: "⚡" },
  { label: "Savings", icon: "🏦" },
  { label: "Loan", icon: "📄" },
  { label: "Insurance", icon: "🛡️" },
  { label: "bKash to Bank", icon: "🏛️" },
  { label: "Education Fee", icon: "📚" },
  { label: "Microfinance", icon: "🤝" },
  { label: "Toll", icon: "🚧" },
  { label: "Request Money", icon: "🙋" },
  { label: "Remittance", icon: "🌍" },
  { label: "Donation", icon: "❤️" },
];

const ServiceGrid = () => {
  return (
    <div className="grid grid-cols-4 gap-4 px-4 py-6 bg-white rounded-xl shadow-sm">
      {services.map((service, index) => (
        <div
          key={index}
          className="flex flex-col items-center justify-center text-center text-xs hover:scale-105 transition-transform duration-200"
        >
          <div className="text-2xl bg-pink-100 w-12 h-12 flex items-center justify-center rounded-full shadow-md mb-1">
            {service.icon}
          </div>
          <span className="text-gray-700">{service.label}</span>
        </div>
      ))}
    </div>
  );
};

export default ServiceGrid;
