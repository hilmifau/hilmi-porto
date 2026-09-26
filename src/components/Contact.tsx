"use client";

import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/Icons";
import { Copy, Check, Mail, Send, Phone, ExternalLink } from "lucide-react";

export default function Contact() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [lastMailtoUrl, setLastMailtoUrl] = useState("");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const emailSubject = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject || "Contact from Portfolio"} - ${formData.name}`
    );
    const emailBody = encodeURIComponent(
      `Halo Hilmi,\n\nNama: ${formData.name}\nEmail Pengirim: ${formData.email}\nSubjek: ${formData.subject}\n\nPesan:\n${formData.message}\n\n---\nDikirim melalui Formulir Portofolio hilmi-porto`
    );
    const mailtoUrl = `mailto:${personal.socials.email}?subject=${emailSubject}&body=${emailBody}`;
    setLastMailtoUrl(mailtoUrl);

    // Subtle delay for terminal typing UX
    await new Promise((r) => setTimeout(r, 600));

    // Auto-open email client with pre-filled content
    window.location.href = mailtoUrl;

    setIsSubmitting(false);
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    background: "transparent",
    border: "none",
    borderBottom: "1px solid #30363d",
    color: "#50fa7b",
    fontFamily: "JetBrains Mono, monospace",
    fontSize: "12px",
    outline: "none",
    width: "100%",
    padding: "4px 0 4px 4px",
    caretColor: "#50fa7b",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-6 sm:py-8 relative" ref={sectionRef} style={{ background: "#0d1117" }}>
      <div className="term-divider" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section prompt */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-y-2 gap-x-3 py-3 text-xs"
          style={{ fontFamily: "JetBrains Mono, monospace", borderBottom: "1px solid #21262d" }}
        >
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="prompt-user">guest</span>
            <span className="prompt-at">@</span>
            <span className="prompt-host">hilmi-dev</span>
            <span className="prompt-at">:</span>
            <span className="prompt-path">~</span>
            <span className="prompt-dollar">$</span>
            <span className="ml-1" style={{ color: "#cdd9e5" }}>./contact.sh</span>
            <span style={{ color: "#bd93f9" }}> --interactive</span>
          </div>
          <span className="section-label shrink-0">// 05. contact</span>
        </motion.div>

        {/* Script output header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.25 }}
          className="py-2.5 space-y-1 text-xs"
          style={{ fontFamily: "JetBrains Mono, monospace", borderBottom: "1px solid #21262d" }}
        >
          <p style={{ color: "#50fa7b" }}>[INFO] Starting contact.sh v2.6.0</p>
          <p style={{ color: "#6272a4" }}>[INFO] Author: {personal.fullName} &lt;{personal.socials.email}&gt;</p>
          <p style={{ color: "#6272a4" }}>[INFO] Timezone: UTC+7 (Tangerang Selatan / Jakarta, WIB)</p>
          <p style={{ color: "#8be9fd" }}>[INFO] Phone/WA: {personal.phone}</p>
          <p style={{ color: "#ffb86c" }}>[WARN] Response guaranteed within 24 hours</p>
          <p style={{ color: "#50fa7b" }}>[OK]   Status: ● AVAILABLE for new projects</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-4">

          {/* ── Left: Quick Info ── */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.45 }}
          >
            {/* Direct email */}
            <div className="terminal-window">
              <div className="terminal-titlebar">
                <span className="terminal-dot terminal-dot-red" />
                <span className="terminal-dot terminal-dot-yellow" />
                <span className="terminal-dot terminal-dot-green" />
                <span className="ml-3 text-xs" style={{ color: "#6272a4" }}>quick-contact</span>
              </div>
              <div className="terminal-body text-xs space-y-3" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                <div>
                  <span style={{ color: "#6272a4" }}># copy email to clipboard</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-between p-2.5 rounded group transition-all"
                  style={{
                    border: "1px solid #30363d",
                    background: "rgba(255,255,255,0.02)",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "#50fa7b40")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "#30363d")}
                >
                  <div className="flex items-center gap-2 overflow-hidden">
                    <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: "#50fa7b" }} />
                    <span className="truncate" style={{ color: "#8be9fd" }}>{personal.socials.email}</span>
                  </div>
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                        <Check className="w-3.5 h-3.5" style={{ color: "#50fa7b" }} />
                      </motion.div>
                    ) : (
                      <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }}>
                        <Copy className="w-3.5 h-3.5" style={{ color: "#6272a4" }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
                <AnimatePresence>
                  {copied && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      style={{ color: "#50fa7b" }}
                    >
                      ✓ email copied to clipboard
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Social links */}
                <div style={{ borderTop: "1px solid #21262d", paddingTop: "12px" }}>
                  <p className="mb-3" style={{ color: "#6272a4" }}># contact &amp; social channels</p>
                  <div className="space-y-2">
                    {[
                      { href: personal.socials.github,   icon: <GithubIcon className="w-3.5 h-3.5" />,   label: "github",   display: "github.com/hilmifau" },
                      { href: personal.socials.linkedin, icon: <LinkedinIcon className="w-3.5 h-3.5" />, label: "linkedin", display: "linkedin.com/in/hilmifauzi" },
                      { href: `https://wa.me/${personal.phone.replace(/[^0-9]/g, "")}`, icon: <Phone className="w-3.5 h-3.5" />, label: "whatsapp", display: "+62 858-3268-7037" },
                      { href: "https://mhstudio.my.id/", icon: <ExternalLink className="w-3.5 h-3.5" />, label: "studio", display: "mhstudio.my.id" },
                    ].map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 transition-colors group/link text-[11px]"
                        style={{ color: "#6272a4" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#50fa7b")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#6272a4")}
                      >
                        <span style={{ color: "#bd93f9" }}>open</span>
                        <span style={{ color: "#8be9fd" }}>{s.label}:</span>
                        <span style={{ color: "#ffb86c" }}>{s.display}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Availability */}
                <div style={{ borderTop: "1px solid #21262d", paddingTop: "12px" }}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full" style={{ background: "#50fa7b" }} />
                      <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#50fa7b" }} />
                    </span>
                    <span style={{ color: "#50fa7b" }}>open_to_work: true</span>
                  </div>
                  <p style={{ color: "#6272a4" }}>freelance · full-time · consulting</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Right: Terminal Form ── */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.45, duration: 0.45 }}
          >
            <div className="terminal-window h-full">
              <div className="terminal-titlebar">
                <span className="terminal-dot terminal-dot-red" />
                <span className="terminal-dot terminal-dot-yellow" />
                <span className="terminal-dot terminal-dot-green" />
                <span className="ml-3 text-xs" style={{ color: "#6272a4" }}>send-message.sh — interactive mode</span>
              </div>

              <div className="terminal-body">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-xs space-y-2.5"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      <p style={{ color: "#50fa7b" }}>[OK] Menyiapkan draf email...</p>
                      <p style={{ color: "#50fa7b" }}>[OK] Aplikasi email Anda telah dibuka ✓</p>
                      <p style={{ color: "#8be9fd" }}>[INFO] Tujuan: {personal.socials.email}</p>
                      <p style={{ color: "#cdd9e5" }}>
                        [INFO] Aplikasi email Anda otomatis terbuka dengan isi pesan yang telah Anda ketik. Silakan klik &quot;Send&quot; pada aplikasi email Anda.
                      </p>

                      <div className="pt-2 pb-1 border-t border-[#21262d]">
                        <p style={{ color: "#6272a4" }} className="mb-2">
                          # Jika aplikasi email belum terbuka otomatis:
                        </p>
                        <a
                          href={lastMailtoUrl}
                          className="btn-terminal inline-flex items-center gap-1.5 py-1.5 px-3 text-xs"
                          style={{ color: "#50fa7b" }}
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>$ buka-draf-email-sekarang ↗</span>
                        </a>
                      </div>

                      <div className="flex items-center gap-2 mt-4">
                        <span className="prompt-user">guest</span>
                        <span className="prompt-at">@</span>
                        <span className="prompt-host">hilmi-dev</span>
                        <span className="prompt-dollar">$</span>
                        <span className="term-cursor" />
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", email: "", subject: "", message: "" });
                        }}
                        className="mt-2 btn-terminal text-xs py-1.5 px-3"
                      >
                        $ kirim pesan baru (reset form)
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="space-y-4 text-xs"
                      style={{ fontFamily: "JetBrains Mono, monospace" }}
                    >
                      <p style={{ color: "#6272a4" }}># Fill in the fields below and press [ENTER] to send</p>

                      {/* Name */}
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="prompt-user">guest</span>
                          <span className="prompt-at">@</span>
                          <span className="prompt-host">hilmi-dev</span>
                          <span className="prompt-dollar">$</span>
                          <span className="ml-1" style={{ color: "#cdd9e5" }}>read</span>
                          <span style={{ color: "#8be9fd" }}> NAME</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 ml-2">
                          <span style={{ color: "#6272a4" }}>›</span>
                          <input
                            type="text"
                            id="contact-name"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Your full name..."
                            style={inputStyle}
                            onFocus={e => (e.target.style.borderBottomColor = "#50fa7b")}
                            onBlur={e => (e.target.style.borderBottomColor = "#30363d")}
                          />
                        </div>
                      </div>

                      {/* Email */}
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="prompt-user">guest</span>
                          <span className="prompt-at">@</span>
                          <span className="prompt-host">hilmi-dev</span>
                          <span className="prompt-dollar">$</span>
                          <span className="ml-1" style={{ color: "#cdd9e5" }}>read</span>
                          <span style={{ color: "#8be9fd" }}> EMAIL</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 ml-2">
                          <span style={{ color: "#6272a4" }}>›</span>
                          <input
                            type="email"
                            id="contact-email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="your@email.com"
                            style={inputStyle}
                            onFocus={e => (e.target.style.borderBottomColor = "#50fa7b")}
                            onBlur={e => (e.target.style.borderBottomColor = "#30363d")}
                          />
                        </div>
                      </div>

                      {/* Subject */}
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="prompt-user">guest</span>
                          <span className="prompt-at">@</span>
                          <span className="prompt-host">hilmi-dev</span>
                          <span className="prompt-dollar">$</span>
                          <span className="ml-1" style={{ color: "#cdd9e5" }}>read</span>
                          <span style={{ color: "#8be9fd" }}> SUBJECT</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 ml-2">
                          <span style={{ color: "#6272a4" }}>›</span>
                          <input
                            type="text"
                            id="contact-subject"
                            required
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            placeholder="Project Inquiry / Job Opportunity..."
                            style={inputStyle}
                            onFocus={e => (e.target.style.borderBottomColor = "#50fa7b")}
                            onBlur={e => (e.target.style.borderBottomColor = "#30363d")}
                          />
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <div className="flex items-center gap-1">
                          <span className="prompt-user">guest</span>
                          <span className="prompt-at">@</span>
                          <span className="prompt-host">hilmi-dev</span>
                          <span className="prompt-dollar">$</span>
                          <span className="ml-1" style={{ color: "#cdd9e5" }}>cat &gt;&gt;</span>
                          <span style={{ color: "#ffb86c" }}> message.txt</span>
                        </div>
                        <div className="mt-1 ml-2">
                          <div className="flex gap-2">
                            <span style={{ color: "#6272a4" }}>›</span>
                            <textarea
                              id="contact-message"
                              rows={4}
                              required
                              value={formData.message}
                              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                              placeholder="Tell me about your project, timeline, or idea..."
                              style={{
                                ...inputStyle,
                                resize: "none",
                                lineHeight: "1.6",
                              }}
                              onFocus={e => (e.target.style.borderBottomColor = "#50fa7b")}
                              onBlur={e => (e.target.style.borderBottomColor = "#30363d")}
                            />
                          </div>
                          <p style={{ color: "#6272a4" }} className="mt-1">
                            # press Ctrl+D to finish
                          </p>
                        </div>
                      </div>

                      {/* Submit */}
                      <motion.button
                        type="submit"
                        disabled={isSubmitting}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        id="contact-submit-btn"
                        className="btn-terminal-filled w-full flex items-center justify-center gap-2 py-2.5 rounded text-xs disabled:opacity-40"
                      >
                        <AnimatePresence mode="wait">
                          {isSubmitting ? (
                            <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                              <motion.span
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                style={{ display: "inline-block", width: 12, height: 12, border: "2px solid #0d111780", borderTopColor: "#0d1117", borderRadius: "50%" }}
                              />
                              Sending message...
                            </motion.span>
                          ) : (
                            <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
                              <Send className="w-3.5 h-3.5" />
                              $ send-message --now
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
