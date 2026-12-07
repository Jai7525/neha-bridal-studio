import { BookingSelectionProvider } from "@/components/booking-selection-context";
import { Footer } from "@/components/Footer";
import { SectionChoreography } from "@/components/motion/section-choreography";
import { SmoothScrollProvider } from "@/components/motion/smooth-scroll-provider";
import { Navbar } from "@/components/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { BookingSection } from "@/components/sections/BookingSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <BookingSelectionProvider>
        <a
          href="#main-content"
          className="type-detail sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:border focus:border-kumkum focus:bg-ivory focus:px-4 focus:py-3 focus:text-charcoal"
        >
          Skip to content
        </a>

        <Navbar />
        <SectionChoreography />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <GallerySection />
          <PackagesSection />
          <TestimonialsSection />
          <BookingSection />
        </main>

        <Footer />
      </BookingSelectionProvider>
    </SmoothScrollProvider>
  );
}
