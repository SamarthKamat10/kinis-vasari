import React, { useState } from "react";
import { Mail, Phone, Clock, MapPin, Send } from "lucide-react";
import { motion } from "framer-motion";
import BrassRule from "@/components/shared/BrassRule";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "kinivinaya1988@gmail.com", href: "mailto:kinivinaya1988@gmail.com" },
    { icon: Phone, label: "Phone", value: "9741300276", href: "tel:+919741300276" },
    { icon: Clock, label: "Business Hours", value: "Mon–Sat, 9 AM – 6 PM IST" },
    { icon: MapPin, label: "Location", value: "Kini Hotel (Kinis Vasari), Moodbidri Bypass Road, Near Ring Road Circle, Moodbidri, Karnataka 574227" },
  ];

  const faqs = [
    { q: "Do you ship across India?", a: "Yes! We ship to all major cities across India. Orders above ₹500 enjoy free shipping." },
    { q: "Are your products preservative-free?", a: "Absolutely. Every product is made using traditional methods with no artificial preservatives, colors, or flavors." },
    { q: "Can I submit my family's recipe?", a: "We'd love that! Please reach out through the contact form with your recipe details and we'll be in touch." },
    { q: "What is the shelf life of your pickles?", a: "Our pickles have a shelf life of 12 months when stored in a cool, dry place with a dry spoon." },
  ];

  return (
    <div className="page-transition pt-24 lg:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-[#C9861B] font-medium text-sm tracking-[0.2em] uppercase">Get in Touch</span>
          <h1 className="mt-3 font-display text-4xl md:text-5xl lg:text-6xl font-light text-[#2D1B14]">
            Contact Us
          </h1>
          <p className="mt-3 text-[#2D1B14]/50 max-w-lg mx-auto">
            We'd love to hear from you. Whether it's a question, feedback, or just to say hello.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 mb-20">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#F5F0E8] rounded-2xl p-10 text-center"
              >
                <div className="w-16 h-16 bg-[#C9861B]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-7 h-7 text-[#C9861B]" />
                </div>
                <h3 className="font-display text-2xl font-medium text-[#2D1B14]">Message Sent! 🙏</h3>
                <p className="mt-2 text-[#2D1B14]/50">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }} className="mt-6 text-[#C9861B] text-sm font-medium">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[#2D1B14] mb-2">Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2D1B14]/10 bg-white text-sm focus:outline-none focus:border-[#C9861B]/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#2D1B14] mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-[#2D1B14]/10 bg-white text-sm focus:outline-none focus:border-[#C9861B]/50 transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D1B14] mb-2">Subject</label>
                  <input
                    type="text"
                    required
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#2D1B14]/10 bg-white text-sm focus:outline-none focus:border-[#C9861B]/50 transition-colors"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D1B14] mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-[#2D1B14]/10 bg-white text-sm focus:outline-none focus:border-[#C9861B]/50 transition-colors resize-none"
                    placeholder="Tell us more..."
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#C9861B] hover:bg-[#B07518] text-[#FDFCF8] px-8 py-4 rounded-full font-medium text-sm transition-all hover:shadow-lg hover:shadow-[#C9861B]/20"
                >
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <div className="bg-[#F5F0E8] rounded-2xl p-8 space-y-8">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#C9861B]/10 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-[#C9861B]" />
                  </div>
                  <div>
                    <p className="text-xs text-[#2D1B14]/40 mb-0.5">{label}</p>
                    {href ? (
                      <a href={href} className="text-sm font-medium text-[#2D1B14] hover:text-[#C9861B] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-[#2D1B14]">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Google Map */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-light text-[#2D1B14]">Find Us</h2>
            <p className="mt-3 text-[#2D1B14]/50 max-w-md mx-auto text-sm">
              Kini Hotel (Kinis Vasari), Moodbidri Bypass Road, Near Ring Road Circle, Moodbidri, Karnataka 574227
            </p>
            <p className="mt-1 text-xs text-[#C9861B] font-medium">Google Maps Plus Code: 3XGQ+646</p>
          </div>
          <div className="rounded-3xl overflow-hidden shadow-lg border border-[#2D1B14]/5">
            <iframe
              title="Kinis Vasari Location Map"
              src="https://maps.google.com/maps?q=3XGQ%2B646%20Moodbidri%20Karnataka%20574227&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-[400px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <BrassRule className="mb-16" />
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-light text-[#2D1B14]">Frequently Asked Questions</h2>
            <div className="mt-5 mx-auto h-px w-16 bg-[#C9861B]/60" />
          </div>
          <div className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div key={q} className="bg-white p-6 rounded-2xl border border-[#2D1B14]/5">
                <h3 className="font-medium text-[#2D1B14] mb-2">{q}</h3>
                <p className="text-sm text-[#2D1B14]/50 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}