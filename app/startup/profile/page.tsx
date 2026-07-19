"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ProfilePage() {
  const router = useRouter();
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agreed: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const set = (key: keyof typeof form, val: string | boolean) =>
    setForm((f) => ({ ...f, [key]: val }));

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.phone.trim()) e.phone = "Required";
    if (form.password.length < 8) e.password = "Minimum 8 characters";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match";
    if (!form.agreed) e.agreed = "You must agree to continue";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSubmitting(true);
    // TODO: POST to /api/users/register
    await new Promise((r) => setTimeout(r, 1000));
    router.push("/startup/success");
  };

  return (
    <div className="font-body bg-background text-on-surface min-h-screen flex items-center justify-center p-6 editorial-gradient">
      <main className="w-full max-w-xl relative">

        {/* ── Exit ── */}
        <div className="absolute -top-12 right-0">
          <Link
            href="/"
            className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors font-label text-sm group"
          >
            <CloseIcon />
            <span className="font-medium">Exit</span>
          </Link>
        </div>

        {/* ── Progress ── */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <span className="font-label text-xs uppercase tracking-widest text-primary font-bold">
              Almost There
            </span>
            <span className="font-label text-xs font-bold text-primary">
              100% Complete
            </span>
          </div>
          <div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary-container w-full rounded-full" />
          </div>
        </div>

        {/* ── Heading ── */}
        <div className="text-center mb-10">
          <h1 className="font-headline text-4xl md:text-5xl text-on-surface tracking-tight font-black">
            Create Your{" "}
            <span className="font-headline italic font-normal text-primary">
              Profile
            </span>
          </h1>
        </div>

        {/* ── Form Card ── */}
        <div className="bg-surface-container-lowest/70 backdrop-blur-3xl rounded-2xl p-8 md:p-12 shadow-[0px_20px_40px_rgba(22,28,39,0.06)] border border-white/40">
          <form onSubmit={handleSubmit} className="space-y-8">

            <InputField
              label="Full Name"
              id="fullName"
              type="text"
              placeholder="Johnathan Doe"
              value={form.fullName}
              onChange={(v) => set("fullName", v)}
              error={errors.fullName}
            />

            <InputField
              label="Email Address"
              id="email"
              type="email"
              placeholder="hello@growgrid.com"
              value={form.email}
              onChange={(v) => set("email", v)}
              error={errors.email}
            />

            <InputField
              label="Phone Number"
              id="phone"
              type="tel"
              placeholder="+92 300 0000000"
              value={form.phone}
              onChange={(v) => set("phone", v)}
              error={errors.phone}
            />

            {/* Password Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField
                label="Password"
                id="password"
                type="password"
                placeholder="••••••••"
                value={form.password}
                onChange={(v) => set("password", v)}
                error={errors.password}
              />
              <InputField
                label="Confirm Password"
                id="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={form.confirmPassword}
                onChange={(v) => set("confirmPassword", v)}
                error={errors.confirmPassword}
              />
            </div>

            {/* Submit */}
            <div className="pt-4 space-y-6">
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-primary-container hover:bg-primary text-on-primary-container hover:text-on-primary font-body font-extrabold py-5 px-8 rounded-full shadow-lg shadow-primary-container/20 transition-all active:scale-[0.98] flex items-center justify-center gap-3 group disabled:opacity-60 disabled:cursor-not-allowed text-lg"
              >
                {submitting ? (
                  <span className="flex items-center gap-3">
                    <SpinnerIcon />
                    Submitting…
                  </span>
                ) : (
                  <>
                    Submit My Profile
                    <ArrowForwardIcon />
                  </>
                )}
              </button>

              {errors.agreed && (
                <p className="text-error text-xs text-center font-label uppercase tracking-wider">
                  {errors.agreed}
                </p>
              )}

              <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline text-center leading-relaxed">
                By creating an account, you agree to Grow Grid&apos;s{" "}
                <br className="hidden md:block" />
                <Link href="#" className="text-primary hover:underline underline-offset-4">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-primary hover:underline underline-offset-4">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </form>
        </div>

        {/* ── Ambient Background ── */}
        <div className="fixed inset-0 -z-10 pointer-events-none opacity-40">
          <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-secondary-container/30 rounded-full blur-[100px]" />
          <div className="absolute bottom-[15%] right-[10%] w-96 h-96 bg-primary-container/20 rounded-full blur-[120px]" />
        </div>
      </main>
    </div>
  );
}

/* ── Input Field Sub-component ───────────────────────────────────── */
interface InputFieldProps {
  label: string;
  id: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  error?: string;
}

function InputField({ label, id, type, placeholder, value, onChange, error }: InputFieldProps) {
  return (
    <div className="space-y-2 text-left">
      <label
        className="font-label text-xs uppercase tracking-widest text-on-surface-variant font-bold ml-1"
        htmlFor={id}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary/50 rounded-xl py-4 px-5 text-on-surface placeholder:text-outline/50 transition-all outline-none ${
          error ? "ring-2 ring-error/40" : ""
        }`}
      />
      {error && (
        <p className="text-error text-xs font-label ml-1 uppercase tracking-wider">
          {error}
        </p>
      )}
    </div>
  );
}

/* ── Icons ─────────────────────────────────────────────────────────── */
function CloseIcon() {
  return (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function ArrowForwardIcon() {
  return (
    <svg
      className="w-5 h-5 group-hover:translate-x-1 transition-transform"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}