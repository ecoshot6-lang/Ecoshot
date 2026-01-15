import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProductOverview from "@/components/ProductOverview";
import Achievements from "@/components/Achievements";
import ProductVariants from "@/components/ProductVariants";
import AboutUs from "@/components/AboutUs";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ProductOverview />
      <Achievements />
      <ProductVariants />
      <AboutUs />
      <ContactForm />
      <Footer />
    </main>
  );
}
