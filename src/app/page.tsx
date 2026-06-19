import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { HomeSection } from "@/components/sections/home-section";
import { AboutSection } from "@/components/sections/about-section";
import { WhyVyoraSection } from "@/components/sections/why-vyora-section";
import { EngageSection } from "@/components/sections/engage-section";
import { OfferingsSection } from "@/components/sections/offerings-section";
import { CareersSection } from "@/components/sections/careers-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HomeSection />
        <AboutSection />
        <WhyVyoraSection />
        <EngageSection />
        <OfferingsSection />
        <CareersSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
