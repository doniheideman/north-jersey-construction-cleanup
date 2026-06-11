import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";
import Coverage from "@/components/Coverage";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <Services />
        <WhyUs />
        <Coverage />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
