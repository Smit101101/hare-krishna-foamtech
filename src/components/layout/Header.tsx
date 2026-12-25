"use client";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { CO, NAV, PRODUCTS } from "../../data/companyData";
import { go } from "../ui/scroll";
import "../../styles/header.css";

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const open = (id: string) => {
    setMenu(false);
    go(id);
  };
  const pick = (i: number) => {
    setMenu(false);
    window.dispatchEvent(new CustomEvent("pick-product", { detail: i }));
  };

  return (
    <header className={"hd" + (solid || menu ? " hd-solid" : "")}>
      <div className="hd-bar">
        <button className="hd-logo" onClick={() => open("home")}>
          <img className="logo-light" src="/logo-white.png" alt={CO.name} />
          <img className="logo-dark" src="/logo-color.png" alt={CO.name} />
        </button>

        <nav className="hd-nav">
          {NAV.map(([id, label]) => (
            <div key={id} className="hd-item">
              <button onClick={() => open(id)}>
                {label}
                {id === "products" && <ChevronDown size={15} />}
              </button>
              {id === "products" && (
                <div className="hd-drop">
                  {PRODUCTS.map((p, i) => (
                    <button key={p.id} onClick={() => pick(i)}>
                      {p.tab}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="hd-right">
          <a className="hd-link" href={CO.tel}>
            <Phone size={16} />
            Call
          </a>
          <a className="hd-link" href={CO.wa} target="_blank" rel="noreferrer">
            <MessageCircle size={16} />
            WhatsApp
          </a>
          <button className="hd-cta" onClick={() => open("contact")}>
            Request a Quote
            <ArrowUpRight size={17} />
          </button>
          <button
            className="hd-burger"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="hd-mobile">
          {NAV.map(([id, label]) => (
            <button key={id} onClick={() => open(id)}>
              {label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}
