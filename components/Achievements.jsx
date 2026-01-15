"use client";

import { useEffect, useRef, useState } from "react";

const StatCard = ({ value, label, description, delay, isVisible }) => (
  <div
    className={`relative bg-white rounded-2xl p-8 text-center shadow-xl overflow-hidden transform transition-all duration-700 hover:scale-105 ${
      isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
    }`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    {/* Background Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5" />

    {/* Decorative Circle */}
    <div className="absolute -top-10 -right-10 w-32 h-32 bg-green-100 rounded-full opacity-50" />

    <div className="relative z-10">
      <p className="text-5xl font-bold gradient-text mb-2">{value}</p>
      <p className="font-semibold text-gray-900 text-lg">{label}</p>
      <p className="text-sm text-gray-500 mt-2">{description}</p>
    </div>
  </div>
);

const HighlightCard = ({ icon, title, description, delay, isVisible }) => (
  <div
    className={`group bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${
      isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
    }`}
    style={{ transitionDelay: `${delay}ms` }}
  >
    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);

export default function Achievements() {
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

  const achievements = [
    {
      label: "Market-Friendliness",
      value: "XX%",
      description: "Based on product evaluation",
    },
    {
      label: "Effectiveness Rate",
      value: "XX%",
      description: "Observed improvement",
    },
  ];

  const highlights = [
    {
      icon: "💰",
      title: "Cost Efficient",
      description: "High value proposition with competitive pricing.",
    },
    {
      icon: "🏠",
      title: "Safe for All Spaces",
      description: "Suitable for indoor and outdoor plants.",
    },
    {
      icon: "🔄",
      title: "Repeat-Use Ready",
      description: "Designed for regular application cycles.",
    },
    {
      icon: "🌿",
      title: "Pure & Natural",
      description: "No synthetic chemicals or additives.",
    },
  ];

  return (
    <section
      id="achievements"
      className="relative overflow-hidden"
      ref={sectionRef}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-green-50/30 to-gray-50" />

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-green-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-emerald-200/30 rounded-full blur-3xl" />

      <div className="section-container relative z-10">
        <div
          className={`transform transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <h2 className="section-title">
            Why Choose <span className="gradient-text">EcoShot</span>?
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Backed by research and designed for real results
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-16">
          {achievements.map((item, index) => (
            <StatCard
              key={index}
              {...item}
              delay={200 + index * 150}
              isVisible={isVisible}
            />
          ))}
        </div>

        {/* Highlights Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <HighlightCard
              key={index}
              {...item}
              delay={400 + index * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
