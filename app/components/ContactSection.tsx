"use client";

import { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    inquiry: "Startup Strategic Support",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: connect to backend API
    console.log("Form submitted:", formData);
  };

  return (
    <section id="contact" className="py-32 px-8 abstract-bg">
      <div className="max-w-5xl mx-auto bg-white rounded-[3rem] shadow-[0_50px_100px_rgba(15,23,42,0.1)] overflow-hidden flex flex-col md:flex-row border border-gray-100">
        {/* ── Left: Info Panel ── */}
        <div className="md:w-1/3 bg-brand-dark p-12 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-4xl font-extrabold mb-6 tracking-tighter leading-tight">
              Let&apos;s <br />
              Connect
            </h2>
            <p className="text-gray-400 font-light leading-relaxed">
              Schedule a premium consultation with our growth specialists.
            </p>
          </div>
          <div>
            <a
              href="mailto:grow@growgrid.com"
              className="flex items-center space-x-3 text-sm font-bold text-brand-teal uppercase tracking-widest hover:text-white transition-colors duration-200"
            >
              <MailIcon />
              <span>grow@growgrid.com</span>
            </a>
          </div>
        </div>

        {/* ── Right: Form ── */}
        <div className="md:w-2/3 p-12 lg:p-16">
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Name + Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                label="Full Name"
                type="text"
                placeholder="e.g. Julian Vesta"
                value={formData.fullName}
                onChange={(v) => setFormData({ ...formData, fullName: v })}
              />
              <FormField
                label="Email Address"
                type="email"
                placeholder="julian@company.com"
                value={formData.email}
                onChange={(v) => setFormData({ ...formData, email: v })}
              />
            </div>

            {/* Inquiry Dropdown */}
            <div className="relative group">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 transition-colors group-focus-within:text-brand-teal">
                Nature of Inquiry
              </label>
              <select
                className="w-full bg-transparent border-b-2 border-gray-100 focus:border-brand-teal focus:outline-none px-0 py-3 appearance-none cursor-pointer text-brand-dark font-medium transition-colors"
                value={formData.inquiry}
                onChange={(e) =>
                  setFormData({ ...formData, inquiry: e.target.value })
                }
              >
                <option>Startup Strategic Support</option>
                <option>Investment Opportunity Access</option>
                <option>Institutional Partnership Inquiry</option>
              </select>
            </div>

            {/* Message */}
            <div className="relative group">
              <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 transition-colors group-focus-within:text-brand-teal">
                Message
              </label>
              <textarea
                className="w-full bg-transparent border-b-2 border-gray-100 focus:border-brand-teal focus:outline-none px-0 py-3 h-24 resize-none transition-colors placeholder:text-gray-300 font-medium"
                placeholder="Describe your vision..."
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-brand-teal text-white font-black uppercase text-xs tracking-[0.3em] py-5 rounded-full hover:bg-brand-dark hover:shadow-2xl transition-all duration-500"
            >
              Send Premium Inquiry
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-components ── */
interface FormFieldProps {
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
}

function FormField({ label, type, placeholder, value, onChange }: FormFieldProps) {
  return (
    <div className="relative group">
      <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2 transition-colors group-focus-within:text-brand-teal">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent border-b-2 border-gray-100 focus:border-brand-teal focus:outline-none px-0 py-3 transition-colors placeholder:text-gray-300 font-medium"
      />
    </div>
  );
}

function MailIcon() {
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
    </svg>
  );
}