import Navbar from "@/components/layout/Navbar";
import AboutHeroSection from "@/components/sections/about/AboutHeroSection";
import BoardroomSection from "@/components/sections/about/BoardroomSection";
import ClientsSection from "@/components/sections/about/ClientsSection";
import PartnersSection from "@/components/sections/about/PartnersSection";
import FeatureCardsSection from "@/components/sections/shared/FeatureCardsSection";
import StatsSection from "@/components/sections/shared/StatsSection";
import StorySection from "@/components/sections/about/StorySection";
import ClosingSection from "@/components/sections/shared/ClosingSection";
import {getAboutPage} from "@/sanity/queries";

export async function generateMetadata() {
  const aboutPage = await getAboutPage();

  return {
    title: aboutPage?.seo?.title || "About Us - Auvant",
    description:
      aboutPage?.seo?.description ||
      "Auvant was built by CFOs who wanted better advice: senior finance counsel with a live view of capital, risk and structure.",
  };
}

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHeroSection />
        <StorySection />
        <StatsSection />
        <FeatureCardsSection />
        <BoardroomSection />
        <PartnersSection />
        <ClientsSection />
        <ClosingSection
          heading="Work with partners who have sat where you sit."
          text="Book a 45-minute briefing with a senior partner and see how we would approach your next capital decision."
        />
      </main>
    </>
  );
}
