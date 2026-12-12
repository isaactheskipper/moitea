import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { StudentLifePage } from './pages/StudentLifePage';

const routeMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Moi Tea Girls Senior School | Kericho, Kenya',
    description: 'A C1 public girls’ boarding senior school in Kericho, Kenya, founded in 1996 by the Kenya Tea Growers Association.',
  },
  '/about': {
    title: 'About Moi Tea Girls | Heritage and purpose',
    description: 'The history, educational purpose and documented identity of Moi Tea Girls Senior School in Kericho County, Kenya.',
  },
  '/academics': {
    title: 'Academics | Moi Tea Girls Senior School',
    description: 'Explore the CBE curriculum, three Senior School pathways and reported academic record of Moi Tea Girls.',
  },
  '/student-life': {
    title: 'Student Life | Moi Tea Girls Senior School',
    description: 'Discover the documented boarding, learning and student-life foundations at Moi Tea Girls Senior School.',
  },
  '/news': {
    title: 'News & Events | Moi Tea Girls Senior School',
    description: 'Read documented developments, announcements and school news from Moi Tea Girls and its education community.',
  },
  '/admissions': {
    title: 'Admissions | Moi Tea Girls Senior School',
    description: 'Follow the official Kenyan Senior School selection and placement process, then contact Moi Tea Girls for current joining details.',
  },
  '/gallery': {
    title: 'Gallery | Moi Tea Girls Senior School',
    description: 'A representative visual archive of academic, community and boarding life for Moi Tea Girls Senior School.',
  },
  '/contact': {
    title: 'Contact | Moi Tea Girls Senior School',
    description: 'Contact Moi Tea Girls Senior School using its published email, telephone and Belgut, Kericho County details.',
  },
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

function SiteLayout() {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const meta = routeMeta[location.pathname] ?? {
      title: 'Page not found | Moi Tea Girls Senior School',
      description: 'The requested Moi Tea Girls Senior School page could not be found.',
    };
    document.title = meta.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = meta.description;
  }, [location.pathname]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <ScrollToTop />
      <Header />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main-content"
          key={location.pathname}
          initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
          transition={{ duration: reduceMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

function App() {
  useEffect(() => {
    const loadingScreen = document.getElementById('loading-screen');
    if (!loadingScreen) return;

    let ready = false;

    const hideLoadingScreen = () => {
      if (ready) return;
      ready = true;
      loadingScreen.classList.add('loaded');
      // Remove from DOM after the fade-out so it never reappears on navigation.
      setTimeout(() => {
        loadingScreen.remove();
      }, 900);
    };

    // Independent failsafe: always dismiss within ~6 seconds regardless of asset state.
    // This works even if fonts, images, or other promises never settle.
    const failsafe = setTimeout(hideLoadingScreen, 6000);

    // Wait for critical assets where practical, but never indefinitely.
    // Fonts: race against a 3-second cap so slow/failed fonts cannot block forever.
    const fontsReady = Promise.race([
      document.fonts.ready,
      new Promise<void>((resolve) => setTimeout(resolve, 3000)),
    ]);

    // Hero image: match by partial src so it works with and without the Vite base path.
    const heroImage = document.querySelector('img[src*="hero-student"]');
    const imageReady = heroImage
      ? new Promise<void>((resolve) => {
          if ((heroImage as HTMLImageElement).complete) {
            resolve();
            return;
          }
          const handler = () => resolve();
          heroImage.addEventListener('load', handler, { once: true });
          heroImage.addEventListener('error', handler, { once: true });
        })
      : Promise.resolve();

    Promise.all([fontsReady, imageReady]).then(() => {
      clearTimeout(failsafe);
      hideLoadingScreen();
    });

    return () => clearTimeout(failsafe);
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="academics" element={<AcademicsPage />} />
          <Route path="student-life" element={<StudentLifePage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="admissions" element={<AdmissionsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
