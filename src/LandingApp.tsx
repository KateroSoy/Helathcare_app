import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import { ProcessSteps, EducationModules } from './components/EducationModules';
import Features from './components/Features';
import Metrics from './components/Metrics';
import Testimonials from './components/Testimonials';
import Badges from './components/Badges';
import FAQ from './components/FAQ';
import FinalCTA, { Footer } from './components/FinalCTA';

export default function LandingApp() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustStrip />
      <ProcessSteps />
      <EducationModules />
      <Features />
      <Metrics />
      <Testimonials />
      <Badges />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
