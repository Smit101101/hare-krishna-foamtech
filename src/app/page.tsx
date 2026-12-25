"use client";
import { useEffect, useState } from "react";
import { go, startSmoothScroll } from "@/components/ui/scroll";
import "lenis/dist/lenis.css";
import "@/styles/responsive.css";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Industries from "@/components/sections/Industries";
import Products from "@/components/sections/Products";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";

export default function Home() {
  useEffect(() => startSmoothScroll(), []);

  const [request, setRequest] = useState<{ id: string } | null>(null);
  const quote = (id: string) => {
    setRequest({ id });
    go("contact");
  };

  return (
    <div className="hk">
      <Header />
      <main>
        <Hero />
        <Products onQuote={quote} />
        <Industries />
        <About />
        <Faq />
        <Contact request={request} />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
