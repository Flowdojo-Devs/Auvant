"use client";

import { SanityDocument } from "next-sanity";
import { useOptimistic } from "next-sanity/hooks";
import { Section, Sections } from "./types";
import { dataAttr } from "@/sanity/client/utils";
import { ElementType } from "react";
import Hero from "./hero";
import CTA from "./cta";
import featuresSection from "./featuresSection";
import AboutHeroSection from "./about/AboutHeroSection";
import BoardroomSection from "./about/BoardroomSection";
import ClientsSection from "./about/ClientsSection";
import PartnersSection from "./about/PartnersSection";
import ModulesSection from "./platform/ModulesSection";
import AskAuvantSection from "./platform/AskAuvantSection";
import OnboardingSection from "./platform/OnboardingSection";
import SecuritySection from "./platform/SecuritySection";
import InsightsHeroSection from "./insights/InsightsHeroSection";
import ArticleGridSection from "./insights/ArticleGridSection";
import ReadingPathsSection from "./insights/ReadingPathsSection";
import IndustriesHeroSection from "./industries/IndustriesHeroSection";
import SectorsSection from "./industries/SectorsSection";
import ResultsSection from "./industries/ResultsSection";
import PlatformHeroSection from "./platform/PlatformHeroSection";
import StorySection from "./about/StorySection";
import StatsSection from "./shared/StatsSection";
import FeatureCardsSection from "./shared/FeatureCardsSection";
import HeroSection from "./home/HeroSection";
import LogoMarquee from "./shared/LogoMarquee";
import WorkspaceSection from "./home/WorkspaceSection";
import TimelineSection from "./home/TimelineSection";
import ProcessSection from "./home/ProcessSection";
import DataSection from "./home/DataSection";
import IntegrationsSection from "./home/IntegrationsSection";
import StoriesSection from "./home/StoriesSection";
import PricingSection from "./home/PricingSection";
import FaqsSection from "./shared/FaqsSection";
import ClosingSection from "./shared/ClosingSection";

type PageSectionstype = Section["_type"];

type PageSectionsProps = {
  documentId: string;
  documentType: string;
  sections?: Sections;
};

type PageData = SanityDocument<{
  pageSections?: Sections;
}>;

const SECTION_COMPONENTS: Record<PageSectionstype, ElementType> = {
  hero: Hero,
  cta: CTA,
  featuresSection: featuresSection,
} as const;

// Home page sections. Each takes its fields as props and falls back to the design
// content, so its Sanity schema (Phase 3) only needs matching field names.
const HOME_COMPONENTS: Record<string, ElementType> = {
  homeHero: HeroSection,
  logoMarquee: LogoMarquee,
  workspace: WorkspaceSection,
  timeline: TimelineSection,
  process: ProcessSection,
  dataSplit: DataSection,
  integrations: IntegrationsSection,
  clientStories: StoriesSection,
  pricing: PricingSection,
  faqs: FaqsSection,
  closingCta: ClosingSection,
  // About page
  aboutHero: AboutHeroSection,
  story: StorySection,
  statsBand: StatsSection,
  principles: FeatureCardsSection,
  boardroom: BoardroomSection,
  partners: PartnersSection,
  clientLogos: ClientsSection,
  platformHero: PlatformHeroSection,
  modules: ModulesSection,
  askAuvant: AskAuvantSection,
  onboarding: OnboardingSection,
  security: SecuritySection,
  insightsHero: InsightsHeroSection,
  articleGrid: ArticleGridSection,
  readingPaths: ReadingPathsSection,
  industriesHero: IndustriesHeroSection,
  sectors: SectorsSection,
  results: ResultsSection,
};

export default function PageSections({
  documentId,
  documentType,
  sections: initialSections = [],
}: PageSectionsProps) {
  const sections = useOptimistic<Sections, PageData>(
    initialSections ?? [],
    (currentSections, action) => {
      if (action.id !== documentId || !action?.document?.pageSections) {
        return currentSections;
      }

      return action.document.pageSections.map(
        (section) =>
          currentSections?.find(
            (currentSection) => currentSection._key === section?._key,
          ) || section,
      );
    },
  );

  if (!sections?.length) {
    return null;
  }

  return (
    <div
      data-sanity={dataAttr({
        id: documentId,
        type: documentType,
        path: "pageSections",
      })}
    >
      {sections?.map((section) => {
        const { _key, _type, ...sectionProps } = section;
        const SectionComponent = SECTION_COMPONENTS[_type];

        const HomeComponent = HOME_COMPONENTS[_type as string];

        if (!SectionComponent && !HomeComponent) {
          return (
            <div
              key={_key}
              className="flex items-center justify-center p-8 my-8 text-center text-muted-foreground bg-muted rounded-lg"
            >
              Component not found for block type: <code>{_type}</code>
            </div>
          );
        }

        return (
          <div
            key={_key}
            data-sanity={dataAttr({
              id: documentId,
              type: documentType,
              path: `pageSections[_key=="${_key}"]`,
            })}
          >
            {HomeComponent ? (
              // Sanity returns null for empty fields; drop them so the defaults apply
              <HomeComponent {...Object.fromEntries(Object.entries(sectionProps).filter(([, value]) => value != null))} />
            ) : (
              <SectionComponent section={sectionProps} />
            )}
          </div>
        );
      })}
    </div>
  );
}
