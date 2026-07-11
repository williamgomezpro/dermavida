import React, { Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import { LazyLoad } from "./components/LazyLoad";

// Lazy load components that are below the fold to reduce initial JS payload
const FloatingWhatsApp = React.lazy(() => import("./components/FloatingWhatsApp"));
const Nosotros = React.lazy(() => import("./components/Nosotros"));
const Tratamientos = React.lazy(() => import("./components/Tratamientos"));
const Resenas = React.lazy(() => import("./components/Resenas"));
const Expertos = React.lazy(() => import("./components/Expertos"));
const Footer = React.lazy(() => import("./components/Footer"));

export default function App() {
  const [loadInteractive, setLoadInteractive] = React.useState(false);

  React.useEffect(() => {
    // Wait for the window to fully load before initializing heavy interactive background tasks
    const handleLoad = () => {
      setTimeout(() => setLoadInteractive(true), 1500); // Wait a bit after load to prioritize paint
    };

    if (document.readyState === 'complete') {
      handleLoad();
    } else {
      window.addEventListener('load', handleLoad);
    }
    
    // Fallback: Also trigger on interaction
    const interactionEvents = ['scroll', 'touchstart', 'mousemove'];
    const handleInteraction = () => {
      setLoadInteractive(true);
      interactionEvents.forEach(e => window.removeEventListener(e, handleInteraction));
    };
    interactionEvents.forEach(e => window.addEventListener(e, handleInteraction, { once: true, passive: true }));

    return () => {
      window.removeEventListener('load', handleLoad);
      interactionEvents.forEach(e => window.removeEventListener(e, handleInteraction));
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white-warm selection:bg-gold-primary/30 selection:text-cafe">
      
      {/* Premium Sticky Header Navigation */}
      <Header />

      {/* Main Content Layout */}
      <main className="relative">
        {/* Full screen cinematic Hero */}
        <Hero />

        {/* Suspense boundary for lazy loaded components */}
        <Suspense fallback={<div className="h-32 flex items-center justify-center text-gold-primary/50 text-sm">Cargando secciones...</div>}>
          {/* Philosophy & Nosotros (Black premium theme) */}
          <LazyLoad rootMargin="400px">
            <Nosotros />
          </LazyLoad>

          {/* Clinical, Esthetic, Trichology Treatments (Ivory theme) */}
          <LazyLoad rootMargin="400px">
            <Tratamientos />
          </LazyLoad>

          {/* Verified Patient Reviews (White-warm card carousel/grid) */}
          <LazyLoad rootMargin="400px">
            <Resenas />
          </LazyLoad>

          {/* Doctor and Specialist experts (Ivory theme) */}
          <LazyLoad rootMargin="400px">
            <Expertos />
          </LazyLoad>
        </Suspense>
      </main>

      {/* Footer & Contact & Legal Medical Disclaimer (Black premium theme) */}
      <Suspense fallback={null}>
        <LazyLoad rootMargin="800px">
          <Footer />
        </LazyLoad>
      </Suspense>

      {/* Floating high-conversion WhatsApp support trigger */}
      {loadInteractive && (
        <Suspense fallback={null}>
          <FloatingWhatsApp />
        </Suspense>
      )}
      
    </div>
  );
}
