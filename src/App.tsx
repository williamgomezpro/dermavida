import Header from "./components/Header";
import Hero from "./components/Hero";
import Nosotros from "./components/Nosotros";
import Tratamientos from "./components/Tratamientos";
import Resenas from "./components/Resenas";
import Expertos from "./components/Expertos";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative min-h-screen bg-white-warm selection:bg-gold-primary/30 selection:text-cafe">
      
      {/* Premium Sticky Header Navigation */}
      <Header />

      {/* Main Content Layout */}
      <main className="relative">
        {/* Full screen cinematic Hero */}
        <Hero />

        {/* Philosophy & Nosotros (Black premium theme) */}
        <Nosotros />

        {/* Clinical, Esthetic, Trichology Treatments (Ivory theme) */}
        <Tratamientos />

        {/* Verified Patient Reviews (White-warm card carousel/grid) */}
        <Resenas />

        {/* Doctor and Specialist experts (Ivory theme) */}
        <Expertos />
      </main>

      {/* Footer & Contact & Legal Medical Disclaimer (Black premium theme) */}
      <Footer />

      {/* Floating high-conversion WhatsApp support trigger */}
      <FloatingWhatsApp />
      
    </div>
  );
}
