const results = [
  {
    title: 'Total Purchase',
    value: '₹20,101,041.11',
    sub: 'ROAS: 8.4x | 30 Days Campaign',
    bg: 'bg-green-50',
    accent: 'text-green-600',
    border: 'border-green-100',
  },
  {
    title: 'Ad Revenue Generated',
    value: '₹12,54,982',
    sub: 'ROAS: 6.2x | Meta Ads',
    bg: 'bg-blue-50',
    accent: 'text-blue-600',
    border: 'border-blue-100',
  },
  {
    title: 'New Customers Acquired',
    value: '3,420',
    sub: 'CPL: ₹148 | Google Ads',
    bg: 'bg-purple-50',
    accent: 'text-purple-600',
    border: 'border-purple-100',
  },
  {
    title: 'Return on Ad Spend',
    value: '7.8x',
    sub: 'Month over Month',
    bg: 'bg-yellow-50',
    accent: 'text-yellow-600',
    border: 'border-yellow-100',
  },
  {
    title: 'Cost Per Purchase',
    value: '₹342',
    sub: 'Down from ₹890 | 60% Reduction',
    bg: 'bg-pink-50',
    accent: 'text-pink-600',
    border: 'border-pink-100',
  },
  {
    title: 'Monthly Revenue Growth',
    value: '+210%',
    sub: 'Q3 2024 vs Q3 2023',
    bg: 'bg-indigo-50',
    accent: 'text-indigo-600',
    border: 'border-indigo-100',
  },
];

function Results() {
  return (
    <section className="bg-white py-16 px-4" id="results">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Real Results, Real Numbers
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Numbers don't lie. Here's what we've achieved for our clients across different industries.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {results.map((item, index) => (
            <div
              key={index}
              className={`rounded-2xl border ${item.border} ${item.bg} p-6 flex flex-col gap-2`}
            >
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest">
                {item.title}
              </p>
              <p className={`text-3xl font-extrabold ${item.accent}`}>
                {item.value}
              </p>
              <p className="text-sm text-gray-500">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Results;
