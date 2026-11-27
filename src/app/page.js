import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutIntro from "@/components/AboutIntro";
import NetworkStats from "@/components/NetworkStats";
import TrustedLogos from "@/components/TrustedLogos";
import InsightsPage from "@/components/Insights";

export default function Home() {
  return (
    <main>
      <Hero>
        <Navbar />
      </Hero>
      <AboutIntro />
      <NetworkStats />
      <TrustedLogos />
      <InsightsPage />
    </main>
  );
}
