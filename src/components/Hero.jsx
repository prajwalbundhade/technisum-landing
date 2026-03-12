import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

function Hero() {
  return (
    <section className="bg-white py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        {/* Tagline Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 text-xs font-semibold px-4 py-2 rounded-full mb-6 border border-blue-100">
          <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
          Performance Marketing Agency
        </div>

        {/* Main Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
          Scale Your E-commerce Brand With{' '}
          <br className="hidden md:block" />
          Data Driven{' '}
          <span className="text-blue-600">Performance Marketing</span>
        </h1>

        {/* Subtext */}
        <p className="text-base md:text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          We help D2C brands unlock consistent, profitable growth through
          precision ad campaigns, creative testing, and transparent reporting —
          no fluff, just results.
        </p>

        {/* CTA Button */}
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 bg-blue-600 text-white font-semibold text-base px-8 py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
        >
          Book a Call
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>

        {/* Trust Signals */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
          {/* Avatars */}
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              {['A', 'B', 'C', 'D'].map((letter, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white"
                  style={{ backgroundColor: ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'][i] }}
                >
                  {letter}
                </div>
              ))}
            </div>
            {/* Stars */}
            <div className="flex flex-col items-start">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                ))}
              </div>
              <span className="text-xs text-gray-500 mt-0.5">Trusted by 500+ happy clients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
