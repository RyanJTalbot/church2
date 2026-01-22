import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { WelcomeSection } from "@/components/home/WelcomeSection";
import { FeaturedSermon } from "@/components/home/FeaturedSermon";
import { UpcomingEvents } from "@/components/home/UpcomingEvents";
import { DonationCTA } from "@/components/home/DonationCTA";
import { QuickLinks } from "@/components/home/QuickLinks";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <WelcomeSection />
      <FeaturedSermon />
      <UpcomingEvents />
      <QuickLinks />
      <DonationCTA />
    </Layout>
  );
};

export default Index;
