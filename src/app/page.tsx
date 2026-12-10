import { Hero } from "@/components/blocks/hero-14/components/hero";
import { Navbar } from "@/components/blocks/navbar-12/components/navbar";
import { FaqAside } from "@/components/landing/faq";
import { FooterCyan } from "@/components/landing/footer";
import { OutletsTwin } from "@/components/landing/outlets";
import { ServicesPanel } from "@/components/landing/services";

export default function Home() {
  return (
    <div className="bg-background flex min-h-svh flex-col">
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <ServicesPanel />
        <OutletsTwin />
        <FaqAside />
      </main>
      <FooterCyan />
    </div>
  );
}
