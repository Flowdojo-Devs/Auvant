import Navbar from "@/components/layout/Navbar";
import ArticleGridSection from "@/components/sections/insights/ArticleGridSection";
import InsightsHeroSection from "@/components/sections/insights/InsightsHeroSection";
import ReadingPathsSection from "@/components/sections/insights/ReadingPathsSection";
import ClosingSection from "@/components/sections/shared/ClosingSection";

export const metadata = {
  title: "Insights - Auvant",
  description:
    "Partner-written analysis on capital structure, M&A, restructuring and AI in finance, with the numbers behind every call.",
};

export default function InsightsPage() {
  return (
    <>
      <Navbar />
      <main>
        <InsightsHeroSection />
        <ArticleGridSection />
        <ReadingPathsSection />
        <ClosingSection
          heading="One chart, one insight, every month."
          text="The Monthly Brief: one chart, what it means for your balance sheet and two pieces worth your time. Free, and five minutes to read."
          button={{ text: "Get The Brief", link: "#" }}
        />
      </main>
    </>
  );
}
