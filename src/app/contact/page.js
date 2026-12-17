import Navbar from "@/components/layout/Navbar";
import ContactHeroSection from "@/components/sections/contact/ContactHeroSection";
import StoriesSection from "@/components/sections/home/StoriesSection";
import FaqsSection from "@/components/sections/shared/FaqsSection";
import { getContactPage } from "@/sanity/queries";

export async function generateMetadata() {
  const contactPage = await getContactPage();

  return {
    title: contactPage?.seo?.title || "Contact - Auvant",
    description:
      contactPage?.seo?.description ||
      "Get in touch with Auvant.",
  };
}

export default async function ContactPage() {
  const contactPage = (await getContactPage()) || {};
  return (
    <>
      <Navbar />
      <main>
        <ContactHeroSection
          eyebrow={contactPage?.eyebrow || undefined}
          heading={contactPage?.title || undefined}
          text={contactPage?.subtitle || undefined}
          email={contactPage?.email || undefined}
        />
        <StoriesSection />
        <FaqsSection />
      </main>
    </>
  );
}
