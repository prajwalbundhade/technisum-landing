const brands = [
  'KISAH', 'Teenilicious', 'Mystique', 'Fabindia', 'Zara', 'H&M',
  'Myntra', 'Nykaa', 'Bewakoof', 'Rustorange', 'Priyaasi', 'Aurelia',
];

function Brands() {
  return (
    <section className="bg-gray-50 py-14 px-4" id="services">
      <div className="max-w-6xl mx-auto">
        <p className="text-center text-sm font-semibold text-gray-400 uppercase tracking-widest mb-8">
          Brands We've Helped Scale
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-6">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="flex items-center justify-center h-14 bg-white rounded-xl border border-gray-100 shadow-sm"
            >
              <span className="text-sm font-bold text-gray-400 tracking-tight">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Brands;
