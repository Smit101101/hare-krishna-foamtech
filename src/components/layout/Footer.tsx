"use client";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { CO, MAP, NAV, PRODUCTS } from "../../data/companyData";
import { go } from "../ui/scroll";
import "../../styles/footer.css";

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-wrap">
        <div className="ft-grid">
          <div>
            <img src="/logo-white.png" alt={CO.name} width={250} />
            <p>
              EPE and PU foam in bulk and custom thicknesses, manufactured in
              Surat, Gujarat.
            </p>
          </div>

          <div>
            <h3>Quick links</h3>
            {NAV.map(([id, label]) => (
              <button key={id} onClick={() => go(id)}>
                {label}
              </button>
            ))}
          </div>

          <div>
            <h3>Products</h3>
            {PRODUCTS.map((p, i) => (
              <button
                key={p.id}
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("pick-product", { detail: i }),
                  )
                }
              >
                {p.tab}
              </button>
            ))}
          </div>

          <div className="ft-contact">
            <h3>Contact us</h3>
            <a href={MAP} target="_blank" rel="noreferrer">
              <MapPin size={18} />
              <span>{CO.address}</span>
            </a>
            <a href={CO.tel}>
              <Phone size={18} />
              <span>{CO.phone}</span>
            </a>
            <a href={"mailto:" + CO.email}>
              <Mail size={18} />
              <span>{CO.email}</span>
            </a>
            <div>
              <Clock size={18} />
              <span>{CO.hours}</span>
            </div>
          </div>
        </div>

        <div className="ft-bottom">
          <span>
            © {new Date().getFullYear()} {CO.name}
          </span>
          <span>CIN: {CO.cin}</span>
        </div>
      </div>
    </footer>
  );
}
