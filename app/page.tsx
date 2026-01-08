'use client'
import Header from "./components/0 - Header";
import Hero from "./components/1 - Hero";
import DidYouKnow from "./components/2 - DidYouKnow";
import Benefits from "./components/3 - Benefits";
import About from "./components/4 - About";
import Methodology from "./components/5 - Methodology";
import Testimonials from "./components/6 - Testimonials";
import FAQ from "./components/7 - FAQ";
import Footer from "./components/f - Footer";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Header />
      <Hero />
      <DidYouKnow />
      <Benefits />
      <About />
      <Methodology />
      <Testimonials />
      <FAQ />
      <Footer />
    </main>
  );
}
