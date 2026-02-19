import HeroSection     from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import StorySection    from "@/components/StorySection";
import ContactSection  from "@/components/ContactSection";
import Footer          from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-neutral-950">
      <HeroSection />
      <FeaturesSection />
      <StorySection />
      <ContactSection />
      <Footer />
    </main>
  );
}
