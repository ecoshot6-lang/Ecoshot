"use client";

import { useEffect, useRef, useState } from "react";

const MicrobialIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto mb-4">
    <circle
      cx="40"
      cy="40"
      r="35"
      fill="#E8F5E9"
      stroke="#4CAF50"
      strokeWidth="2"
    />
    <circle cx="40" cy="40" r="8" fill="#4CAF50" />
    <circle cx="25" cy="30" r="5" fill="#81C784" />
    <circle cx="55" cy="30" r="5" fill="#81C784" />
    <circle cx="30" cy="55" r="4" fill="#A5D6A7" />
    <circle cx="50" cy="52" r="6" fill="#66BB6A" />
    <path
      d="M40 32 Q50 40 40 48"
      stroke="#2E7D32"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M32 40 Q40 30 48 40"
      stroke="#2E7D32"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

const NutrientIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto mb-4">
    <path
      d="M40 10 L40 70"
      stroke="#4CAF50"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path d="M40 25 Q60 20 55 40 Q50 55 40 50" fill="#81C784" />
    <path d="M40 25 Q20 20 25 40 Q30 55 40 50" fill="#A5D6A7" />
    <circle
      cx="40"
      cy="65"
      r="8"
      fill="#E8F5E9"
      stroke="#4CAF50"
      strokeWidth="2"
    />
    <path
      d="M35 63 L40 68 L45 63"
      stroke="#4CAF50"
      strokeWidth="2"
      fill="none"
    />
  </svg>
);

const HormoneIcon = () => (
  <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto mb-4">
    <circle
      cx="40"
      cy="40"
      r="30"
      fill="none"
      stroke="#4CAF50"
      strokeWidth="2"
      strokeDasharray="5,5"
    />
    <path
      d="M25 55 Q40 20 55 55"
      stroke="#66BB6A"
      strokeWidth="3"
      fill="none"
    />
    <circle cx="30" cy="45" r="6" fill="#A5D6A7" />
    <circle cx="50" cy="45" r="6" fill="#81C784" />
    <circle cx="40" cy="30" r="8" fill="#4CAF50" />
    <path d="M40 38 L40 50 M35 45 L45 45" stroke="#2E7D32" strokeWidth="2" />
  </svg>
);

export default function ProductOverview() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const mechanisms = [
    {
      title: "Microbial Activation",
      description:
        "Enhances beneficial soil microorganisms for healthier root zones.",
      Icon: MicrobialIcon,
    },
    {
      title: "Nutrient Bioavailability",
      description: "Improves the uptake and absorption of essential nutrients.",
      Icon: NutrientIcon,
    },
    {
      title: "Natural Hormone Support",
      description: "Supports natural plant hormones for balanced growth.",
      Icon: HormoneIcon,
    },
  ];

  return (
    <section
      id="overview"
      className="bg-white relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-green-100 to-transparent rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-emerald-100 to-transparent rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/2" />

      <div className="section-container relative z-10">
        <div
          className={`transform transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="section-title">
            What is <span className="gradient-text">EcoShot</span>?
          </h2>
        </div>

        <div
          className={`max-w-3xl mx-auto text-center mb-16 transform transition-all duration-700 delay-200 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <p className="text-lg text-gray-700 mb-6 leading-relaxed">
            EcoShot is a natural plant bio-stimulant designed to address common
            challenges in plant care without relying on synthetic chemicals. It
            works by enhancing your plants' natural processes.
          </p>

          <div className="inline-flex items-center gap-3 bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-3 rounded-full border border-green-200">
            <span className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="font-semibold text-green-800">
              100% Natural & Chemical-Free
            </span>
          </div>
        </div>

        {/* Triple-Action Mechanism */}
        <div className="grid md:grid-cols-3 gap-8">
          {mechanisms.map((item, index) => (
            <div
              key={index}
              className={`group premium-card p-8 text-center transform transition-all duration-700 hover:-translate-y-2 ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-10 opacity-0"
              }`}
              style={{ transitionDelay: `${300 + index * 150}ms` }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-green-400/10 rounded-full blur-2xl group-hover:bg-green-400/20 transition-all duration-500" />
                <item.Icon />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>

              {/* Decorative Line */}
              <div className="mt-6 mx-auto w-16 h-1 bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          ))}
        </div>

        {/* Shelf-Life Notice */}
        <div
          className={`mt-16 transform transition-all duration-700 delay-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-6 flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
              <svg
                className="w-6 h-6 text-amber-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h4 className="font-semibold text-amber-800 mb-1">
                Shelf-Life Note
              </h4>
              <p className="text-amber-700 text-sm">
                As a natural formulation, EcoShot has specific storage
                requirements. Please refer to product labels for shelf-life
                information.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
