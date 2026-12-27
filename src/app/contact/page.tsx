"use client";

import { useState } from "react";
import { CheckCircle2, Clock, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import Reveal from "@/components/Reveal";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = { name: "", email: "", subject: "", message: "" };

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const set = (key: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const er: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) er.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) er.email = "Please enter a valid email address.";
    if (!form.subject) er.subject = "Please choose a subject.";
    if (form.message.trim().length < 10) er.message = "Please write at least 10 characters so we can help properly.";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("done");
      setForm(initialForm);
    } catch {
      setStatus("idle");
      setErrors({ message: "Could not send your message. Please try again." });
    }
  };

  const inputCls = (hasError?: string) =>
    `w-full rounded-[6px] border bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#a89a86] ${
      hasError ? "border-red-400" : "border-[#e5ddd0] focus:border-[#141414]"
    }`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <Reveal>
        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-[#8a7d6b]">We Reply Within 24 Hours</p>
        <h1 className="font-display mt-3 text-5xl font-medium sm:text-6xl">Contact VELORA</h1>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#5c554b]">
          Questions about sizing, fabric, an order or a collaboration — write to us. Every message is read
          by a real person at the atelier.
        </p>
      </Reveal>

      <div className="mt-12 grid gap-10 lg:grid-cols-12">
        {/* Info */}
        <div className="lg:col-span-5">
          <Reveal>
            <div className="space-y-4">
              {[
                { icon: Mail, title: "Email Us", lines: ["hello@velora.in", "care@velora.in"] },
                { icon: Phone, title: "Call the Atelier", lines: ["+91 98200 12345", "Mon–Sat, 10am–7pm IST"] },
                { icon: MapPin, title: "Visit the Boutique", lines: ["14 Ropewalk Lane, Kala Ghoda", "Mumbai 400001, India"] },
                { icon: Clock, title: "Atelier Hours", lines: ["Mon–Sat · 10:00–19:00", "Sunday · By appointment"] },
              ].map(({ icon: Icon, title, lines }) => (
                <div key={title} className="flex gap-4 rounded-[6px] border border-[#e5ddd0] bg-white p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f3ede2]">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#8a7d6b]">{title}</p>
                    {lines.map((l) => (
                      <p key={l} className="mt-1 text-sm font-medium">{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="mt-4 rounded-[6px] bg-[#141414] p-6 text-white">
              <p className="font-display text-2xl font-semibold">Prefer to browse first?</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Our catalogue is small by design — twenty pieces, each one considered. Start with the best sellers.
              </p>
              <a href="/shop" className="mt-4 inline-block rounded-full bg-white px-6 py-3 text-[11px] font-bold uppercase tracking-[0.18em] text-black">
                Shop Best Sellers
              </a>
            </div>
          </Reveal>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <Reveal delay={1}>
            {status === "done" ? (
              <div className="rounded-[6px] border border-[#e5ddd0] bg-white p-10 text-center">
                <CheckCircle2 size={48} className="mx-auto text-green-700" />
                <h2 className="font-display mt-5 text-3xl font-semibold">Message sent</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5c554b]">
                  Thank you for writing to VELORA. Your message has been saved and our team will reply within
                  24 hours. (Demonstration — no email is actually sent.)
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-full border border-[#141414] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rounded-[6px] border border-[#e5ddd0] bg-white p-6 sm:p-8">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Your Name *</label>
                    <input value={form.name} onChange={set("name")} placeholder="Full name" className={inputCls(errors.name)} />
                    {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Email *</label>
                    <input type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" className={inputCls(errors.email)} />
                    {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Subject *</label>
                    <select value={form.subject} onChange={set("subject")} className={`${inputCls(errors.subject)} cursor-pointer`}>
                      <option value="">Choose a subject…</option>
                      <option value="Order enquiry">Order enquiry</option>
                      <option value="Sizing & fit advice">Sizing &amp; fit advice</option>
                      <option value="Returns & exchanges">Returns &amp; exchanges</option>
                      <option value="Wholesale & collaboration">Wholesale &amp; collaboration</option>
                      <option value="Press">Press</option>
                      <option value="Something else">Something else</option>
                    </select>
                    {errors.subject && <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-[#5c554b]">Message *</label>
                    <textarea value={form.message} onChange={set("message")} rows={6} placeholder="How can we help?" className={inputCls(errors.message)} />
                    {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
                  </div>
                </div>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#141414] py-4 text-[12px] font-bold uppercase tracking-[0.18em] text-white transition hover:bg-[#2a2a2a] disabled:opacity-60 sm:w-auto sm:px-10"
                >
                  {status === "loading" ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                  {status === "loading" ? "Sending…" : "Send Message"}
                </button>
                <p className="mt-4 text-[11px] text-[#8a7d6b]">Demonstration form — messages are saved to our database but no email is sent.</p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </div>
  );
}
