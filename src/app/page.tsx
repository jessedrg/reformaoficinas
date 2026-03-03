import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import PainPoints from "@/components/PainPoints";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import LeadForm from "@/components/LeadForm";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PhoneButton from "@/components/PhoneButton";

export default function Home() {
  return (
    <div className="noise-overlay">
      <Header />
      <WhatsAppButton />
      <PhoneButton />
      <main>
        <Hero />
        <SocialProof />
        <PainPoints />
        <Process />
        <Services />
        <Projects />
        <LeadForm />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
