import { useEffect, useRef, useState } from "react";
import AboutSection from "./components/AboutSection";
import Chatbot from "./components/Chatbot";
import ComplaintSection from "./components/ComplaintSection";
import DevelopmentDashboard from "./components/DevelopmentDashboard";
import EmergencyContacts from "./components/EmergencyContacts";
import Footer from "./components/Footer";
import GallerySection from "./components/GallerySection";
import HeroSection from "./components/HeroSection";
import MembersSection from "./components/MembersSection";
import Navbar from "./components/Navbar";
import NewsSection from "./components/NewsSection";
import SchemesSection from "./components/SchemesSection";
import ServicesSection from "./components/ServicesSection";
import TopBanner from "./components/TopBanner";
import VillageMap from "./components/VillageMap";

export default function App() {
  const [navSticky, setNavSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => setNavSticky(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background font-body">
      <TopBanner />
      <Navbar sticky={navSticky} />
      <main>
        <HeroSection />
        <AboutSection />
        <MembersSection />
        <ServicesSection />
        <ComplaintSection />
        <SchemesSection />
        <DevelopmentDashboard />
        <VillageMap />
        <NewsSection />
        <GallerySection />
        <EmergencyContacts />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
}
