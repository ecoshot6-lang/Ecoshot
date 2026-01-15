"use client";

import { useEffect, useRef, useState } from "react";

// Animated Leaf Component
const AnimatedLeaf = ({ className, delay = "0s" }) => (
  <svg
    className={`${className} animate-leaf-sway`}
    style={{ animationDelay: delay }}
    viewBox="0 0 100 100"
    fill="currentColor"
  >
    <path d="M50 5C25 5 5 35 5 60c0 20 15 35 35 35 5 0 10-5 10-10V60c0-5 5-10 10-10h25c5 0 10-5 10-10C95 20 75 5 50 5z" />
  </svg>
);

// Social Icon Component
const SocialIcon = ({ href, icon, label }) => (
  <a
    href={href}
    aria-label={label}
    className="group w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center hover:bg-gradient-to-br hover:from-green-400 hover:to-emerald-500 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-green-500/25"
  >
    {icon}
  </a>
);

// Footer Link Component
const FooterLink = ({ href, children }) => (
  <a
    href={href}
    className="group flex items-center gap-2 text-green-100/80 hover:text-white transition-colors duration-300"
  >
    <span className="w-0 h-0.5 bg-gradient-to-r from-green-400 to-emerald-400 group-hover:w-4 transition-all duration-300" />
    {children}
  </a>
);

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [isVisible, setIsVisible] = useState(false);
  const footerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const quickLinks = [
    { href: "#overview", label: "Overview" },
    { href: "#achievements", label: "Why EcoShot" },
    { href: "#variants", label: "Products" },
    { href: "#about", label: "About Us" },
    { href: "#contact", label: "Contact" },
  ];

  const products = [
    { href: "#variants", label: "EcoShot Base Ver 2.1" },
    { href: "#variants", label: "GreenBoost (B1)" },
    { href: "#variants", label: "RootX Shot (B2)" },
    { href: "#variants", label: "BloomBlast (B3)" },
  ];

  return (
    <footer ref={footerRef} className="relative overflow-hidden">
      {/* Wave Separator */}
      <div className="absolute top-0 left-0 right-0 transform -translate-y-full">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0L48 8.875C96 17.75 192 35.5 288 44.375C384 53.25 480 53.25 576 44.375C672 35.5 768 17.75 864 17.75C960 17.75 1056 35.5 1152 44.375C1248 53.25 1344 53.25 1392 53.25L1440 53.25V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V0Z"
            className="fill-green-900"
          />
        </svg>
      </div>

      {/* Main Footer */}
      <div className="bg-gradient-to-b from-green-900 via-green-950 to-gray-950 relative">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Gradient Orbs */}
          <div className="absolute top-20 left-10 w-72 h-72 bg-green-600/10 rounded-full blur-3xl animate-pulse-glow" />
          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl animate-pulse-glow"
            style={{ animationDelay: "2s" }}
          />

          {/* Animated Leaves */}
          <AnimatedLeaf
            className="absolute top-16 right-20 w-12 h-12 text-green-700/20"
            delay="0s"
          />
          <AnimatedLeaf
            className="absolute top-32 left-32 w-8 h-8 text-emerald-700/15"
            delay="0.5s"
          />
          <AnimatedLeaf
            className="absolute bottom-40 right-1/4 w-10 h-10 text-green-600/20"
            delay="1s"
          />

          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          {/* Top Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Column */}
            <div
              className={`lg:col-span-1 transform transition-all duration-700 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              {/* Logo */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30">
                  <svg viewBox="0 0 40 40" className="w-7 h-7 text-white">
                    <path
                      d="M20 5 L20 35 M20 15 Q30 10 32 18 Q28 25 20 18 M20 15 Q10 10 8 18 Q12 25 20 18 M20 25 Q28 22 30 28 Q26 33 20 28 M20 25 Q12 22 10 28 Q14 33 20 28"
                      stroke="currentColor"
                      strokeWidth="2"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">EcoShot</h3>
                  <p className="text-green-400 text-xs font-medium">
                    Natural Bio-Stimulant
                  </p>
                </div>
              </div>

              <p className="text-green-100/70 text-sm leading-relaxed mb-6">
                100% natural, chemical-free plant bio-stimulant. Supporting
                plant growth, immunity, and recovery — naturally.
              </p>

              {/* Social Icons */}
              <div className="flex gap-3">
                <SocialIcon
                  href="#"
                  label="Facebook"
                  icon={
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z" />
                    </svg>
                  }
                />
                <SocialIcon
                  href="#"
                  label="Instagram"
                  icon={
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.65.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07c-4.35.2-6.78,2.62-7,7C0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.36,2.62,6.78,7,7C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.35-.2,6.78-2.62,7-7C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-7-7C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z" />
                    </svg>
                  }
                />
                <SocialIcon
                  href="#"
                  label="Twitter"
                  icon={
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  }
                />
                <SocialIcon
                  href="#"
                  label="WhatsApp"
                  icon={
                    <svg
                      className="w-5 h-5 text-white"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  }
                />
              </div>
            </div>

            {/* Quick Links */}
            <div
              className={`transform transition-all duration-700 delay-100 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" />
                Quick Links
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <FooterLink href={link.href}>{link.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div
              className={`transform transition-all duration-700 delay-200 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" />
                Products
              </h4>
              <ul className="space-y-3">
                {products.map((product, index) => (
                  <li key={index}>
                    <FooterLink href={product.href}>{product.label}</FooterLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter / CTA */}
            <div
              className={`transform transition-all duration-700 delay-300 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
            >
              <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                <span className="w-8 h-0.5 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full" />
                Get Started
              </h4>
              <p className="text-green-100/70 text-sm mb-6">
                Ready to transform your plant care routine naturally?
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:scale-105"
              >
                Order Now
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>

              {/* Trust Badge */}
              <div className="mt-6 flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-green-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-white text-sm font-medium">100% Natural</p>
                  <p className="text-green-100/60 text-xs">
                    Chemical-Free Formula
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="relative py-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full h-px bg-gradient-to-r from-transparent via-green-700/50 to-transparent" />
            </div>
            <div className="relative flex justify-center">
              <div className="bg-green-900 px-4">
                <svg viewBox="0 0 40 40" className="w-8 h-8 text-green-600">
                  <path
                    d="M20 5 L20 35 M20 15 Q30 10 32 18 Q28 25 20 18 M20 15 Q10 10 8 18 Q12 25 20 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div
            className={`flex flex-col md:flex-row justify-between items-center gap-4 transform transition-all duration-700 delay-400 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <p className="text-green-100/60 text-sm">
              © {currentYear} <span className="text-green-400">EcoShot</span>.
              All rights reserved.
            </p>

            <div className="flex items-center gap-6 text-sm">
              <a
                href="#"
                className="text-green-100/60 hover:text-white transition-colors duration-300"
              >
                Privacy Policy
              </a>
              <span className="w-1 h-1 bg-green-700 rounded-full" />
              <a
                href="#"
                className="text-green-100/60 hover:text-white transition-colors duration-300"
              >
                Terms of Service
              </a>
              <span className="w-1 h-1 bg-green-700 rounded-full" />
              <a
                href="#"
                className="text-green-100/60 hover:text-white transition-colors duration-300"
              >
                Disclaimer
              </a>
            </div>
          </div>

          {/* Made with Love */}
          <div
            className={`mt-8 text-center transform transition-all duration-700 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <p className="text-green-100/40 text-xs flex items-center justify-center gap-1">
              Made with
              <svg
                className="w-4 h-4 text-red-400 animate-pulse"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              for healthier plants
            </p>
          </div>
        </div>

        {/* Bottom Gradient Line */}
        <div className="h-1 bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500" />
      </div>
    </footer>
  );
}
