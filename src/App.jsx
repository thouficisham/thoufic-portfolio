import { useTheme } from './hooks/useTheme';
import CubeBackground from './components/CubeBackground';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { mode, cycleMode, resolvedTheme } = useTheme();

  return (
    <>
      <CubeBackground resolvedTheme={resolvedTheme} />
      <Nav mode={mode} onToggleTheme={cycleMode} />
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
