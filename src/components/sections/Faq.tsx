"use client";
import { useState } from "react";
import { MessageCircle, Phone, Plus } from "lucide-react";
import { CO } from "../../data/companyData";
import "../../styles/faq.css";

const FAQS = [
  [
    "What thicknesses can I order?",
    "EPE rolls come in 2 mm to 12 mm, with 15 mm to 25 mm on custom order. EPE sheets go up to 120 mm.",
  ],
  [
    "Which colours are available?",
    "EPE rolls come in white, black and green. Pink is available for bulk orders.",
  ],
  [
    "Can PU foam be made to my density and firmness?",
    "Yes. PU foam is made to custom densities and firmness for mattresses, furniture, acoustic and packaging use.",
  ],
  [
    "How do I request a bulk quote?",
    "Fill in the quote form below with your product, thickness and quantity, then send it to us on WhatsApp.",
  ],
  [
    "Do you dispatch across Gujarat?",
    "Yes, we offer Pan-Gujarat dispatch for bulk orders.",
  ],
  ["Where is the foam manufactured?", CO.address],
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="fq">
      <div className="fq-wrap">
        <div className="fq-side">
          <h2>Common questions</h2>
          <p>Quick answers about our EPE and PU foam.</p>
          <div className="fq-help">
            <h3>Still have a question?</h3>
            <p>{CO.hours}</p>
            <a className="btn go" href={CO.wa} target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              WhatsApp us
            </a>
            <a className="btn line" href={CO.tel}>
              <Phone size={18} />
              {CO.phone}
            </a>
          </div>
        </div>

        <div className="fq-list">
          {FAQS.map(([question, answer], i) => (
            <div
              key={question}
              className={"fq-item" + (open === i ? " on" : "")}
            >
              <button
                aria-expanded={open === i}
                aria-controls={"faq-" + i}
                onClick={() => setOpen(open === i ? -1 : i)}
              >
                {question}
                <span>
                  <Plus size={18} />
                </span>
              </button>
              <div id={"faq-" + i} className="fq-answer">
                <div>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
