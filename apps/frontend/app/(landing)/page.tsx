import type { Metadata } from "next";
import JsonLd from "@/common/components/json-ld";
import { buildPageMetadata, DEFAULT_DESCRIPTION, DEFAULT_TITLE } from "@/common/lib/seo";
import { faqJsonLd, softwareApplicationJsonLd } from "@/common/lib/structured-data";
import { faqs } from "@/features/landing/constants/faqs";
import SolutionSection from "@/features/landing/components/overview/SolutionSection";
import FaqSection from "@/features/landing/components/overview/FaqSection";
import HeroSection from "@/features/landing/components/overview/HeroSection";
import ProblemSection from "@/features/landing/components/overview/ProblemSection";
import ActionSection from "@/features/landing/components/overview/ActionSection";
import WhyChooseSection from "@/features/landing/components/overview/WhyChooseSection";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    path: "/",
  }),
  title: { absolute: DEFAULT_TITLE },
};

const Home = () => {
  return (
    <>
      <JsonLd data={[faqJsonLd(faqs), softwareApplicationJsonLd()]} />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <WhyChooseSection />
      <FaqSection />
      <ActionSection />
    </>
  );
};
export default Home;
