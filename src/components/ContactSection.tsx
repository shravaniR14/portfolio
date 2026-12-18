"use client";

import { Reveal } from "@/components/Reveal";
import { ScrollWeightText } from "@/components/ScrollWeightText";
import { AlertCircle, CheckCircle2, Loader2, Send, X } from "lucide-react";
import { useRef, useState } from "react";

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

interface ToastState {
  type: "success" | "error";
  text: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [statusMessage, setStatusMessage] = useState<ToastState | null>(null);

  const showToast = (next: ToastState) => {
    setStatusMessage(next);
    setToast(next);
    window.setTimeout(() => {
      setToast((current) => (current?.text === next.text ? null : current));
    }, 5500);
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok) {
        showToast({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
        return;
      }

      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
      showToast({
        type: "success",
        text: "Message sent! Thanks for reaching out — I'll get back to you soon.",
      });
    } catch {
      showToast({
        type: "error",
        text: "Network error while sending your message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer id="contact" className="pb-12 pt-20 sm:pt-24 scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading, CTA, Currently Card & Follow Me */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <div>
              <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
                Let&apos;s work together
              </p>
              <ScrollWeightText className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-[1.12] text-white sm:text-[46px]">
                Have a project in mind?
              </ScrollWeightText>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => nameInputRef.current?.focus()}
                  className="inline-flex items-center justify-center rounded-full bg-[#3ddc97] px-8 py-4 text-[16px] font-bold text-[#06140e] transition hover:brightness-110"
                >
                  Get in Touch
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
              {/* Currently Card (Exact v10 match) */}
              <div className="rounded-[22px] border border-[#1a2822] bg-[#111a16] p-7 sm:col-span-7">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
                  Currently
                </p>
                <p className="mt-4 text-[16px] leading-[1.6] text-white">
                  Open to AI/ML, data science and generative AI roles. I like
                  building intelligent systems that go from model training to a
                  working product.
                </p>
                <p className="mt-6 text-[14px] font-semibold text-[#c9d6d0]">
                  AI Engineer Intern, Foxscan
                </p>
              </div>

              {/* Follow Me Links */}
              <div className="flex flex-col justify-start sm:col-span-5 sm:pl-2">
                <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
                  Follow me
                </p>
                <ul className="mt-4 space-y-3">
                  <li>
                    <a
                      href="https://www.linkedin.com/in/shravani-rudrawar-0bb476274/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[17px] font-semibold text-white transition hover:text-[#3ddc97]"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/shravaniR14"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[17px] font-semibold text-white transition hover:text-[#3ddc97]"
                    >
                      GitHub
                    </a>
                  </li>
                  <li>
                    <a
                      href="mailto:rudrawar.shravani@gmail.com"
                      className="break-all text-[15px] font-semibold text-[#3ddc97] transition hover:underline"
                    >
                      rudrawar.shravani@gmail.com
                    </a>
                  </li>
                  <li className="text-[15px] font-medium text-[#c9d6d0]">
                    +91 76208 73010
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Working Supabase Contact Form */}
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[22px] border border-[#1a2822] bg-[#111a16] p-7 sm:p-8"
            >
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
                Send a message
              </p>
              <p className="mt-1.5 text-sm text-[#8ea39b]">
                Direct message stored securely via Supabase.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#c9d6d0]"
                  >
                    Name <span className="text-[#3ddc97]">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-xl border border-[#26322e] bg-[#0b0f0e] px-4 py-3 text-sm text-white placeholder-[#8ea39b]/60 outline-none transition focus:border-[#3ddc97]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#c9d6d0]"
                  >
                    Email <span className="text-[#3ddc97]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) {
                        setErrors((prev) => ({ ...prev, email: undefined }));
                      }
                    }}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-xl border border-[#26322e] bg-[#0b0f0e] px-4 py-3 text-sm text-white placeholder-[#8ea39b]/60 outline-none transition focus:border-[#3ddc97]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#c9d6d0]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project inquiry, AI/ML role, collaboration..."
                  className="mt-1.5 w-full rounded-xl border border-[#26322e] bg-[#0b0f0e] px-4 py-3 text-sm text-white placeholder-[#8ea39b]/60 outline-none transition focus:border-[#3ddc97]"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#c9d6d0]"
                >
                  Message <span className="text-[#3ddc97]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell me about your project or opportunity..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#26322e] bg-[#0b0f0e] px-4 py-3 text-sm text-white placeholder-[#8ea39b]/60 outline-none transition focus:border-[#3ddc97]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#3ddc97] px-8 py-3.5 text-[16px] font-bold text-[#06140e] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                    statusMessage.type === "success"
                      ? "border-[#3ddc97]/45 bg-[#173325] text-[#3ddc97]"
                      : "border-red-500/45 bg-red-950/40 text-red-200"
                  }`}
                >
                  {statusMessage.type === "success" ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3ddc97]" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
        </Reveal>

        {/* Hairline Divider & Copyright */}
        <div className="mt-16 border-t border-[#26322e] pt-7">
          <p className="text-[14px] text-[#8ea39b]">
            © 2026 Shravani Rudrawar
          </p>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-md ${
            toast.type === "success"
              ? "border-[#3ddc97]/50 bg-[#111a16]/95 text-white"
              : "border-red-500/50 bg-[#111a16]/95 text-red-200"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#3ddc97]" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
          )}
          <p className="text-sm leading-relaxed">{toast.text}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 text-[#8ea39b] transition hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </footer>
  );
}
