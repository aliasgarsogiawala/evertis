import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { ClientBar } from "@/components/client-bar";
import { Intro } from "@/components/intro";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Industries } from "@/components/industries";
import { Process } from "@/components/process";
import { Testimonials } from "@/components/testimonials";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ClientBar />
        <Intro />
        <Services />
        <Work />
        <Industries />
        <Process />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
