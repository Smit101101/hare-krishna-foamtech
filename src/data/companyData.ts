import {
  BedDouble,
  Package,
  Car,
  Cpu,
  HardHat,
  Shirt,
  Factory,
  Scissors,
  Gauge,
  Truck,
} from "lucide-react";

export const CO = {
  name: "Hare Krishna Foamtech Pvt. Ltd.",
  cin: "U17299GJ2021PTC121173",
  address:
    "Plot No. 12, 13 & 14, Block No. 1145/A, Rajesh Industrial Estate No. 1, Near Vatsalya Paper Mill, Tadkeshwar Road, Surat – 394170, Gujarat, India",
  phone: "+91 87582 23000",
  tel: "tel:+918758223000",
  wa: "https://wa.me/918758223000",
  email: "harekrishnafoamtechpvtltd@gmail.com",
  hours: "Mon – Fri: 9:00 AM – 7:00 PM",
};
export const PLACE =
  "Hare Krishna Foamtech Pvt. Ltd., 927P+X7C, Gujarat 394110";
export const MAP =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(PLACE);

export const PRODUCTS = [
  {
    id: "EPE Roll",
    tab: "EPE foam rolls",
    text: "Flexible closed-cell rolls for wrapping, lining and surface protection.",
    specs: [
      ["Standard thickness", "2 mm to 12 mm"],
      ["Custom order", "15 mm to 25 mm"],
      ["Colours", "White, Black, Green"],
      ["Bulk orders", "Pink also available"],
    ],
    colors: ["White", "Black", "Green", "Pink (bulk only)"],
    hint: "2–12, or 15–25 custom",
    ok: (t: number) => (t >= 2 && t <= 12) || (t >= 15 && t <= 25),
  },
  {
    id: "EPE Sheet",
    tab: "EPE foam sheets",
    text: "Heavy-duty cushioning sheets for machinery, appliances and fragile goods.",
    specs: [
      ["Thickness", "Up to 120 mm"],
      ["Cutting", "Custom cut-to-size"],
      ["Use", "Heavy-duty cushioning"],
      ["Supply", "Bulk quantities"],
    ],
    colors: ["White", "Black", "Green", "As discussed"],
    hint: "up to 120",
    ok: (t: number) => t > 0 && t <= 120,
  },
  {
    id: "PU Foam",
    tab: "PU foam",
    text: "Polyurethane foam made to the density and firmness your product needs.",
    specs: [
      ["Density", "Custom"],
      ["Firmness", "Custom"],
      ["Comfort", "Mattress and memory foam layers, furniture"],
      ["Technical", "Acoustic and packaging inserts"],
    ],
    colors: ["As discussed"],
    hint: "as required",
    ok: (t: number) => t > 0,
  },
];
export const HSN = [
  ["3921", "Other plates, sheets, film, foil and strip of plastics"],
  ["39211900", "Cellular sheets and film of other plastics"],
  ["39211310", "Flexible cellular polyurethane"],
  ["3926", "Other articles of plastics"],
];
export const APPS = [
  [BedDouble, "Mattress & Bedding", "Comfort layers, toppers and pillow foam."],
  [
    Package,
    "Protective Packaging",
    "Wraps, pouches and fitted inserts against transit damage.",
  ],
  [Car, "Automotive Components", "Cushioning, lining and vibration damping."],
  [
    Cpu,
    "Electronics & Appliances",
    "Scratch and shock protection for finished goods.",
  ],
  [
    HardHat,
    "Construction & HVAC Insulation",
    "Thermal layers, underlay and duct lining.",
  ],
  [Shirt, "Textiles & Luggage", "Padding for bags, cases and fabric products."],
] as const;
export const EDGE = [
  [
    Factory,
    "Made at Tadkeshwar, Surat",
    "Our own facility at Rajesh Industrial Estate No. 1.",
  ],
  [
    Scissors,
    "Low-wastage precision cutting",
    "Cut to your size, so less material ends up as offcuts.",
  ],
  [
    Gauge,
    "Consistent density checks",
    "Quality checks to keep batches uniform.",
  ],
  [Truck, "Fast bulk dispatch", "Planned loading for Pan-Gujarat delivery."],
] as const;
export const NAV = [
  ["home", "Home"],
  ["products", "Products"],
  ["applications", "Applications"],
  ["about", "About & Compliance"],
  ["contact", "Contact"],
];
