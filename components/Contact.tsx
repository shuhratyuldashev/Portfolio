"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "shuhrat@example.com",
    href: "mailto:shuhrat@example.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+998 90 123 45 67",
    href: "tel:+998901234567",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Tashkent, Uzbekistan",
    href: "#",
  },
];

interface FormState {
  name: string;
  email: string;
  message: string;
}

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-heading", {
        scrollTrigger: { trigger: ".contact-heading", start: "top 85%" },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });
      gsap.from(".contact-info-card", {
        scrollTrigger: { trigger: ".contact-info-card", start: "top 85%" },
        opacity: 0,
        x: -40,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "all",
      });
      gsap.from(".contact-form-card", {
        scrollTrigger: { trigger: ".contact-form-card", start: "top 80%" },
        opacity: 0,
        x: 40,
        duration: 0.7,
        ease: "power3.out",
        clearProps: "all",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = (): boolean => {
    const newErrors: Partial<FormState> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email";
    if (!form.message.trim()) newErrors.message = "Message is required";
    else if (form.message.trim().length < 10)
      newErrors.message = "Message must be at least 10 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setStatus("success");
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setStatus("idle"), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section-padding relative bg-white dark:bg-black"
      aria-labelledby="contact-heading-id"
    >
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-white/[0.06] to-transparent" />

      <div className="container-custom">
        <div className="contact-heading text-center mb-16">
          <p className="text-blue-400 dark:text-blue-300 text-xs font-bold tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2
            id="contact-heading-id"
            className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-4 text-slate-900 dark:text-white"
          >
            Contact Me
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-base max-w-xl mx-auto">
            Have a project in mind? Let&apos;s build something great together.
            I&apos;m currently open for new opportunities.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-8 items-start">
          {/* Left: Contact info */}
          <div className="space-y-4">
            {/* Availability badge */}
            <div className="glass-card rounded-2xl p-6 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 dot-pulse" />
                <span className="text-sm font-semibold text-green-400">
                  Available for Work
                </span>
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                I&apos;m actively looking for new opportunities. Whether it&apos;s a
                freelance project, internship, or full-time role — I&apos;d love to
                hear from you.
              </p>
            </div>

            {/* Contact details */}
            {CONTACT_INFO.map((info) => (
              <a
                key={info.label}
                href={info.href}
                className="contact-info-card group glass-card rounded-xl p-4 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06] hover:border-blue-500/25 flex items-center gap-4 transition-all duration-200 hover:-translate-y-0.5 block"
                aria-label={`${info.label}: ${info.value}`}
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors duration-200 flex-shrink-0">
                  <info.icon className="w-4 h-4 text-blue-400 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-0.5">{info.label}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-blue-400 dark:group-hover:text-blue-300 transition-colors duration-200">
                    {info.value}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Right: Form */}
          <div className="contact-form-card glass-card rounded-2xl p-7 bg-white/70 dark:bg-white/5 border border-slate-200 dark:border-white/[0.06]">
            {status === "success" ? (
              <div className="text-center py-10">
                <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">Message Sent!</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Thank you for reaching out. I&apos;ll get back to you soon.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="space-y-4">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5"
                    >
                      Full Name <span className="text-blue-400">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      autoComplete="name"
                      className={`form-input ${
                        errors.name ? "border-red-500/60" : ""
                      }`}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-1 text-xs text-red-400" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5"
                    >
                      Email Address <span className="text-blue-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      autoComplete="email"
                      className={`form-input ${
                        errors.email ? "border-red-500/60" : ""
                      }`}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1 text-xs text-red-400" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-semibold text-gray-500 dark:text-gray-400 mb-1.5"
                    >
                      Message <span className="text-blue-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={5}
                      className={`form-input resize-none ${
                        errors.message ? "border-red-500/60" : ""
                      }`}
                      aria-describedby={errors.message ? "message-error" : undefined}
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-xs text-red-400" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
                    aria-label="Send message"
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
