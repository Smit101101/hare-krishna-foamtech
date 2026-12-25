"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { APPS } from "../../data/companyData";
import { go } from "../ui/scroll";
import "../../styles/industries.css";

export default function Industries() {
  const [active, setActive] = useState(0);

  return (
    <section id="applications" className="ind">
      <div className="ind-wrap">
        <div className="ind-head">
          <h2>Industries we serve</h2>
          <p>Foam for packing, comfort, insulation and finishing.</p>
        </div>

        <div className="ind-row">
          {APPS.map(([Icon, title, text], i) => (
            <div
              key={title}
              className={"ind-card" + (active === i ? " is-open" : "")}
              style={{ backgroundImage: `url(/industry-${i + 1}.jpg)` }}
              onMouseEnter={() => setActive(i)}
            >
              <button
                className="ind-hit"
                aria-label={title}
                aria-expanded={active === i}
                onClick={() => setActive(i)}
                onFocus={() => setActive(i)}
              />
              <span className="ind-side">{title}</span>
              <div className="ind-top">
                <Icon size={28} strokeWidth={1.5} />
                <h3>{title}</h3>
              </div>
              <div className="ind-bottom">
                <p>{text}</p>
                <button
                  className="ind-link"
                  tabIndex={active === i ? 0 : -1}
                  onClick={() => go("contact")}
                >
                  Get a quote <ArrowRight size={17} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
