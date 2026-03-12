const stats = [
  { value: '100+', label: 'Brands Scaled' },
  { value: '₹20Cr+', label: 'Revenue Generated' },
  { value: '6.2+', label: 'AVG ROAS' },
  { value: '7+', label: 'Years Experience' },
];

function Stats() {
  return (
    <section className="bg-blue-600 py-12 px-4" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-blue-100 font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;
