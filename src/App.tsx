import React, { Suspense } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";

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
    // Delay loading interactive components to prioritize LCP and initial render
    const timer = setTimeout(() => setLoadInteractive(true), 1500);
    return () => clearTimeout(timer);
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
          <Nosotros />

          {/* Clinical, Esthetic, Trichology Treatments (Ivory theme) */}
          <Tratamientos />

          {/* Verified Patient Reviews (White-warm card carousel/grid) */}
          <Resenas />

          {/* Doctor and Specialist experts (Ivory theme) */}
          <Expertos />
        </Suspense>
      </main>

      {/* Footer & Contact & Legal Medical Disclaimer (Black premium theme) */}
      <Suspense fallback={null}>
        <Footer />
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
