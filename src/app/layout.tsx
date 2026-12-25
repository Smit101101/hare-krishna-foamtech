import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hare Krishna Foamtech | EPE & PU Foam Manufacturer in Surat",
  description:
    "EPE foam rolls, EPE sheets and PU foam in bulk and custom thicknesses, manufactured in Surat, Gujarat.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
