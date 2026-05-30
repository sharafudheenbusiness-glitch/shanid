import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import Button from "../components/Button";
import { siteConfig } from "../data/site";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi Shanid, I'm ${form.name}.\nPhone: ${form.phone}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.open(`${siteConfig.whatsappUrl}?text=${text}`, "_blank");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputClass =
    "w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-navy-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 transition-all";

  return (
    <section id="contact" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Contact"
          title="Get a Free Quote Today"
          description="Reach out for electrical wiring, CCTV installation, or maintenance. Quick response guaranteed."
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-navy-900 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <ul className="space-y-5">
                <li>
                  <a
                    href={siteConfig.telUrl}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gold-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <FaPhoneAlt className="text-navy-900" />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm">Phone</p>
                      <p className="font-semibold group-hover:text-gold-400 transition-colors">
                        {siteConfig.phone}
                      </p>
                    </div>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gold-400 flex items-center justify-center group-hover:scale-105 transition-transform">
                      <FaEnvelope className="text-navy-900" />
                    </div>
                    <div>
                      <p className="text-white/50 text-sm">Email</p>
                      <p className="font-semibold group-hover:text-gold-400 transition-colors break-all">
                        {siteConfig.email}
                      </p>
                    </div>
                  </a>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gold-400 flex items-center justify-center">
                    <FaMapMarkerAlt className="text-navy-900" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">Service Area</p>
                    <p className="font-semibold">{siteConfig.location}</p>
                    <p className="text-white/50 text-xs mt-0.5">Vadakara, Kozhikode & nearby areas</p>
                  </div>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row gap-3 mt-8">
                <Button href={siteConfig.telUrl} variant="primary" className="flex-1">
                  <FaPhoneAlt />
                  Call Now
                </Button>
                <Button
                  href={siteConfig.whatsappUrl}
                  variant="whatsapp"
                  external
                  className="flex-1"
                >
                  <FaWhatsapp size={20} />
                  WhatsApp
                </Button>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="rounded-3xl overflow-hidden border border-slate-200 h-56 bg-slate-200 relative">
              <iframe
                title="Service area map - Vadakara Kerala"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125647.5!2d75.58!3d11.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65f4e8c8e8e8e%3A0x0!2sVadakara%2C%20Kerala!5e0!3m2!1sen!2sin!4v1"
                className="w-full h-full border-0 grayscale opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="bg-navy-900/80 text-white text-sm px-4 py-2 rounded-full backdrop-blur-sm">
                  Vadakara, Kerala
                </span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100"
          >
            <h3 className="text-xl font-bold text-navy-900 mb-6">Send a Message</h3>

            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClass} resize-none`}
                  placeholder="Describe your requirement (wiring, CCTV, etc.)"
                />
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-navy-800 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-navy-700 transition-colors cursor-pointer"
            >
              <FaPaperPlane />
              {submitted ? "Opening WhatsApp..." : "Send via WhatsApp"}
            </button>
            <p className="text-slate-400 text-xs text-center mt-3">
              Form opens WhatsApp with your message pre-filled
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
