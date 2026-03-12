import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Rohan Mehta",
    role: "Founder, Kisah Clothing",
    quote:
      "Technisum transformed our Meta ads. We went from a 2x ROAS to a consistent 7x in under 90 days. The team is data-obsessed and highly responsive.",
    rating: 5,
    initial: "R",
    color: "bg-blue-500",
  },
  {
    name: "Sneha Kapoor",
    role: "Co-Founder, Teenilicious",
    quote:
      "Finally, an agency that actually understands D2C. Their creative testing framework helped us find winning ads faster than ever. Highly recommended!",
    rating: 5,
    initial: "S",
    color: "bg-purple-500",
  },
  {
    name: "Arjun Singh",
    role: "CEO, Mystique Fashion",
    quote:
      "The transparency and communication from Technisum is unlike anything we have experienced. Real dashboards, real results, and they own their outcomes.",
    rating: 5,
    initial: "A",
    color: "bg-green-500",
  },
];

function Testimonials() {
  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto">
            Don't just take our word for it — here's what brand founders say after working with us.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm flex flex-col gap-4"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              {/* Quote */}
              <p className="text-sm text-gray-600 leading-relaxed italic">
                "{t.quote}"
              </p>
              {/* Author */}
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-50">
                <div
                  className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-sm`}
                >
                  {t.initial}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
