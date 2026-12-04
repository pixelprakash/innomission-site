import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Home from './pages/Home';
import Programs from './pages/Programs';
import Challenges from './pages/Challenges';
import Inspire from './pages/Inspire';
import Collaborate from './pages/Collaborate';
import About from './pages/About';
import Contact from './pages/Contact';
import Quiz from './pages/Quiz';
import '../redesign/redesign.css';   // same design system as v1
import './v2.css';                   // v2-only layouts

const FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Epilogue:wght@300;400;500;600&family=Platypi:wght@300;400;500&display=swap';

const TITLES = {
  '/': 'InnoMission — Academia, Industry & Government Innovation',
  '/programs': 'Programs, Training & Innovation Quizzes — InnoMission',
  '/challenges': 'Global Open Innovation Challenges — InnoMission',
  '/inspire': 'Inspire: Videos, Dialogues & Insights — InnoMission',
  '/collaborate': 'Collaborate With InnoMission',
  '/about': 'About — InnoMission',
  '/contact': 'Partner With Us — InnoMission',
  '/quiz': 'The 3-Minute Innovation Spark — InnoMission',
};

export default function V2App() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!document.getElementById('rd-fonts')) {
      const link = document.createElement('link');
      link.id = 'rd-fonts';
      link.rel = 'stylesheet';
      link.href = FONT_HREF;
      document.head.appendChild(link);
    }
    const before = document.title;
    return () => { document.title = before; };
  }, []);

  useEffect(() => { document.title = TITLES[pathname] || TITLES['/']; }, [pathname]);

  // #anchors, including links followed from another page
  useEffect(() => {
    if (!hash) return undefined;
    const t = setTimeout(() => {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ block: 'start' });
    }, 80);
    return () => clearTimeout(t);
  }, [pathname, hash]);

  return (
    <div className="rd v2">
      <a href="#main-content" className="rd-skip">Skip to main content</a>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<Programs />} />
        <Route path="/challenges" element={<Challenges />} />
        <Route path="/inspire" element={<Inspire />} />
        <Route path="/collaborate" element={<Collaborate />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/quiz" element={<Quiz />} />
        {/* v1 addresses keep working after switching */}
        <Route path="/services" element={<Navigate to="/collaborate" replace />} />
        <Route path="/insights" element={<Navigate to="/inspire" replace />} />
        <Route path="/blogs" element={<Navigate to="/inspire" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </div>
  );
}
