import { X } from 'lucide-react';

const problems = [
  {
    title: "Vanity Metrics Focus",
    desc: "Other agencies dazzle you with impressions and clicks, but ignore actual sales and profitability.",
  },
  {
    title: "Zero Clarity",
    desc: "No clear reporting, vague dashboards, and zero explanation of where your money actually goes.",
  },
  {
    title: "Inconsistent Communication",
    desc: "Slow replies, missed calls, and you are always chasing updates instead of getting proactive ones.",
  },
  {
    title: "Cookie-Cutter Strategies",
    desc: "Templates used across every client with no customization for your niche, audience, or goals.",
  },
  {
    title: "No Accountability",
    desc: "When campaigns fail, there is no ownership — just excuses and a request for more budget.",
  },
  {
    title: "High Fees, Low ROI",
    desc: "You pay premium retainers yet see underwhelming returns with no clear path to profitability.",
  },
];

function CommonProblems() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            Common Problems With Other Agencies
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Sound familiar? These are the issues D2C brand owners face every day when working with the wrong agency.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex gap-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex-shrink-0 w-9 h-9 bg-red-100 rounded-full flex items-center justify-center">
                <X size={16} className="text-red-500" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CommonProblems;
