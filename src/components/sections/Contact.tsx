"use client";
import { useState, useEffect } from "react";
import { CO, PRODUCTS, PLACE } from "../../data/companyData";
import Wrap from "../ui/Wrap";
import Field from "../ui/Field";
const blank = {
  name: "",
  company: "",
  phone: "",
  product: "EPE Roll",
  thickness: "",
  color: "White",
  qty: "",
  notes: "",
};
import "../../styles/contact.css";

export default function Contact({
  request,
}: {
  request: { id: string } | null;
}) {
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState<{ rows: string[][]; url: string } | null>(
    null,
  );
  useEffect(() => {
    if (!request) return;
    const color = PRODUCTS.find((x) => x.id === request.id)!.colors[0];
    setForm((f) => ({ ...f, product: request.id, color, thickness: "" }));
    setSent(null);
  }, [request]);
  const fp = PRODUCTS.find((x) => x.id === form.product)!;
  const set =
    (key: keyof typeof blank) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
      const next = { ...form, [key]: e.target.value };
      if (key === "product") {
        next.color = PRODUCTS.find((x) => x.id === e.target.value)!.colors[0];
        next.thickness = "";
      }
      setForm(next);
      setSent(null);
    };
  const submit = () => {
    const er: Record<string, string> = {};
    if (!form.name.trim()) er.name = "Enter your name.";
    if (form.phone.replace(/\D/g, "").length < 10)
      er.phone = "Enter a number with at least 10 digits.";
    if (!fp.ok(Number(form.thickness)))
      er.thickness = "Enter a thickness in mm: " + fp.hint + ".";
    if (!form.qty.trim()) er.qty = "Enter an estimated quantity.";
    setErrors(er);
    if (Object.keys(er).length) return;
    const rows = [
      ["Contact name", form.name],
      ["Company", form.company || "Not given"],
      ["Phone/WhatsApp", form.phone],
      ["Product", form.product],
      ["Thickness", form.thickness + " mm"],
      ["Colour", form.color],
      ["Quantity", form.qty],
      ["Notes", form.notes || "None"],
    ];
    const text =
      "Bulk RFQ for " +
      CO.name +
      "\n\n" +
      rows.map((r) => r[0] + ": " + r[1]).join("\n");
    const url = CO.wa + "?text=" + encodeURIComponent(text);
    setSent({ rows, url });
    window.open(url, "_blank", "noopener");
  };
  const input = (
    key: keyof typeof blank,
    extra?: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <input className="field" value={form[key]} onChange={set(key)} {...extra} />
  );

  return (
    <>
      <section id="contact" className="sec deep">
        <Wrap>
          <div className="g2 split contact-grid">
            <div>
              <h2>Request a bulk quote</h2>
              <p>Share your requirement and send it to us on WhatsApp.</p>
              <p className="big-phone">
                <a href={CO.tel}>{CO.phone}</a>
              </p>
              <p>{CO.hours}</p>
              <div className="ct-card">
                <div className="ct-map" data-lenis-prevent>
                  <iframe
                    title="Hare Krishna Foamtech factory location"
                    src={
                      "https://www.google.com/maps?q=" +
                      encodeURIComponent(PLACE) +
                      "&z=17&output=embed"
                    }
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="ct-info">
                  <p>
                    <strong>Our factory</strong>Rajesh Industrial Estate No. 1,
                    Tadkeshwar Road, Surat 394170
                  </p>
                  <a
                    className="btn solid"
                    target="_blank"
                    rel="noreferrer"
                    href={
                      "https://www.google.com/maps/dir/?api=1&destination=" +
                      encodeURIComponent(PLACE)
                    }
                  >
                    Get directions
                  </a>
                </div>
              </div>
            </div>
            <div className="card form-card">
              <div className="g2 form-grid">
                <Field label="Contact name" error={errors.name}>
                  {input("name")}
                </Field>
                <Field label="Company name">{input("company")}</Field>
                <Field label="Phone / WhatsApp" error={errors.phone}>
                  {input("phone", { type: "tel" })}
                </Field>
                <Field label="Product type">
                  <select
                    className="field"
                    value={form.product}
                    onChange={set("product")}
                  >
                    {PRODUCTS.map((x) => (
                      <option key={x.id}>{x.id}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Thickness (mm)" error={errors.thickness}>
                  {input("thickness", {
                    type: "number",
                    min: 1,
                    placeholder: fp.hint,
                  })}
                </Field>
                <Field label="Colour preference">
                  <select
                    className="field"
                    value={form.color}
                    onChange={set("color")}
                  >
                    {fp.colors.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Estimated quantity" error={errors.qty}>
                  {input("qty", { placeholder: "e.g. 200 rolls" })}
                </Field>
                <Field label="Notes">
                  {input("notes", { placeholder: "Size, density, city" })}
                </Field>
              </div>
              <button type="button" className="btn solid send" onClick={submit}>
                Send inquiry on WhatsApp
              </button>
              {sent && (
                <div role="status" className="mt-24">
                  <h3>Your inquiry is ready to send</h3>
                  <p>It reaches us only after you press send in WhatsApp.</p>
                  <table>
                    <tbody>
                      {sent.rows.map(([k, v]) => (
                        <tr key={k}>
                          <th>{k}</th>
                          <td className="break">{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <a
                    className="btn go mt-16"
                    href={sent.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </Wrap>
      </section>
    </>
  );
}
