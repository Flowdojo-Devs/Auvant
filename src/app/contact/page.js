import Navbar from "@/components/layout/Navbar";
import ContactHeroSection from "@/components/sections/contact/ContactHeroSection";
import StoriesSection from "@/components/sections/home/StoriesSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";

export const metadata = {
  title: "Contact - Auvant",
  description: "Talk to a senior Auvant partner. Tell us about your next capital decision and we will reply with how we would approach it.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHeroSection />
        <StoriesSection />
        <FaqsSection />
      </main>
    </>
  );
}
