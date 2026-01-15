import "./globals.css";

export const metadata = {
  title: "EcoShot - Natural Plant Bio-Stimulant",
  description:
    "EcoShot is a 100% natural, chemical-free plant bio-stimulant that improves nutrient absorption, enhances microbial soil activity, and supports plant growth, immunity, and recovery.",
  keywords:
    "EcoShot, bio-stimulant, natural plant care, organic gardening, microbial activation, plant growth",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
