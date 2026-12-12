import SchemaMarkup from "@/components/sections/SchemaMarkup";
import SEOContent from "@/components/sections/SEOContent";
import Testimonials from "@/components/sections/Testimonials";
import FeaturedGuides from "@/components/sections/FeaturedGuides";
import FAQ from "@/components/sections/FAQ";
import LastUpdated from "@/components/sections/LastUpdated";
import {
  HomeHero, TrustStrip, RoutesSection, HowItWorks, FleetSection, ServicesSection, FinalCta,
} from "@/components/home/HomeSections";
import { homeFaqs } from '@/data/homeFaqs';
import "@/styles/home.css";

export const metadata = {
  title: "Dammam to Bahrain Taxi | Saudi Arabia to Bahrain Private Transfer",
  description: "Private taxi from Dammam, Al Khobar or Dhahran to Bahrain via King Fahd Causeway. Door-to-door, fixed fares, 24/7. Book on WhatsApp.",
  keywords: ["saudi arabia to bahrain taxi", "dammam to bahrain taxi", "khobar to bahrain taxi", "bahrain to dammam taxi", "dammam taxi bahrain bridge", "dammam airport to bahrain taxi", "saudi bahrain causeway taxi"],
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <>
      <SchemaMarkup type="home" data={{
        faqs: homeFaqs,
        breadcrumbs: [{ name: 'Home', href: '/' }],
      }} />

      <HomeHero />
      <TrustStrip />
      <RoutesSection />
      <HowItWorks />
      <FleetSection />
      <ServicesSection />
      <SEOContent />
      <Testimonials />
      <FeaturedGuides />
      <FAQ />
      <FinalCta />

      <div className="container h-updated">
        <LastUpdated />
        <p>
          <strong>Border crossing tip:</strong> We track King Fahd Causeway traffic. If you book for a peak hour, our team will message you on WhatsApp to plan the best departure time.
        </p>
      </div>
    </>
  );
}
