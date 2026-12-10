"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { Mail, Phone, Copy, Check, Send, FileText, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailSubject = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject || "Opportunity"} - ${formData.name}`
    );
    const emailBody = encodeURIComponent(
      `Hi Hilmi,\n\nName: ${formData.name}\nEmail: ${formData.email}\nSubject: ${formData.subject}\n\nMessage:\n${formData.message}\n\n---\nSent via hilmi.dev portfolio`
    );
    const mailtoUrl = `mailto:${personal.socials.email}?subject=${emailSubject}&body=${emailBody}`;
    setLastMailtoUrl(mailtoUrl);

    await new Promise((r) => setTimeout(r, 300));
    window.location.href = mailtoUrl;

    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact">
      {/* Hatched separator */}
      <div className="hatched-band">
        <div className="editorial-col h-full" />
      </div>

      <div className="section-band">
        <div className="editorial-col p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight">
              Get in touch
            </h2>
            <span
              className="font-mono text-xs"
              style={{ color: "var(--accent)" }}
            >
              ● Replies within 24h
            </span>
          </div>

          <p
            className="text-sm mb-6"
            style={{ color: "var(--fg-secondary)" }}
          >
            Interested in discussing a Senior Mobile Developer role, frontend/full-stack
            collaboration, or product build? Reach out directly via email, WhatsApp, or the form below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left: Direct Channels */}
            <div className="md:col-span-5 space-y-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 text-left transition-colors hover:bg-[var(--bg-subtle)]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      Email (click to copy)
                    </p>
                    <p className="text-xs sm:text-sm font-medium truncate">
                      {personal.socials.email}
                    </p>
                  </div>
                </div>
                {copied ? (
                  <Check className="w-4 h-4 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
                )}
              </button>

              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors hover:bg-[var(--bg-subtle)]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Phone className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      WhatsApp
                    </p>
                    <p className="text-xs sm:text-sm font-medium">
                      {personal.phone}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
              </a>

              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors hover:bg-[var(--bg-subtle)]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <LinkedinIcon className="w-4 h-4 shrink-0 text-[#0a66c2]" />
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      LinkedIn
                    </p>
                    <p className="text-xs sm:text-sm font-medium truncate">
                      linkedin.com/in/hilmifauzi
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
              </a>

              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors hover:bg-[var(--bg-subtle)]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <GithubIcon className="w-4 h-4 shrink-0" />
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      GitHub
                    </p>
                    <p className="text-xs sm:text-sm font-medium truncate">
                      github.com/hilmifau
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
              </a>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Hilmi_Fauzi.pdf"
                className="w-full p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-colors hover:bg-[var(--bg-subtle)]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg-subtle)",
                }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FileText className="w-4 h-4 shrink-0" />
                  <div className="min-w-0">
                    <p
                      className="font-mono text-[11px]"
                      style={{ color: "var(--fg-muted)" }}
                    >
                      Curriculum Vitae
                    </p>
                    <p className="text-xs sm:text-sm font-semibold">
                      Download CV (PDF)
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
              </a>
            </div>

            {/* Right: Clean Message Form */}
            <div
              className="md:col-span-7 p-5 rounded-xl border"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-subtle)",
              }}
            >
              {submitted ? (
                <div className="h-full flex flex-col justify-center items-start space-y-3 py-6">
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono border"
                    style={{
                      color: "var(--accent)",
                      borderColor: "var(--border)",
                      backgroundColor: "var(--accent-soft)",
                    }}
                  >
                    ✓ Email draft ready
                  </div>
                  <h3 className="text-base font-semibold">
                    Your email client has been opened
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--fg-secondary)" }}
                  >
                    Your message to <strong>{personal.socials.email}</strong> is
                    pre-filled. Click Send in your email app, or use the button below
                    if it didn&apos;t open automatically.
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <a
                      href={lastMailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold"
                      style={{
                        backgroundColor: "var(--fg)",
                        color: "var(--bg)",
                      }}
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Open Email Draft</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({ name: "", email: "", subject: "", message: "" });
                      }}
                      className="px-4 py-2 rounded-lg border text-xs font-medium"
                      style={{
                        borderColor: "var(--border-strong)",
                        backgroundColor: "var(--bg)",
                      }}
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium mb-1.5"
                        style={{ color: "var(--fg-secondary)" }}
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-zinc-400/30"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg)",
                          color: "var(--fg)",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium mb-1.5"
                        style={{ color: "var(--fg-secondary)" }}
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-zinc-400/30"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg)",
                          color: "var(--fg)",
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: "var(--fg-secondary)" }}
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      placeholder="Interview Invitation / Project Collaboration"
                      className="w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-zinc-400/30"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg)",
                        color: "var(--fg)",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium mb-1.5"
                      style={{ color: "var(--fg-secondary)" }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Share role details, timeline, or project goals..."
                      className="w-full px-3 py-2 rounded-lg border text-sm outline-none resize-none focus:ring-2 focus:ring-zinc-400/30"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg)",
                        color: "var(--fg)",
                      }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                    style={{
                      backgroundColor: "var(--fg)",
                      color: "var(--bg)",
                    }}
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "Preparing email..." : "Send Message"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
