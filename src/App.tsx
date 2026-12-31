import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MagneticCursor } from '@/components/common/MagneticCursor';
import { NotFound } from '@/components/common/NotFound';
import { Hero } from '@/components/hero/Hero';
import { MainLayout } from '@/components/layout/MainLayout';
import { Navbar } from '@/components/navbar/Navbar';
import { Preloader } from '@/components/preloader/Preloader';
import { useTheme } from '@/hooks/useTheme';

const About = lazy(() =>
  import('@/components/about/About').then((m) => ({ default: m.About }))
);
const Skills = lazy(() =>
  import('@/components/skills/Skills').then((m) => ({ default: m.Skills }))
);
const Education = lazy(() =>
  import('@/components/education/Education').then((m) => ({ default: m.Education }))
);
const Experience = lazy(() =>
  import('@/components/experience/Experience').then((m) => ({ default: m.Experience }))
);
const Projects = lazy(() =>
  import('@/components/projects/Projects').then((m) => ({ default: m.Projects }))
);
const GitHubDashboard = lazy(() =>
  import('@/components/github/GitHubDashboard').then((m) => ({
    default: m.GitHubDashboard,
  }))
);
const BrickBreaker = lazy(() =>
  import('@/components/playground/BrickBreaker').then((m) => ({
    default: m.BrickBreaker,
  }))
);
const Contact = lazy(() =>
  import('@/components/contact/Contact').then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import('@/components/footer/Footer').then((m) => ({ default: m.Footer }))
);

const PRELOADER_SESSION_KEY = 'pranav_portfolio_preloaded';

function isKnownRoute(pathname: string): boolean {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const [preloaderDone, setPreloaderDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(PRELOADER_SESSION_KEY) === 'true';
  });

  const [navbarReady, setNavbarReady] = useState<boolean>(false);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(PRELOADER_SESSION_KEY, 'true');
    }
    setPreloaderDone(true);
  }, []);

  const handleNavbarReveal = useCallback(() => {
    setNavbarReady(true);
  }, []);

  const handleGoHome = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState(null, '', '/');
      setPathname('/');
    }
  }, []);

  if (!isKnownRoute(pathname)) {
    return (
      <MainLayout>
        <MagneticCursor />
        <NotFound onGoHome={handleGoHome} />
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <MagneticCursor />
      {!preloaderDone && <Preloader onComplete={handlePreloaderComplete} />}
      <Navbar ready={navbarReady} theme={theme} onToggleTheme={toggleTheme} />
      <Hero canAnimate={preloaderDone} onNavbarReveal={handleNavbarReveal} />
      <Suspense fallback={null}>
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <GitHubDashboard />
        <BrickBreaker />
        <Contact />
        <Footer />
      </Suspense>
    </MainLayout>
  );
}

export default App;
