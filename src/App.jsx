import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import IntroSection from './components/IntroSection';
import BioCarousel from './components/BioCarousel';
import VideosSection from './components/VideosSection';
import PhotosSection from './components/PhotosSection';
import WhyMeSection from './components/WhyMeSection';
import PartnershipsSection from './components/PartnershipsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import PhotoLightbox from './components/PhotoLightbox';
import VideoLightbox from './components/VideoLightbox';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem('jujuscaptures_theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore SecurityError in sandboxed frames
    }
    const prefersDark =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  });

  const [activeVideo, setActiveVideo] = useState(null);
  const [activePhoto, setActivePhoto] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.classList.toggle('dark-mode', theme === 'dark');
    document.body.setAttribute('data-theme', theme);
    document.body.classList.toggle('dark-mode', theme === 'dark');
    try {
      window.localStorage.setItem('jujuscaptures_theme', theme);
    } catch {
      // Ignore SecurityError
    }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActivePhoto(null);
        setActiveVideo(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <IntroSection />
      <BioCarousel />
      <VideosSection onSelectVideo={setActiveVideo} />
      <PhotosSection onSelectPhoto={setActivePhoto} />
      <WhyMeSection />
      <PartnershipsSection />
      <ContactSection />
      <Footer onToggleTheme={toggleTheme} />

      <PhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
      <VideoLightbox video={activeVideo} onClose={() => setActiveVideo(null)} />
    </>
  );
}
