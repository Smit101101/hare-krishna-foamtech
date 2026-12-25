"use client";
import { CheckCircle2 } from "lucide-react";
import Wrap from "../ui/Wrap";
import "../../styles/trust-bar.css";

export default function TrustBar() {
  return (
    <>
      <div className="blue">
        <Wrap className="row between">
          {[
            "High-Density EPE & PU",
            "Custom Cut-to-Size",
            "GST & HSN Compliant",
            "Pan-Gujarat Dispatch",
          ].map((t) => (
            <span key={t} className="row trust-item">
              <CheckCircle2 size={18} color="#5fc3c9" />
              {t}
            </span>
          ))}
        </Wrap>
      </div>
    </>
  );
}
