"use client";
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { CO } from "../../data/companyData";
import { go } from "../ui/scroll";
import "../../styles/floating.css";

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fab">
      <button
        className={"fab-btn fab-top" + (showTop ? " on" : "")}
        aria-label="Back to top"
        onClick={() => go("home")}
      >
        <ArrowUp size={22} />
      </button>
      <a
        className="fab-btn fab-wa"
        aria-label="Chat on WhatsApp"
        target="_blank"
        rel="noreferrer"
        href={
          CO.wa +
          "?text=" +
          encodeURIComponent("Hello, I have a bulk foam inquiry.")
        }
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
