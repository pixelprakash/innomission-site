import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { COLORS } from './utils/constants';

/* v2 is the website. The earlier versions (v1 in src/redesign, the original in
   src/pages) and the version switch are commented out below, not deleted.
   v2 still shares styles and components with v1, so keep src/redesign. */
// import { Routes, Route, Navigate } from 'react-router-dom';
// import { Nav, Footer, SkipLink } from './components';
// import { DesignProvider, useDesign, DESIGNS } from './design/DesignContext';
// import DesignSwitch from './design/DesignSwitch';

const V2App = lazy(() => import('./v2/V2App'));

// /* Redesign is code-split so visitors on the current design never download it */
// const RedesignApp = lazy(() => import('./redesign/RedesignApp'));
//
// /* pages that only exist in v2 → nearest equivalent in the other versions */
// const V2_ONLY = {
//   current: { '/challenges': '/programs', '/inspire': '/blogs', '/collaborate': '/services', '/quiz': '/programs' },
//   redesign: { '/challenges': '/programs', '/inspire': '/insights', '/collaborate': '/services', '/quiz': '/programs' },
// };
//
// /* ── Lazy-loaded pages (code splitting) ── */
// const HomePage = lazy(() => import('./pages/Home'));
// // const HackathonPage = lazy(() => import('./pages/Hackathon'));
// const ServicesPage = lazy(() => import('./pages/Services'));
// const ProgramsPage = lazy(() => import('./pages/Programs'));
// const AboutPage = lazy(() => import('./pages/About'));
// const BlogsPage = lazy(() => import('./pages/Blogs'));
// const ContactPage = lazy(() => import('./pages/Contact'));

/* ── ScrollToTop — reset scroll position on route change ── */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/* ── Loading fallback ── */
function PageLoader() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: COLORS.cream,
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 40,
            height: 40,
            border: `3px solid ${COLORS.lightGray}`,
            borderTopColor: COLORS.electric,
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
            margin: '0 auto 16px',
          }}
        />
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: COLORS.slate }}>
          Loading...
        </p>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </div>
  );
}

// /* ── Current site layout (unchanged) ── */
// function CurrentSite() {
//   return (
//     <>
//       <SkipLink />
//       <Nav />
//       <Suspense fallback={<PageLoader />}>
//         <Routes>
//           <Route path="/" element={<HomePage />} />
//           {/* <Route path="/hackathon" element={<HackathonPage />} /> */}
//           <Route path="/services" element={<ServicesPage />} />
//           <Route path="/programs" element={<ProgramsPage />} />
//           <Route path="/about" element={<AboutPage />} />
//           <Route path="/blogs" element={<BlogsPage />} />
//           {/* the redesign calls this page /insights; keep switching between variants seamless */}
//           <Route path="/insights" element={<Navigate to="/blogs" replace />} />
//           {Object.entries(V2_ONLY.current).map(([from, to]) => <Route key={from} path={from} element={<Navigate to={to} replace />} />)}
//           <Route path="/contact" element={<ContactPage />} />
//         </Routes>
//       </Suspense>
//       <Footer />
//     </>
//   );
// }
//
// /* ── App: picks the design variant (A/B) ── */
// function DesignRouter() {
//   const { design, showSwitch } = useDesign();
//   const { pathname } = useLocation();
//
//   let view;
//   if (design === DESIGNS.V2) view = <V2App />;
//   else if (design === DESIGNS.REDESIGN) {
//     const redirect = V2_ONLY.redesign[pathname];
//     view = redirect ? <Navigate to={redirect} replace /> : <RedesignApp />;
//   } else view = <CurrentSite />;
//
//   return (
//     <>
//       <Suspense fallback={<PageLoader />}>{view}</Suspense>
//       {showSwitch && <DesignSwitch />}
//     </>
//   );
// }

export default function App() {
  // the v2 styles are scoped to this attribute
  useEffect(() => { document.documentElement.setAttribute('data-design', 'v2'); }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Suspense fallback={<PageLoader />}>
        <V2App />
      </Suspense>
    </BrowserRouter>
  );
}

// export default function App() {
//   return (
//     <DesignProvider>
//       <BrowserRouter>
//         <ScrollToTop />
//         <DesignRouter />
//       </BrowserRouter>
//     </DesignProvider>
//   );
// }
