"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/Icons";
import Image from "next/image";
import { Mail, FileText, ChevronDown, Phone } from "lucide-react";

/* ─── Typewriter hook for a sequence of lines ─── */
type Line = { prompt?: string; text: string; color?: string; delay?: number };

function useTerminalLines(lines: Line[], startDelay = 300) {
  const [visibleLines, setVisibleLines] = useState<{ line: Line; typed: string; done: boolean }[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [started, setStarted] = useState(false);

  const showAll = () => {
    setVisibleLines(lines.map(line => ({ line, typed: line.text, done: true })));
    setCurrentLine(lines.length);
  };

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (!started || currentLine >= lines.length) return;
    const line = lines[currentLine];
    const delay = line.delay ?? 0;

    if (charIdx === 0 && visibleLines.length <= currentLine) {
      const t = setTimeout(() => {
        setVisibleLines((prev) => [...prev, { line, typed: "", done: false }]);
      }, delay);
      return () => clearTimeout(t);
    }

    if (charIdx < line.text.length) {
      const speed = line.prompt ? 25 : 0;
      const t = setTimeout(() => {
        setVisibleLines((prev) =>
          prev.map((vl, i) =>
            i === currentLine
              ? { ...vl, typed: line.text.slice(0, charIdx + 1) }
              : vl
          )
        );
        setCharIdx((c) => c + 1);
      }, speed);
      return () => clearTimeout(t);
    } else {
      // Line done
      setVisibleLines((prev) =>
        prev.map((vl, i) => (i === currentLine ? { ...vl, done: true, typed: line.text } : vl))
      );
      const t = setTimeout(() => {
        setCurrentLine((c) => c + 1);
        setCharIdx(0);
      }, 100);
      return () => clearTimeout(t);
    }
  }, [started, currentLine, charIdx, lines, visibleLines.length]);

  const isFinished = currentLine >= lines.length;
  return { visibleLines, isFinished, activeLine: currentLine, showAll };
}

const termLines: Line[] = [
  { prompt: "guest@hilmi-dev:~$", text: " whoami",                                           color: "#cdd9e5", delay: 0 },
  { text: "Hilmi Fauzi — Senior Mobile Developer (Android Native & React Native)",           color: "#50fa7b", delay: 80 },
  { text: "",                                                                                 color: "", delay: 30 },
  { prompt: "guest@hilmi-dev:~$", text: " cat current-role.txt",                             color: "#cdd9e5", delay: 60 },
  { text: "● Mobile Developer @ PT Bank Rakyat Indonesia (Persero) Tbk (Feb 2026 - Present)", color: "#50fa7b", delay: 50 },
  { text: "● Ex Front End & Mobile Developer @ Prudential Syariah & CIMB Niaga",             color: "#8be9fd", delay: 30 },
  { text: "● Location: Tangerang Selatan, Indonesia (Available Remote / Hybrid)",            color: "#ffb86c", delay: 0 },
  { text: "",                                                                                 color: "", delay: 30 },
  { prompt: "guest@hilmi-dev:~$", text: " ls skills/ --key-competencies",                    color: "#cdd9e5", delay: 60 },
  { text: "Kotlin  Android-Native  React-Native  TypeScript  MVVM  Next.js  Node.js  Redux  SSL-Pinning", color: "#bd93f9", delay: 50 },
  { text: "",                                                                                 color: "", delay: 30 },
  { prompt: "guest@hilmi-dev:~$", text: " echo $ENTERPRISE_TRACK",                           color: "#cdd9e5", delay: 60 },
  { text: "Bank BRI (BRILink & BRISpot)  |  Prudential DPAS  |  CIMB Junior Indie  |  Graponka  |  PO Nari", color: "#f1fa8c", delay: 50 },
  { text: "",                                                                                 color: "", delay: 30 },
  { prompt: "guest@hilmi-dev:~$", text: " _",                                                 color: "#cdd9e5", delay: 100 },
];

export default function Hero() {
  const { personal } = portfolioData;
  const { visibleLines, isFinished, activeLine, showAll } = useTerminalLines(termLines, 300);
  const containerRef = useRef<HTMLDivElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(personal.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  // Subtle parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set((e.clientX - rect.left - rect.width / 2) * 0.02);
      mouseY.set((e.clientY - rect.top - rect.height / 2) * 0.02);
    }
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-16 overflow-hidden"
      style={{ background: "#0d1117" }}
    >
      {/* Subtle grid */}
      <div className="absolute inset-0 grid-pattern opacity-40 pointer-events-none" aria-hidden="true" />

      {/* Ambient glow – very subtle */}
      <motion.div
        className="absolute w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{
          x: springX,
          y: springY,
          background: "radial-gradient(ellipse, rgba(80,250,123,0.04) 0%, transparent 70%)",
          top: "30%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl mx-auto px-4 sm:px-6">

        {/* Profile Card Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6 text-center sm:text-left"
        >
          <div className="relative shrink-0">
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-2 border-[#50fa7b]/50 shadow-lg shadow-[#50fa7b]/10 bg-[#161b22]">
              <Image
                src="/profile.jpg"
                alt="Hilmi Fauzi"
                width={96}
                height={96}
                className="w-full h-full object-cover object-top"
                priority
              />
            </div>
            <span
              className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#50fa7b] ring-2 ring-[#0d1117]"
              title="Open to work"
            />
          </div>
          <div>
            <div className="inline-flex items-center gap-2 text-xs mb-1" style={{ color: "#6272a4", fontFamily: "JetBrains Mono, monospace" }}>
              <span style={{ color: "#50fa7b" }}>●</span>
              <span>hilmi-dev — zsh — 80×24</span>
              <span className="text-[#30363d]">|</span>
              <span className="text-[#ffb86c]">📍 Tangerang Selatan</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#cdd9e5]" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Hilmi Fauzi
            </h1>
            <p className="text-sm sm:text-base text-[#50fa7b] font-medium" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Senior Mobile Developer | Android Native &amp; React Native
            </p>
            <p className="text-[13px] text-[#8a8a9a] mt-0.5" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              Bank BRI · Ex-Prudential Syariah · Ex-CIMB NIAGA · Hacktiv8 Alum
            </p>
          </div>
        </motion.div>

        {/* ─── Terminal Window ─── */}
        <motion.div
          className="terminal-window cursor-pointer"
          initial={{ opacity: 0, scale: 0.97, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          onClick={showAll}
          title="Klik untuk tampilkan semua baris terminal"
        >
          {/* Chrome bar */}
          <div className="terminal-titlebar justify-between">
            <div className="flex items-center gap-1.5">
              <span className="terminal-dot terminal-dot-red" />
              <span className="terminal-dot terminal-dot-yellow" />
              <span className="terminal-dot terminal-dot-green" />
              <span className="ml-2 text-xs hidden sm:inline" style={{ color: "#6272a4", fontFamily: "JetBrains Mono, monospace" }}>
                guest@hilmi-dev: ~
              </span>
            </div>
            {!isFinished && (
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); showAll(); }}
                className="text-[13px] px-2 py-0.5 rounded transition-colors hover:bg-[#30363d]"
                style={{ color: "#8be9fd", fontFamily: "JetBrains Mono, monospace" }}
                title="Lewati animasi ketik"
              >
                ▶▶ skip typing
              </button>
            )}
          </div>

          {/* Terminal body */}
          <div className="terminal-body min-h-[300px]">
            {visibleLines.map((vl, i) => (
              <div key={i} className="flex items-start leading-relaxed flex-wrap">
                {vl.line.prompt ? (
                  <>
                    {/* Prompt */}
                    <span className="shrink-0 mr-1">
                      <span className="prompt-user">guest</span>
                      <span className="prompt-at">@</span>
                      <span className="prompt-host">hilmi-dev</span>
                      <span className="prompt-at">:</span>
                      <span className="prompt-path">~</span>
                      <span className="prompt-dollar">$</span>
                    </span>
                    {/* Typed command */}
                    <span style={{ color: vl.line.color || "#cdd9e5" }} className="break-words">
                      {vl.typed}
                      {/* Blinking cursor on active line */}
                      {i === activeLine && !vl.done && (
                        <span className="term-cursor" style={{ display: "inline-block" }} />
                      )}
                    </span>
                  </>
                ) : vl.line.text === "" ? (
                  <span>&nbsp;</span>
                ) : (
                  <span style={{ color: vl.line.color || "#cdd9e5", paddingLeft: "0" }} className="break-words">
                    {i === activeLine && !vl.done ? vl.typed : vl.line.text}
                  </span>
                )}
              </div>
            ))}

            {/* Final blinking cursor after all done */}
            {isFinished && (
              <div className="flex items-center mt-1">
                <span>
                  <span className="prompt-user">guest</span>
                  <span className="prompt-at">@</span>
                  <span className="prompt-host">hilmi-dev</span>
                  <span className="prompt-at">:</span>
                  <span className="prompt-path">~</span>
                  <span className="prompt-dollar">$</span>
                </span>
                <span className="term-cursor ml-1" />
              </div>
            )}
          </div>
        </motion.div>

        {/* ─── Recruiter Fast-Track (Projects, Stack & Contact in < 5s) ─── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 rounded-lg p-3 sm:p-4 text-xs"
          style={{
            background: "rgba(22, 27, 34, 0.85)",
            border: "1px solid #30363d",
            boxShadow: "0 8px 32px rgba(0,0,0,0.37)",
          }}
        >
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2" style={{ borderBottom: "1px solid #21262d" }}>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full" style={{ background: "#50fa7b" }} />
                <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#50fa7b" }} />
              </span>
              <span className="font-bold" style={{ color: "#50fa7b", fontFamily: "JetBrains Mono, monospace" }}>
                ⚡ RECRUITER FAST-TRACK
              </span>
              <span className="text-[12px] hidden sm:inline" style={{ color: "#6272a4" }}>
                — Info penting dalam &lt; 5 detik:
              </span>
            </div>
            <span className="text-[12px] px-2 py-0.5 rounded" style={{ background: "rgba(80,250,123,0.08)", color: "#50fa7b", border: "1px solid rgba(80,250,123,0.2)" }}>
              ● Open to Work
            </span>
          </div>

          {/* 3 Columns: 1. Proyek, 2. Tech Stack, 3. Kontak */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            
            {/* 1. Proyek */}
            <a
              href="#projects"
              className="p-3 rounded transition-all group flex flex-col justify-between"
              style={{
                background: "rgba(13, 17, 23, 0.7)",
                border: "1px solid #21262d",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "#50fa7b60")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "#21262d")}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <span style={{ color: "#bd93f9", fontWeight: 700 }}>// 01. PROYEK</span>
                  <span className="text-[12px] px-1.5 py-0.2 rounded" style={{ background: "rgba(80,250,123,0.1)", color: "#50fa7b", border: "1px solid rgba(80,250,123,0.2)" }}>
                    Enterprise & Apps
                  </span>
                </div>
                <p className="font-bold text-sm" style={{ color: "#cdd9e5" }}>
                  Bank BRI, Prudential &amp; CIMB
                </p>
                <p className="text-[13px] mt-1 line-clamp-2" style={{ color: "#8a8a9a" }}>
                  BRILink Mobile (1M+ Agents), DPAS Microsite, Junior Indie, Graponka, PO Nari
                </p>
              </div>
              <div className="mt-2 text-[13px] font-semibold flex items-center gap-1 group-hover:underline" style={{ color: "#50fa7b", fontFamily: "JetBrains Mono, monospace" }}>
                <span>$ ls projects/ →</span>
              </div>
            </a>

            {/* 2. Tech Stack */}
            <a
              href="#skills"
              className="p-3 rounded transition-all group flex flex-col justify-between"
              style={{
                background: "rgba(13, 17, 23, 0.7)",
                border: "1px solid #21262d",
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = "#8be9fd60")}
              onMouseLeave={e => (e.currentTarget.style.borderColor = "#21262d")}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <span style={{ color: "#8be9fd", fontWeight: 700 }}>// 02. TECH STACK</span>
                  <span className="text-[12px] px-1.5 py-0.2 rounded" style={{ background: "rgba(139,233,253,0.1)", color: "#8be9fd", border: "1px solid rgba(139,233,253,0.2)" }}>
                    Core Stack
                  </span>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {["Kotlin", "Android Native", "React Native", "TypeScript", "Clean MVVM", "Next.js", "Node.js", "SSL Pinning"].map((tech) => (
                    <span
                      key={tech}
                      className="text-[12px] px-1.5 py-0.5 rounded"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        color: "#cdd9e5",
                        border: "1px solid #30363d",
                        fontFamily: "JetBrains Mono, monospace",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-2 text-[13px] font-semibold flex items-center gap-1 group-hover:underline" style={{ color: "#8be9fd", fontFamily: "JetBrains Mono, monospace" }}>
                <span>$ cat skills.json →</span>
              </div>
            </a>

            {/* 3. Kontak Cepat */}
            <div
              className="p-3 rounded transition-all flex flex-col justify-between"
              style={{
                background: "rgba(13, 17, 23, 0.7)",
                border: "1px solid #21262d",
              }}
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-1" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <span style={{ color: "#ffb86c", fontWeight: 700 }}>// 03. KONTAK</span>
                  <span className="text-[12px] px-1.5 py-0.2 rounded" style={{ background: "rgba(255,184,108,0.1)", color: "#ffb86c", border: "1px solid rgba(255,184,108,0.2)" }}>
                    &lt; 24h reply
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full text-left flex items-center justify-between text-[13px] px-2 py-1 rounded transition-colors mt-1"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid #30363d",
                    color: "#50fa7b",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                  title="Klik untuk salin email"
                >
                  <span className="truncate">{personal.socials.email}</span>
                  <span className="text-[12px] shrink-0 ml-1" style={{ color: copiedEmail ? "#50fa7b" : "#6272a4" }}>
                    {copiedEmail ? "✓ Disalin!" : "📋 Salin"}
                  </span>
                </button>
              </div>
              <div className="mt-2 flex items-center justify-between text-[13px]" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                <a
                  href={`https://wa.me/${personal.phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline flex items-center gap-1"
                  style={{ color: "#50fa7b" }}
                >
                  <span>WhatsApp ↗</span>
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                  style={{ color: "#8be9fd" }}
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

          </div>
        </motion.div>

        {/* ─── CTA Buttons ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-6"
        >
          <a
            href="#projects"
            id="hero-view-projects"
            className="btn-terminal-filled flex items-center gap-2 px-5 py-2.5 rounded text-base font-bold"
          >
            <span style={{ color: "#0d1117", opacity: 0.7 }}>$</span>
            <span>ls projects/ (Semua Proyek)</span>
          </a>

          <a
            href="#contact"
            id="hero-contact-cta"
            className="btn-terminal flex items-center gap-2 px-5 py-2.5 rounded text-base"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>./hire-me.sh (Kirim Pesan)</span>
          </a>

          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="CV_Hilmi_Fauzi.pdf"
            id="hero-resume"
            className="flex items-center gap-2 px-4 py-2.5 rounded text-base transition-colors"
            style={{
              color: "#50fa7b",
              border: "1px solid rgba(80,250,123,0.3)",
              background: "rgba(80,250,123,0.05)",
              fontFamily: "JetBrains Mono, monospace",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#50fa7b"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(80,250,123,0.3)"; }}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>cat cv.pdf (Download CV)</span>
          </a>
        </motion.div>

        {/* ─── Social Links ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="flex items-center justify-center gap-4 mt-6"
        >
          <span className="text-xs" style={{ color: "#6272a4" }}># contact & links:</span>
          {[
            { href: personal.socials.github,   icon: <GithubIcon className="w-4 h-4" />,   label: "GitHub" },
            { href: personal.socials.linkedin, icon: <LinkedinIcon className="w-4 h-4" />, label: "LinkedIn" },
            { href: `mailto:${personal.socials.email}`, icon: <Mail className="w-4 h-4" />, label: "Email" },
            { href: `https://wa.me/${personal.phone.replace(/[^0-9]/g, "")}`, icon: <Phone className="w-4 h-4" />, label: "WhatsApp" },
          ].map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={s.label}
              whileHover={{ scale: 1.15, y: -2 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded transition-colors"
              style={{ color: "#6272a4", border: "1px solid #30363d" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#50fa7b"; (e.currentTarget as HTMLElement).style.borderColor = "#50fa7b40"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#6272a4"; (e.currentTarget as HTMLElement).style.borderColor = "#30363d"; }}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="flex flex-col items-center gap-1 mt-12 text-xs"
          style={{ color: "#6272a4", fontFamily: "JetBrains Mono, monospace" }}
        >
          <span># scroll-down</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
