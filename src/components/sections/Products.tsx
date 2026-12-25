"use client";
import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "../../data/companyData";
import { go } from "../ui/scroll";
import "../../styles/products.css";

// in the same order as PRODUCTS: rolls, sheets, PU
const DETAILS = [
  {
    material: "Expanded polyethylene",
    title: ["Wrap it once,", "protect it all the way."],
    tags: ["White", "Black", "Green", "Pink (bulk)"],
    stats: [
      ["2–12 mm", "Standard thickness"],
      ["15–25 mm", "On custom order"],
      ["4", "Colour options"],
    ],
  },
  {
    material: "Expanded polyethylene",
    title: ["Heavy cushioning,", "cut to your size."],
    tags: ["Machinery", "Appliances", "Fragile goods"],
    stats: [
      ["120 mm", "Maximum thickness"],
      ["Custom", "Cut-to-size"],
      ["Bulk", "Supply quantities"],
    ],
  },
  {
    material: "Polyurethane",
    title: ["Comfort built", "to your density."],
    tags: ["Mattress", "Memory foam", "Furniture", "Acoustic inserts"],
    stats: [
      ["Custom", "Density"],
      ["Custom", "Firmness"],
      ["Bulk", "Supply quantities"],
    ],
  },
];

export default function Products({
  onQuote,
}: {
  onQuote: (id: string) => void;
}) {
  // header dropdown: jump to the chosen card
  useEffect(() => {
    const pick = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      requestAnimationFrame(() => go("product-" + i));
    };
    window.addEventListener("pick-product", pick);
    return () => window.removeEventListener("pick-product", pick);
  }, []);

  return (
    <section id="products" className="pr">
      <div className="pr-wrap">
        <div className="pr-head">
          <h2>Our products</h2>
          <p>EPE rolls, EPE sheets and PU foam, made in Surat and supplied in bulk. Tell us the thickness, colour and quantity you need.</p>
        </div>
        <dl className="pr-meta">
          {[["3", "Product families"], ["2–120 mm", "EPE thickness range"], ["Cut-to-size", "Custom dimensions"], ["Pan-Gujarat", "Dispatch"]].map(([value, label]) => (
            <div key={label}><dt>{value}</dt><dd>{label}</dd></div>
          ))}
        </dl>

        <div className="pr-stack">
          {PRODUCTS.map((p, i) => (
            <div key={p.id} className="pc-slot">
              {/* scroll target for the header dropdown */}
              <span id={"product-" + i} />
              <article className="pc" style={{ "--n": i } as React.CSSProperties}>
                <div className="pc-top">
                  <span><small>0{i + 1}</small>{p.tab}</span>
                  <span>{DETAILS[i].material}</span>
                </div>
                <div className="pc-body">
                  <div className={"pc-media pc-media-" + i}>
                    <div style={{ backgroundImage: `url(/product-${i + 1}.jpg)` }} />
                  </div>
                  <div>
                    <h3>{DETAILS[i].title[0]}<br />{DETAILS[i].title[1]}</h3>
                    <p>{p.text}</p>
                    <ul className="pc-tags">{DETAILS[i].tags.map((t) => <li key={t}>{t}</li>)}</ul>
                    <div className="pc-stats">
                      {DETAILS[i].stats.map(([value, label]) => (
                        <div key={label}><strong>{value}</strong><span>{label}</span></div>
                      ))}
                    </div>
                    <button className="btn solid" onClick={() => onQuote(p.id)}>Get a quote <ArrowRight size={17} /></button>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
