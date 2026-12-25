import { Navbar } from './components/Navbar';
import { HeroParallax } from './components/HeroParallax';
import { AboutSection } from './components/AboutSection';
import { DivisionsSection } from './components/DivisionsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { GallerySection } from './components/GallerySection';
import { ContactFooter } from './components/ContactFooter';

export function App() {
  return (
    <div className="min-h-screen bg-[var(--surface-page)] text-[var(--ink-primary)]">
      <Navbar />
      <main>
        <HeroParallax />
        <AboutSection />
        <DivisionsSection />
        <ProgramsSection />
        <GallerySection />
      </main>
      <ContactFooter />
    </div>
  );
}

export default App;
