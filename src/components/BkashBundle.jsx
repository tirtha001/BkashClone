const bundles = [
  {
    title: '100 Send Money',
    duration: '30 Days',
    price: 249,
    save: 251,
  },
  {
    title: '50 Cash Out',
    duration: '15 Days',
    price: 139,
    save: 111,
  },
  {
    title: '25 Send Money',
    duration: '30 Days',
    price: 94,
    save: 31,
  },
  {
    title: '69 Taka Recharge',
    duration: '20 Days',
    price: 65,
    save: 50,
  },
];

const BkashBundle = () => {
  return (
    <div className="px-4 mt-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="font-semibold text-gray-700">bKash Bundle</h2>
        <span className="text-pink-600 text-sm font-medium cursor-pointer">
          See All
        </span>
      </div>
      <div className="flex overflow-x-auto space-x-4 scrollbar-hide">
        {bundles.map((bundle, index) => (
          <div
            key={index}
            className="min-w-[240px] bg-white rounded-xl p-4 shadow"
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">📤</span>
              <div>
                <h3 className="font-bold text-sm">{bundle.title}</h3>
                <p className="text-xs text-gray-400">{bundle.duration}</p>
              </div>
              <span className="ml-auto text-sm font-bold">৳{bundle.price}</span>
            </div>
            <div className="text-xs text-white bg-pink-600 inline-block px-2 py-1 rounded-full">
              Save ৳{bundle.save}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BkashBundle;
