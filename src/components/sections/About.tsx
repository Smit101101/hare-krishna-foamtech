"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { CO, EDGE, HSN } from "../../data/companyData";
import "../../styles/about.css";

export default function About() {
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState("");
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  // the step crossing the middle of the screen chooses the photo
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(Number((e.target as HTMLElement).dataset.i));
        }),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    steps.current.forEach((el) => el && watch.observe(el));
    return () => watch.disconnect();
  }, []);

  const copy = (code: string) => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(code);
      setTimeout(() => setCopied(""), 1500);
    });
  };

  return (
    <section id="about" className="ab">
      <div className="ab-wrap">
        <div className="ab-head">
          <h2>Made at our Tadkeshwar facility</h2>
          <p>
            {CO.name} manufactures EPE and PU foam at Rajesh Industrial Estate
            No. 1, Surat.
          </p>
        </div>

        <div className="ab-journey">
          <div className="ab-photo">
            {EDGE.map(([, title], i) => (
              <div
                key={title}
                className={active === i ? "on" : ""}
                style={{ backgroundImage: `url(/factory-${i + 1}.jpg)` }}
              />
            ))}
            <span>
              0{active + 1} / 0{EDGE.length}
            </span>
          </div>

          <ol className="ab-steps">
            {EDGE.map(([Icon, title, text], i) => (
              <li
                key={title}
                data-i={i}
                ref={(el) => {
                  steps.current[i] = el;
                }}
                className={active === i ? "on" : ""}
              >
                <div
                  className="ab-img"
                  style={{ backgroundImage: `url(/factory-${i + 1}.jpg)` }}
                />
                <b>0{i + 1}</b>
                <Icon size={30} strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="ab-comp">
          <div className="ab-comp-head">
            <h3>Compliance and HSN codes</h3>
            <span>CIN: {CO.cin}</span>
          </div>
          <div className="ab-codes">
            {HSN.map(([code, desc]) => (
              <button
                key={code}
                onClick={() => copy(code)}
                aria-label={"Copy HSN code " + code}
              >
                <strong>{code}</strong>
                <span>{desc}</span>
                <small aria-live="polite">
                  {copied === code ? (
                    <>
                      <Check size={14} /> Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} /> Copy code
                    </>
                  )}
                </small>
              </button>
            ))}
          </div>
          <p>Confirm the applicable HSN code on your quotation or invoice.</p>
        </div>
      </div>
    </section>
  );
}
