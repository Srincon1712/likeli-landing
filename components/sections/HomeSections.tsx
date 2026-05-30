import ChannelConversion from "./ChannelConversion";
import ComparisonSection from "./ComparisonSection";
import ContentIntelligence from "./ContentIntelligence";
import FAQSection from "./FAQSection";
import FinalCTA from "./FinalCTA";
import HowItWorks from "./HowItWorks";
import ImplementationSection from "./ImplementationSection";
import MetricsSection from "./MetricsSection";
import PricingSection from "./PricingSection";
import ProblemSection from "./ProblemSection";
import ProductPreview from "./ProductPreview";
import ReviewSignals from "./ReviewSignals";
import SolutionSection from "./SolutionSection";
import TrustBar from "./TrustBar";
import UseCases from "./UseCases";

export default function HomeSections() {
  return (
    <>
      <TrustBar />
      <ProblemSection />
      <SolutionSection />
      <HowItWorks />
      <ProductPreview />
      <UseCases />
      <ReviewSignals />
      <ContentIntelligence />
      <ChannelConversion />
      <MetricsSection />
      <ComparisonSection />
      <PricingSection />
      <ImplementationSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
