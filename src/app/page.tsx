import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import About from "@/components/About";
import CampusGallery from "@/components/CampusGallery";
import Programs from "@/components/Programs";
import Stats from "@/components/Stats";
import Instructors from "@/components/Instructors";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import { FAQPageSchema } from "@/components/Schema";
import Blog from "@/components/Blog";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white relative">
      {/* Floating Navbar */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>
      
      {/* Main Content */}
      <div>
        <Hero />
        <Features />
        <About />
        <CampusGallery />
        <Programs />
        <Stats />
        <Instructors />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Blog />
        <Footer />
      </div>
      
      <FAQPageSchema />
    </main>
  );
}
