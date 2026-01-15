"use client";

import { useState, useEffect, useRef } from "react";

// Animated Input Component
const FloatingInput = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  required,
  placeholder,
}) => (
  <div className="relative group">
    <input
      type={type}
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      required={required}
      placeholder=" "
      className="peer w-full px-4 py-4 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-xl outline-none transition-all duration-300 focus:border-green-500 focus:bg-white focus:shadow-lg focus:shadow-green-500/10 placeholder-transparent"
    />
    <label
      htmlFor={name}
      className="absolute left-4 top-4 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-green-600 peer-focus:bg-white peer-focus:px-2 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2 peer-[:not(:placeholder-shown)]:text-green-600"
    >
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    {/* Animated border glow */}
    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none" />
  </div>
);

// Animated Select Component
const FloatingSelect = ({
  label,
  name,
  value,
  onChange,
  required,
  options,
}) => (
  <div className="relative group">
    <select
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      required={required}
      className="peer w-full px-4 py-4 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-xl outline-none transition-all duration-300 focus:border-green-500 focus:bg-white focus:shadow-lg focus:shadow-green-500/10 appearance-none cursor-pointer"
    >
      <option value="" disabled></option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <label
      htmlFor={name}
      className="absolute left-4 top-4 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-green-600 peer-focus:bg-white peer-focus:px-2 peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2 peer-valid:-top-2.5 peer-valid:left-3 peer-valid:text-xs peer-valid:bg-white peer-valid:px-2 peer-valid:text-green-600"
    >
      {label} {required && <span className="text-red-400">*</span>}
    </label>
    {/* Dropdown Arrow */}
    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
      <svg
        className="w-5 h-5 text-gray-400 transition-transform duration-300 peer-focus:rotate-180"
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
    </div>
  </div>
);

// Animated Textarea Component
const FloatingTextarea = ({ label, name, value, onChange, rows = 4 }) => (
  <div className="relative group">
    <textarea
      name={name}
      id={name}
      value={value}
      onChange={onChange}
      rows={rows}
      placeholder=" "
      className="peer w-full px-4 py-4 bg-white/50 backdrop-blur-sm border-2 border-gray-200 rounded-xl outline-none transition-all duration-300 focus:border-green-500 focus:bg-white focus:shadow-lg focus:shadow-green-500/10 resize-none placeholder-transparent"
    />
    <label
      htmlFor={name}
      className="absolute left-4 top-4 text-gray-500 transition-all duration-300 pointer-events-none peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-green-600 peer-focus:bg-white peer-focus:px-2 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-2 peer-[:not(:placeholder-shown)]:text-green-600"
    >
      {label}
    </label>
  </div>
);

// Success Animation Component
const SuccessAnimation = ({ onReset }) => (
  <div className="flex flex-col items-center justify-center py-8 animate-scale-in">
    <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-500/30">
      <svg
        className="w-10 h-10 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={3}
          d="M5 13l4 4L19 7"
        />
      </svg>
    </div>
    <h3 className="text-xl font-bold text-gray-900 mb-2">Thank You!</h3>
    <p className="text-gray-600 text-center mb-6">
      Your inquiry has been sent successfully.
      <br />
      We'll contact you soon.
    </p>

    {/* Send Another Inquiry Button */}
    <button
      onClick={onReset}
      className="group inline-flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-500/30 hover:scale-105"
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
          d="M12 4v16m8-8H4"
        />
      </svg>
      Send Another Inquiry/Orders
    </button>

    {/* Or go back to products */}
    <a
      href="#variants"
      className="mt-4 text-gray-500 hover:text-green-600 text-sm transition-colors duration-300"
    >
      ← Browse Products
    </a>
  </div>
);

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    product: "",
    quantity: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  const products = [
    "EcoShot Base Ver 2.1",
    "GreenBoost (B1)",
    "RootX Shot (B2)",
    "BloomBlast (B3)",
    "Multiple Products",
    "General Inquiry",
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Reset form to send another inquiry
  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      product: "",
      quantity: "",
      message: "",
    });
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus({
          type: "success",
          message:
            "Thank you! Your inquiry has been sent successfully. We will contact you soon.",
        });
        setFormData({
          name: "",
          email: "",
          phone: "",
          product: "",
          quantity: "",
          message: "",
        });
      } else {
        setStatus({
          type: "error",
          message: data.error || "Something went wrong. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Network error. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210";
  const directWhatsAppMessage = encodeURIComponent(
    `Hi EcoShot! 🌱\n\nI want to place an order.\n\n📋 My Details:\n• Name: \n• Product: \n• Quantity: \n\nPlease confirm availability and pricing.`
  );
  const directWhatsAppLink = `https://wa.me/${whatsappNumber}?text=${directWhatsAppMessage}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-20 md:py-32"
      ref={sectionRef}
    >
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50/50 to-teal-50" />

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2322c55e' fill-opacity='0.08'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-green-300/20 to-emerald-300/20 rounded-full blur-3xl animate-pulse-glow" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-br from-teal-300/20 to-cyan-300/20 rounded-full blur-3xl animate-pulse-glow"
        style={{ animationDelay: "2s" }}
      />

      {/* Floating Leaves */}
      <svg
        className="absolute top-32 right-20 w-16 h-16 text-green-300/40 animate-float"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M50 5C25 5 5 35 5 60c0 20 15 35 35 35 5 0 10-5 10-10V60c0-5 5-10 10-10h25c5 0 10-5 10-10C95 20 75 5 50 5z" />
      </svg>
      <svg
        className="absolute bottom-40 left-20 w-12 h-12 text-emerald-300/30 animate-float-slow"
        viewBox="0 0 100 100"
        fill="currentColor"
      >
        <path d="M50 5C25 5 5 35 5 60c0 20 15 35 35 35 5 0 10-5 10-10V60c0-5 5-10 10-10h25c5 0 10-5 10-10C95 20 75 5 50 5z" />
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transform transition-all duration-700 ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm text-green-800 text-sm font-semibold px-6 py-2 rounded-full mb-6 shadow-lg border border-green-100">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            Get In Touch
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Order /{" "}
            <span
              className="gradient-text"
              style={{
                background: "linear-gradient(to right, #22c55e, #4ade80)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Query
            </span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg mb-6">
            Interested in EcoShot products? We'd love to hear from you.
          </p>

          {/* Direct WhatsApp Order Button */}
          <a
            href={directWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order on WhatsApp
          </a>

          <p className="text-gray-500 text-sm mt-4">
            Or fill the form below for email inquiry
          </p>
        </div>

        {/* Main Container */}
        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Left Info Panel */}
          <div
            className={`lg:col-span-2 transform transition-all duration-700 delay-200 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "-translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-8 h-full text-white relative overflow-hidden shadow-2xl">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-10">
                <svg
                  className="w-full h-full"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <pattern
                      id="grid"
                      width="10"
                      height="10"
                      patternUnits="userSpaceOnUse"
                    >
                      <circle cx="1" cy="1" r="1" fill="white" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#grid)" />
                </svg>
              </div>

              {/* Glowing Orb */}
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl" />

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Let's Connect</h3>

                <p className="text-green-100 mb-8 leading-relaxed">
                  This is an inquiry-based order system. Fill out the form and
                  our team will get back to you with pricing and availability.
                </p>

                {/* Features */}
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Quick Response</h4>
                      <p className="text-green-100 text-sm">
                        We typically respond within 24-48 hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">
                        No Payment Required
                      </h4>
                      <p className="text-green-100 text-sm">
                        Inquiry first, pay on confirmation
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Expert Guidance</h4>
                      <p className="text-green-100 text-sm">
                        Get product recommendations
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative Plant */}
                <div className="mt-12 flex justify-center">
                  <svg viewBox="0 0 120 100" className="w-32 h-24 opacity-50">
                    <path
                      d="M60 95 L60 50"
                      stroke="white"
                      strokeWidth="3"
                      fill="none"
                    />
                    <path
                      d="M60 60 Q80 40 90 55 Q80 70 60 60"
                      fill="rgba(255,255,255,0.3)"
                    />
                    <path
                      d="M60 60 Q40 40 30 55 Q40 70 60 60"
                      fill="rgba(255,255,255,0.2)"
                    />
                    <path
                      d="M60 45 Q75 25 85 40 Q75 55 60 45"
                      fill="rgba(255,255,255,0.25)"
                    />
                    <path
                      d="M60 45 Q45 25 35 40 Q45 55 60 45"
                      fill="rgba(255,255,255,0.15)"
                    />
                    <ellipse
                      cx="60"
                      cy="95"
                      rx="25"
                      ry="5"
                      fill="rgba(255,255,255,0.2)"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div
            className={`lg:col-span-3 transform transition-all duration-700 delay-300 ${
              isVisible
                ? "translate-x-0 opacity-100"
                : "translate-x-10 opacity-0"
            }`}
          >
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 md:p-10 border border-white/50 relative overflow-hidden">
              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-transparent rounded-bl-full opacity-50" />

              {/* Show Success or Form */}
              {status.type === "success" ? (
                <SuccessAnimation onReset={handleReset} />
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="relative z-10 space-y-6"
                >
                  {/* Row 1: Name & Email */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div
                      className={`transform transition-all duration-500 ${
                        isVisible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: "400ms" }}
                    >
                      <FloatingInput
                        label="Full Name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div
                      className={`transform transition-all duration-500 ${
                        isVisible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: "500ms" }}
                    >
                      <FloatingInput
                        label="Email Address"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Product */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div
                      className={`transform transition-all duration-500 ${
                        isVisible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: "600ms" }}
                    >
                      <FloatingInput
                        label="Phone Number"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div
                      className={`transform transition-all duration-500 ${
                        isVisible
                          ? "translate-y-0 opacity-100"
                          : "translate-y-5 opacity-0"
                      }`}
                      style={{ transitionDelay: "700ms" }}
                    >
                      <FloatingSelect
                        label="Product Interested In"
                        name="product"
                        value={formData.product}
                        onChange={handleChange}
                        required
                        options={products}
                      />
                    </div>
                  </div>

                  {/* Row 3: Quantity */}
                  <div
                    className={`transform transition-all duration-500 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                    }`}
                    style={{ transitionDelay: "800ms" }}
                  >
                    <FloatingInput
                      label="Quantity (e.g., 2 bottles, 1 liter)"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                    />
                  </div>

                  {/* Row 4: Message */}
                  <div
                    className={`transform transition-all duration-500 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                    }`}
                    style={{ transitionDelay: "900ms" }}
                  >
                    <FloatingTextarea
                      label="Message / Query"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                    />
                  </div>

                  {/* Error Message */}
                  {status.type === "error" && (
                    <div className="flex items-center gap-3 bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 animate-shake">
                      <svg
                        className="w-5 h-5 flex-shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <p className="text-sm">{status.message}</p>
                    </div>
                  )}

                  {/* Submit Button */}
                  <div
                    className={`transform transition-all duration-500 ${
                      isVisible
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                    }`}
                    style={{ transitionDelay: "1000ms" }}
                  >
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-green-500/30 hover:scale-[1.02] disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden"
                    >
                      {/* Button Shimmer Effect */}
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                      <span className="relative flex items-center justify-center gap-2">
                        {isSubmitting ? (
                          <>
                            <svg
                              className="animate-spin w-5 h-5"
                              fill="none"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                              />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            Order Inquiry
                            <svg
                              className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300"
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
                          </>
                        )}
                      </span>
                    </button>
                  </div>

                  {/* Privacy Note */}
                  <p className="text-center text-gray-500 text-xs">
                    <svg
                      className="w-4 h-4 inline mr-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                      />
                    </svg>
                    Your information is secure and will only be used to respond
                    to your inquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
