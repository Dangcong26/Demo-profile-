import { MotionConfig } from 'framer-motion';
import { Navbar, navItems } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuroraBackground } from './components/AuroraBackground';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Education } from './sections/Education';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Experience } from './sections/Experience';
import { Achievements } from './sections/Achievements';
import { Interests } from './sections/Interests';
import { Contact } from './sections/Contact';
import { useTheme } from './hooks/useTheme';
import { useThemeMetaSync } from './hooks/useThemeMetaSync';
import { useActiveSection } from './hooks/useActiveSection';

const sectionIds = navItems.map((item) => item.id);

export function App() {
  const { theme, toggleTheme } = useTheme();
  useThemeMetaSync(theme);
  const activeSection = useActiveSection(sectionIds);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-[var(--text-main)]">
        <AuroraBackground theme={theme} />

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Experience />
          <Achievements />
          <Interests />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
