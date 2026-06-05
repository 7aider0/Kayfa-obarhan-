import AboutUsSection from "../components/aboutUsSection";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import TestimonialsSection from "../components/TestimonialsSection";

export default function HomePage() {
  return (
    <div className="relative flex flex-1 flex-col justify-center gap-5 container ">
      <HeroSection />

      <AboutUsSection />
      <ServicesSection />
      <TestimonialsSection />
    </div>
  );
}
