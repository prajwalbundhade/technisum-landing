import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Brands from '../components/Brands';
import Results from '../components/Results';
import CommonProblems from '../components/CommonProblems';
import Comparison from '../components/Comparison';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';

function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Stats />
      <Brands />
      <Results />
      <CommonProblems />
      <Comparison />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default LandingPage;
