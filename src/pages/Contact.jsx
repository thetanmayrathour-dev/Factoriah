import React, { useState } from "react";
import { NavLink } from "react-router";
import {
  FiMail,
  FiMapPin,
  FiClock,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";

const contactDetails = [
  {
    icon: FiMail,
    label: "Email Us",
    value: "thetanmayrathour@gmail.com",
    subtext: "We usually reply within 24 hours",
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: "Lucknow, Uttar Pradesh, India",
    subtext: "Serving explorers worldwide",
  },
  {
    icon: FiClock,
    label: "Support Hours",
    value: "Mon – Sat · 9 AM – 6 PM",
    subtext: "Quick responses for feedback & queries",
  },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      return;
    }
    setSubmitted(true);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <section className="min-h-screen cursor-default bg-black text-zinc-100 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Subtle Ambient Emerald Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(16,185,129,0.12),transparent_50%)]"
      />

      <div className="relative max-w-6xl mx-auto space-y-12">
        {/* Header */}
        <div className="border-b border-zinc-900 pb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-zinc-950 border border-zinc-800 px-3.5 py-1 text-xs font-medium text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Get in Touch
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Contact Factoriah
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Have a question, suggestion, or feedback about our country
              directory? Send us a message and we will get back to you soon.
            </p>
          </div>

          <NavLink
            to="/country"
            className="self-start md:self-auto rounded-xl bg-zinc-950 hover:bg-zinc-900 text-zinc-200 border border-zinc-800 hover:border-zinc-700 font-medium px-5 py-2.5 text-sm transition-colors"
          >
            Explore Countries →
          </NavLink>
        </div>

        {/* Main Grid: Contact Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Side: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            {contactDetails.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-emerald-500/40 p-5 transition-colors flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs uppercase tracking-wider text-zinc-500 font-medium">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5 break-words">
                      {item.value}
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">{item.subtext}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Contact Form */}
          <div className="lg:col-span-7 rounded-2xl bg-zinc-950 border border-zinc-800/90 p-6 sm:p-8">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="mx-auto w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <FiCheckCircle className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-white">Message Sent!</h2>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Thank you for reaching out to Factoriah. We have received your
                  message and will respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-6 py-2.5 text-sm transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 text-3xl font-extrabold sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="w-full rounded-xl bg-black border border-zinc-800 focus:border-emerald-500 focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-black border border-zinc-800 focus:border-emerald-500 focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Feedback, suggestion, or general inquiry"
                    className="w-full rounded-xl bg-black border border-zinc-800 focus:border-emerald-500 focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-medium uppercase tracking-wider text-zinc-400 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full rounded-xl bg-black border border-zinc-800 focus:border-emerald-500 focus:outline-none px-4 py-3 text-sm text-white placeholder-zinc-600 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold px-7 py-3 text-sm transition-colors shadow-[0_0_25px_rgba(16,185,129,0.25)] cursor-pointer"
                >
                  <FiSend className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
