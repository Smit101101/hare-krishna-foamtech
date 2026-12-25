"use client";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { CO } from "../../data/companyData";
import { go } from "../ui/scroll";
import "../../styles/hero.css";

const SLIDES = [
  {
    lines: ["Foam protection,", "cut to your", "specification"],
    text: "EPE and PU foam in bulk and custom thicknesses, manufactured in Surat, Gujarat.",
    image: "/hero-1.png",
  },
  {
    lines: ["Cushioning", "up to 120 mm", "thick"],
    text: "Heavy-duty EPE foam sheets, cut to the size your packing line needs.",
    image: "/hero-2.png",
  },
  {
    lines: ["Comfort built", "to your", "density"],
    text: "PU foam for mattresses, furniture, acoustic and packaging inserts.",
    image: "/hero-3.png",
  },
];
const TRUST = [
  "High-Density EPE & PU",
  "Custom Cut-to-Size",
  "GST & HSN Compliant",
  "Pan-Gujarat Dispatch",
];

export default function Hero() {
  const [i, setI] = useState(0);
  const slide = SLIDES[i];
  const move = (step: number) =>
    setI((i + step + SLIDES.length) % SLIDES.length);
  // next slide every 5 seconds; clicking an arrow restarts the timer
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setI((i + 1) % SLIDES.length), 5000);
    return () => clearTimeout(timer);
  }, [i]);

  return (
    <section id="home" className={"hr hr-" + i}>
      <div
        key={i}
        className="hr-photo"
        style={{ backgroundImage: `url(${slide.image})` }}
      />
      <div className="hr-inner">
        <div className="hr-main">
          <h1>
            {slide.lines.map((l) => (
              <span key={l}>{l} </span>
            ))}
          </h1>
          <div>
            <p>{slide.text}</p>
            <div className="hr-actions">
              <button className="btn go" onClick={() => go("contact")}>
                Request a Quote <ArrowRight size={18} />
              </button>
              <button className="btn line" onClick={() => go("products")}>
                Explore Specifications
              </button>
              <a
                className="hr-wa"
                target="_blank"
                rel="noreferrer"
                href={
                  CO.wa +
                  "?text=" +
                  encodeURIComponent("Hello, I have a bulk foam inquiry.")
                }
              >
                WhatsApp Bulk Inquiry
              </a>
            </div>
          </div>
        </div>

        <div className="hr-panel">
          <ul className="hr-trust">
            {TRUST.map((t) => (
              <li key={t}>
                <CheckCircle2 size={20} />
                {t}
              </li>
            ))}
          </ul>
          <div className="hr-controls">
            <strong>
              0{i + 1}
              <small> / 0{SLIDES.length}</small>
            </strong>
            <div className="hr-dots">
              {SLIDES.map((s, n) => (
                <button
                  key={s.image}
                  aria-label={"Slide " + (n + 1)}
                  className={n === i ? "on" : ""}
                  onClick={() => setI(n)}
                />
              ))}
            </div>
            <button
              className="hr-arrow"
              aria-label="Previous slide"
              onClick={() => move(-1)}
            >
              <ArrowLeft size={20} />
            </button>
            <button
              className="hr-arrow"
              aria-label="Next slide"
              onClick={() => move(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
