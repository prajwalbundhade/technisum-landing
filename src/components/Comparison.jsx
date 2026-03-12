import { X, Check } from 'lucide-react';

const otherAgencies = [
  'Focuses on vanity metrics like likes & impressions',
  'Vague, hard-to-understand reporting',
  'Generic cookie-cutter strategies',
  'Slow communication & missed deadlines',
  'No accountability when results dip',
  'Charges high fees with low ROI',
];

const technisum = [
  'Revenue & ROAS focused campaigns only',
  'Crystal clear, real-time dashboards',
  'Custom strategy built for your brand',
  'Dedicated account manager, always on',
  'Full ownership of results, good or bad',
  'Performance-tied pricing model',
];

function Comparison() {
  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Why Choose Technisum Over Other Agencies?
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            A side-by-side look at what makes us different from the rest.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Other Agencies */}
          <div className="bg-red-50 border border-red-100 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-red-600 mb-5 pb-4 border-b border-red-100">
              ❌ Other Agencies
            </h3>
            <ul className="space-y-3">
              {otherAgencies.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-red-100 rounded-full flex items-center justify-center mt-0.5">
                    <X size={12} className="text-red-500" />
                  </div>
                  <span className="text-sm text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technisum */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-blue-600 mb-5 pb-4 border-b border-blue-100">
              ✅ Technisum+
            </h3>
            <ul className="space-y-3">
              {technisum.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
                    <Check size={12} className="text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Comparison;
