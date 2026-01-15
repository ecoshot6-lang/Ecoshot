"use client";

import { useEffect, useRef, useState } from "react";

const ProductIcon = ({ type }) => {
  const icons = {
    base: (
      <svg viewBox="0 0 60 60" className="w-12 h-12">
        <circle
          cx="30"
          cy="30"
          r="28"
          fill="#E8F5E9"
          stroke="#4CAF50"
          strokeWidth="2"
        />
        <path
          d="M30 15 L30 45 M20 25 Q30 35 40 25 M20 35 Q30 45 40 35"
          stroke="#2E7D32"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    ),
    green: (
      <svg viewBox="0 0 60 60" className="w-12 h-12">
        <circle
          cx="30"
          cy="30"
          r="28"
          fill="#E8F5E9"
          stroke="#10B981"
          strokeWidth="2"
        />
        <path
          d="M30 45 L30 25 Q40 15 45 25 Q40 35 30 25 M30 25 Q20 15 15 25 Q20 35 30 25"
          fill="#34D399"
        />
      </svg>
    ),
    root: (
      <svg viewBox="0 0 60 60" className="w-12 h-12">
        <circle
          cx="30"
          cy="30"
          r="28"
          fill="#FEF3C7"
          stroke="#F59E0B"
          strokeWidth="2"
        />
        <path
          d="M30 15 L30 30 M30 30 L20 45 M30 30 L40 45 M30 30 L25 42 M30 30 L35 42"
          stroke="#B45309"
          strokeWidth="2"
          fill="none"
        />
      </svg>
    ),
    bloom: (
      <svg viewBox="0 0 60 60" className="w-12 h-12">
        <circle
          cx="30"
          cy="30"
          r="28"
          fill="#FCE7F3"
          stroke="#EC4899"
          strokeWidth="2"
        />
        <circle cx="30" cy="25" r="8" fill="#F472B6" />
        <path
          d="M30 33 L30 48 M25 40 L30 45 L35 40"
          stroke="#BE185D"
          strokeWidth="2"
          fill="none"
        />
        <circle cx="22" cy="20" r="4" fill="#FBCFE8" />
        <circle cx="38" cy="20" r="4" fill="#FBCFE8" />
      </svg>
    ),
  };
  return icons[type] || icons.base;
};

export default function ProductVariants() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const variants = [
    {
      name: "EcoShot Base Ver 2.1",
      tagline: "Foundation Formula",
      targetUse: "General plant health and soil conditioning",
      mechanism: "Core bio-stimulant action for overall plant vitality.",
      cautions: "Follow dilution instructions. Store in cool, dry place.",
      shelfLife: "Refer to packaging",
      iconType: "base",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50",
      borderColor: "border-green-200",
    },
    {
      name: "GreenBoost (B1)",
      tagline: "Foliage Enhancer",
      targetUse: "Leafy growth and vegetative development",
      mechanism: "Supports chlorophyll production and leaf health.",
      cautions: "Avoid application during peak sunlight hours.",
      shelfLife: "Refer to packaging",
      iconType: "green",
      gradient: "from-emerald-500 to-teal-500",
      bgGradient: "from-emerald-50 to-teal-50",
      borderColor: "border-emerald-200",
    },
    {
      name: "RootX Shot (B2)",
      tagline: "Root Strengthener",
      targetUse: "Root development and transplant recovery",
      mechanism: "Enhances root zone microbial activity.",
      cautions: "Apply directly to soil, not foliage.",
      shelfLife: "Refer to packaging",
      iconType: "root",
      gradient: "from-amber-500 to-orange-500",
      bgGradient: "from-amber-50 to-orange-50",
      borderColor: "border-amber-200",
    },
    {
      name: "BloomBlast (B3)",
      tagline: "Flowering Support",
      targetUse: "Flower and fruit development",
      mechanism: "Supports natural flowering hormones.",
      cautions: "Begin application at pre-bloom stage.",
      shelfLife: "Refer to packaging",
      iconType: "bloom",
      gradient: "from-pink-500 to-rose-500",
      bgGradient: "from-pink-50 to-rose-50",
      borderColor: "border-pink-200",
    },
  ];

  return (
    <section
      id="variants"
      className="bg-white relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #e5e7eb 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="section-container relative z-10">
        <div
          className={`transform transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="section-title">
            Product <span className="gradient-text">Variants</span>
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Choose the right EcoShot variant for your specific plant care needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {variants.map((variant, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br ${
                variant.bgGradient
              } rounded-3xl border-2 ${
                variant.borderColor
              } p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 overflow-hidden ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${200 + index * 100}ms` }}
            >
              {/* Decorative Gradient Orb */}
              <div
                className={`absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br ${variant.gradient} rounded-full opacity-10 group-hover:opacity-20 transition-opacity duration-500`}
              />

              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-shrink-0 p-3 bg-white rounded-2xl shadow-md group-hover:shadow-lg transition-shadow duration-300">
                  <ProductIcon type={variant.iconType} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {variant.name}
                  </h3>
                  <span
                    className={`inline-block mt-1 text-sm font-semibold bg-gradient-to-r ${variant.gradient} bg-clip-text text-transparent`}
                  >
                    {variant.tagline}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4 text-sm">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4">
                  <span className="font-semibold text-gray-700 block mb-1">
                    Target Use
                  </span>
                  <span className="text-gray-600">{variant.targetUse}</span>
                </div>

                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4">
                  <span className="font-semibold text-gray-700 block mb-1">
                    How It Works
                  </span>
                  <span className="text-gray-600">{variant.mechanism}</span>
                </div>

                {/* Caution */}
                <div className="flex items-start gap-3 bg-white/80 rounded-xl p-4 border border-amber-200">
                  <span className="text-amber-500 text-lg">⚠️</span>
                  <div>
                    <span className="font-semibold text-amber-700 text-xs block">
                      Usage Note
                    </span>
                    <span className="text-amber-600 text-xs">
                      {variant.cautions}
                    </span>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  Shelf Life: {variant.shelfLife}
                </span>
                <a
                  href="#contact"
                  className={`inline-flex items-center gap-2 text-sm font-semibold bg-gradient-to-r ${variant.gradient} bg-clip-text text-transparent group-hover:gap-3 transition-all duration-300`}
                >
                  Inquire Now
                  <svg
                    className="w-4 h-4 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
