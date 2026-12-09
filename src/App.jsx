import { useEffect } from 'react';
import { useTheme } from './hooks/useTheme';
import { soundEngine, useSound } from './hooks/useSound';
import CubeBackground from './components/CubeBackground';
import CursorGlow from './components/CursorGlow';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

const INTERACTIVE_SELECTOR = 'a, button, .card, .chip, .btn';

export default function App() {
  const { mode, cycleMode, resolvedTheme } = useTheme();
  const { enabled: soundEnabled, toggle: toggleSound } = useSound();

  useEffect(() => {
    let lastHovered = null;

    const handlePointerDown = () => {
      soundEngine.unlock();
      soundEngine.playClick();
    };

    const handlePointerOver = (event) => {
      const match =
        event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;

      if (match) {
        if (match !== lastHovered) {
          lastHovered = match;
          soundEngine.playHover();
        }
      } else {
        lastHovered = null;
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerover', handlePointerOver, { passive: true });

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerover', handlePointerOver);
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <CubeBackground resolvedTheme={resolvedTheme} />
      <CursorGlow />
      <CustomCursor />
      <Nav
        mode={mode}
        onToggleTheme={cycleMode}
        soundEnabled={soundEnabled}
        onToggleSound={toggleSound}
      />
      <main className="relative z-[1]">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
