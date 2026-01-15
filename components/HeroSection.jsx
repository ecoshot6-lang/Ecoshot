"use client";

import { useEffect, useState } from "react";

// SVG Vector Components
const LeafIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 5C25 5 5 35 5 60c0 20 15 35 35 35 5 0 10-5 10-10V60c0-5 5-10 10-10h25c5 0 10-5 10-10C95 20 75 5 50 5z" />
  </svg>
);

const DropletIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 5L20 50c0 25 13 45 30 45s30-20 30-45L50 5z" />
  </svg>
);

const PlantIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 100 120" fill="currentColor">
    <path
      d="M50 120V60M50 60C50 40 30 20 10 20c0 20 20 40 40 40M50 60C50 40 70 20 90 20c0 20-20 40-40 40M50 80C50 60 30 40 10 40c0 20 20 40 40 40M50 80C50 60 70 40 90 40c0 20-20 40-40 40"
      stroke="currentColor"
      strokeWidth="4"
      fill="none"
    />
  </svg>
);

const FloatingParticle = ({ delay, size, left, top }) => (
  <div
    className="absolute rounded-full bg-gradient-to-br from-green-400/30 to-emerald-300/20 animate-float"
    style={{
      width: size,
      height: size,
      left: left,
      top: top,
      animationDelay: delay,
    }}
  />
);

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  const whatsappMessage = encodeURIComponent(
    `Hi EcoShot! 🌱\n\nI'm interested in your plant bio-stimulant products. Please share details.`
  );
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section
      id="hero"
      className="relative pt-20 pb-16 md:pt-28 md:pb-24 overflow-hidden min-h-screen flex items-center"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 animate-gradient" />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Particles */}
      <FloatingParticle delay="0s" size="80px" left="10%" top="20%" />
      <FloatingParticle delay="1s" size="60px" left="80%" top="15%" />
      <FloatingParticle delay="2s" size="100px" left="70%" top="60%" />
      <FloatingParticle delay="1.5s" size="50px" left="15%" top="70%" />
      <FloatingParticle delay="0.5s" size="70px" left="85%" top="80%" />

      {/* Decorative Leaves */}
      <LeafIcon className="absolute top-24 left-10 w-16 h-16 text-green-300/40 animate-leaf-sway" />
      <LeafIcon className="absolute top-40 right-20 w-24 h-24 text-emerald-300/30 animate-float-slow" />
      <LeafIcon
        className="absolute bottom-32 left-1/4 w-20 h-20 text-teal-300/30 animate-float"
        style={{ animationDelay: "1s" }}
      />

      {/* Droplets */}
      <DropletIcon
        className="absolute top-1/3 right-10 w-12 h-12 text-blue-300/40 animate-float"
        style={{ animationDelay: "0.5s" }}
      />
      <DropletIcon className="absolute bottom-1/4 right-1/4 w-8 h-8 text-cyan-300/40 animate-float-slow" />

      {/* Main Content */}
      <div className="section-container relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          {/* Animated Badge */}
          <div
            className={`transform transition-all duration-1000 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <span className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-green-800 text-sm font-semibold px-6 py-2 rounded-full mb-8 shadow-lg border border-green-100">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              100% Natural & Chemical-Free
            </span>
          </div>

          {/* Hero Illustration */}
          <div
            className={`relative mb-8 transform transition-all duration-1000 delay-200 ${
              isVisible ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          >
            <div className="relative inline-block">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full blur-3xl opacity-20 animate-pulse-glow" />

              {/* Main Plant Illustration */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  {/* Pot */}
                  <ellipse cx="100" cy="180" rx="50" ry="15" fill="#8B5A2B" />
                  <path
                    d="M55 120 L65 180 L135 180 L145 120 Z"
                    fill="#A0522D"
                  />
                  <ellipse cx="100" cy="120" rx="45" ry="12" fill="#8B5A2B" />

                  {/* Soil */}
                  <ellipse cx="100" cy="120" rx="40" ry="10" fill="#3D2914" />

                  {/* Main Stem */}
                  <path
                    d="M100 120 Q100 80 100 50"
                    stroke="#228B22"
                    strokeWidth="6"
                    fill="none"
                    className="animate-grow"
                  />

                  {/* Leaves */}
                  <g
                    className="animate-leaf-sway"
                    style={{ transformOrigin: "100px 70px" }}
                  >
                    <path
                      d="M100 70 Q130 50 140 70 Q130 90 100 70"
                      fill="#32CD32"
                    />
                    <path
                      d="M100 70 Q120 55 130 70"
                      stroke="#228B22"
                      strokeWidth="2"
                      fill="none"
                    />
                  </g>
                  <g
                    className="animate-leaf-sway"
                    style={{
                      transformOrigin: "100px 85px",
                      animationDelay: "0.5s",
                    }}
                  >
                    <path
                      d="M100 85 Q70 65 60 85 Q70 105 100 85"
                      fill="#3CB371"
                    />
                    <path
                      d="M100 85 Q80 70 70 85"
                      stroke="#228B22"
                      strokeWidth="2"
                      fill="none"
                    />
                  </g>
                  <g
                    className="animate-leaf-sway"
                    style={{
                      transformOrigin: "100px 55px",
                      animationDelay: "1s",
                    }}
                  >
                    <path
                      d="M100 55 Q115 30 130 50 Q115 65 100 55"
                      fill="#2E8B57"
                    />
                  </g>

                  {/* Sparkles */}
                  <circle
                    cx="145"
                    cy="45"
                    r="3"
                    fill="#FFD700"
                    className="animate-sparkle"
                  />
                  <circle
                    cx="55"
                    cy="60"
                    r="2"
                    fill="#FFD700"
                    className="animate-sparkle"
                    style={{ animationDelay: "0.5s" }}
                  />
                  <circle
                    cx="130"
                    cy="90"
                    r="2"
                    fill="#FFD700"
                    className="animate-sparkle"
                    style={{ animationDelay: "1s" }}
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Main Headline */}
          <h1
            className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight transform transition-all duration-1000 delay-300 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            <span className="text-gray-900">Eco</span>
            <span className="gradient-text">Shot</span>
          </h1>

          <p
            className={`text-xl md:text-2xl text-gray-600 font-medium mb-4 transform transition-all duration-1000 delay-400 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            Natural Plant Bio-Stimulant
          </p>

          {/* Core Promise */}
          <p
            className={`text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto transform transition-all duration-1000 delay-500 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            Improve nutrient absorption, enhance microbial soil activity, and
            support plant growth, immunity, and recovery —{" "}
            <span className="font-semibold text-green-600">naturally</span>.
          </p>

          {/* CTA Buttons - 3 Buttons */}
          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center flex-wrap transform transition-all duration-1000 delay-600 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {/* Button 1: View Products */}
            <a
              href="#variants"
              className="btn-primary inline-flex items-center justify-center gap-2"
            >
              <span>View Products</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>

            {/* Button 2: Order on WhatsApp */}
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              <span>Order on WhatsApp</span>
            </a>

            {/* Button 3: Place Order - Scrolls to Contact Form */}
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
              <span>Place Order</span>
            </a>
          </div>

          {/* Trust Indicators */}
          <div
            className={`mt-12 flex flex-wrap justify-center gap-6 transform transition-all duration-1000 delay-700 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-10 opacity-0"
            }`}
          >
            {[
              { icon: "🌿", text: "Chemical-Free" },
              { icon: "🏠", text: "Home Safe" },
              { icon: "🌱", text: "Eco-Friendly" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm"
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-medium text-gray-700">
                  {item.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
