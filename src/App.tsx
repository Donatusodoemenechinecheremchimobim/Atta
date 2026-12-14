import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndHeritage } from './components/AboutAndHeritage';
import { SubjectsSection } from './components/SubjectsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SmoothScrollProvider } from './components/InteractivePrimitives';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <div className="min-h-screen flex flex-col bg-[#FAFAF8] text-[#171C19] overflow-x-clip">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#14452F] focus:text-white focus:rounded-md focus:text-sm"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content" className="flex-1">
            <HeroSection />
            <AboutAndHeritage />
            <SubjectsSection />
            <AdmissionsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
