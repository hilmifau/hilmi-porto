"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";

function AnimatedCounter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!isInView) return;
    const numericStr = value.replace(/[^0-9.]/g, "");
    const target = parseFloat(numericStr);
    if (isNaN(target)) { setDisplay(value); return; }
    const suffix = value.replace(/[0-9.]/g, "");
    const duration = 1600;
    const startTime = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(eased * target) + suffix);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return <span ref={ref}>{display}</span>;
}

const principles = [
  { key: "architecture", label: "clean_arch", value: "modular Clean Architecture & MVVM with Android Native (Kotlin) and React Native" },
  { key: "security",     label: "enterprise_sec", value: "banking-grade security: SSL Pinning, encrypted storage, and hardened network APIs" },
  { key: "crossplatform",label: "cross_platform", value: "native performance (Jetpack/XML) & pixel-perfect cross-platform mobile and web UI" },
];

export default function About() {
  const { personal, stats, education } = portfolioData;
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });

  const staggerItem = (i: number) => ({
    initial: { opacity: 0, x: -12 },
    animate: isInView ? { opacity: 1, x: 0 } : {},
    transition: { duration: 0.45, ease: "easeOut" as const, delay: i * 0.08 },
  });

  return (
    <section id="about" className="py-6 sm:py-8 relative" ref={sectionRef} style={{ background: "#0d1117" }}>
      {/* Section divider */}
      <div className="term-divider mb-0" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* ── Section header: file path prompt ── */}
        <motion.div {...staggerItem(0)} className="flex flex-wrap items-center justify-between gap-y-2 gap-x-3 py-3 text-xs" style={{ fontFamily: "JetBrains Mono, monospace", borderBottom: "1px solid #21262d" }}>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="prompt-user">guest</span>
            <span className="prompt-at">@</span>
            <span className="prompt-host">hilmi-dev</span>
            <span className="prompt-at">:</span>
            <span className="prompt-path">~</span>
            <span className="prompt-dollar">$</span>
            <span className="ml-1" style={{ color: "#cdd9e5" }}>cat</span>
            <span style={{ color: "#ffb86c" }}> ./about.md</span>
          </div>
          <span className="section-label shrink-0">// 01. about</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">

          {/* ── Left: Markdown-style bio & Education ── */}
          <div className="lg:col-span-7 space-y-6">

            {/* Markdown h1 */}
            <motion.div {...staggerItem(1)}>
              <p className="text-sm mb-3" style={{ color: "#6272a4" }}># About Me</p>
              <div className="terminal-window">
                <div className="terminal-titlebar">
                  <span className="terminal-dot terminal-dot-red" />
                  <span className="terminal-dot terminal-dot-yellow" />
                  <span className="terminal-dot terminal-dot-green" />
                  <span className="ml-3 text-xs" style={{ color: "#6272a4" }}>about.md</span>
                </div>
                <div className="terminal-body">
                  <p className="text-lg font-bold mb-3 glow-green" style={{ color: "#50fa7b" }}>
                    # {personal.fullName}
                  </p>
                  <p className="mb-4 text-base leading-relaxed" style={{ color: "#cdd9e5" }}>
                    {personal.bio}
                  </p>
                  <p className="text-base leading-relaxed" style={{ color: "#8a8a9a" }}>
                    Delivering mission-critical mobile and web applications across Tier-1 enterprise banking and financial services (Bank BRI, CIMB Niaga, and Prudential Syariah), collaborating with cross-functional Agile squads.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Principles as key-value pairs */}
            <motion.div {...staggerItem(2)}>
              <p className="text-sm mb-3" style={{ color: "#6272a4" }}># Engineering Standards</p>
              <div className="vscode-panel">
                <div className="vscode-panel-header">config.standards.json</div>
                <div className="p-4 text-base space-y-2" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <div style={{ color: "#6272a4" }}>{"{"}</div>
                  {principles.map((p, i) => (
                    <motion.div key={p.key} {...staggerItem(3 + i)} className="pl-4 flex gap-1 flex-wrap">
                      <span style={{ color: "#9cdcfe" }}>&quot;{p.label}&quot;</span>
                      <span style={{ color: "#cdd9e5" }}>:</span>
                      <span style={{ color: "#ce9178" }}>&quot;{p.value}&quot;</span>
                      {i < principles.length - 1 && <span style={{ color: "#cdd9e5" }}>,</span>}
                    </motion.div>
                  ))}
                  <div style={{ color: "#6272a4" }}>{"}"}</div>
                </div>
              </div>
            </motion.div>

            {/* Education log */}
            {education && (
              <motion.div {...staggerItem(3)}>
                <p className="text-sm mb-3" style={{ color: "#6272a4" }}># cat education.log</p>
                <div className="terminal-window">
                  <div className="terminal-titlebar">
                    <span className="terminal-dot terminal-dot-red" />
                    <span className="terminal-dot terminal-dot-yellow" />
                    <span className="terminal-dot terminal-dot-green" />
                    <span className="ml-3 text-xs" style={{ color: "#6272a4" }}>education.log</span>
                  </div>
                  <div className="terminal-body text-xs space-y-3" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                    {education.map((edu, idx) => (
                      <div key={idx} className="border-b border-[#21262d] pb-2.5 last:border-b-0 last:pb-0">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="font-bold text-[#50fa7b]">{edu.institution}</span>
                          <span className="text-[13px] text-[#6272a4]">{edu.period}</span>
                        </div>
                        <p className="text-[#8be9fd] mt-0.5">{edu.degree}</p>
                        {edu.description && (
                          <p className="text-[13px] text-[#8a8a9a] mt-1 leading-relaxed">
                            <span className="text-[#6272a4]">// </span>{edu.description}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

          </div>

          {/* ── Right: Neofetch-style stats + focus ── */}
          <div className="lg:col-span-5 space-y-5">

            {/* neofetch output */}
            <motion.div {...staggerItem(2)}>
              <p className="text-sm mb-3" style={{ color: "#6272a4" }}># neofetch</p>
              <div className="terminal-window">
                <div className="terminal-titlebar">
                  <span className="terminal-dot terminal-dot-red" />
                  <span className="terminal-dot terminal-dot-yellow" />
                  <span className="terminal-dot terminal-dot-green" />
                  <span className="ml-3 text-xs" style={{ color: "#6272a4" }}>stats</span>
                </div>
                <div className="terminal-body text-xs space-y-1.5">
                  <div>
                    <span style={{ color: "#50fa7b" }}>hilmi</span>
                    <span style={{ color: "#6272a4" }}>@</span>
                    <span style={{ color: "#8be9fd" }}>dev-machine</span>
                  </div>
                  <div style={{ color: "#30363d" }}>──────────────────</div>
                  {stats.map((stat, i) => (
                    <motion.div key={i} {...staggerItem(4 + i)} className="flex justify-between">
                      <span style={{ color: "#bd93f9" }}>{stat.label.toLowerCase().replace(/ /g, "_")}</span>
                      <span style={{ color: "#f1fa8c", fontWeight: 700 }}>
                        <AnimatedCounter value={stat.value} />
                      </span>
                    </motion.div>
                  ))}
                  <div style={{ color: "#30363d" }}>──────────────────</div>
                  <div className="flex justify-between">
                    <span style={{ color: "#bd93f9" }}>location</span>
                    <span style={{ color: "#ffb86c" }}>Tangerang Selatan 🇮🇩</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "#bd93f9" }}>status</span>
                    <span style={{ color: "#50fa7b" }}>● available</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "#bd93f9" }}>current_org</span>
                    <span style={{ color: "#8be9fd" }}>Bank BRI (PT Bank Rakyat Indonesia)</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "#bd93f9" }}>past_org</span>
                    <span style={{ color: "#cdd9e5" }}>Prudential Syariah &amp; CIMB Niaga</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "#bd93f9" }}>alumni</span>
                    <span style={{ color: "#ff79c6" }}>Hacktiv8, UI &amp; UNSRI</span>
                  </div>
                  <div style={{ color: "#30363d" }}>──────────────────</div>
                  {/* Color swatches */}
                  <div className="flex gap-1 pt-1">
                    {["#50fa7b","#8be9fd","#bd93f9","#ffb86c","#ff79c6","#f1fa8c","#ff5555","#cdd9e5"].map((c) => (
                      <span key={c} className="inline-block w-4 h-4 rounded-sm" style={{ background: c }} />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Current focus */}
            <motion.div {...staggerItem(6)}>
              <div className="vscode-panel text-xs">
                <div className="vscode-panel-header">
                  <span style={{ color: "#50fa7b" }}>▶</span> current_focus.log
                </div>
                <div className="p-4" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  <div className="mb-2" style={{ color: "#6272a4" }}>
                    <span style={{ color: "#6272a4" }}>// key competencies &amp; focus:</span>
                  </div>
                  {[
                    { label: "Android Native (Kotlin, Java, XML, Jetpack)", color: "#8be9fd" },
                    { label: "Cross-platform mobile (React Native, Redux Toolkit)", color: "#50fa7b" },
                    { label: "Clean MVVM Architecture & SSL Pinning Security", color: "#bd93f9" },
                    { label: "Full-Stack APIs (Node.js, Express, PostgreSQL)", color: "#ffb86c" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 mb-1">
                      <span style={{ color: "#50fa7b" }}>▸</span>
                      <span style={{ color: item.color }}>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Open-to-work */}
            <motion.div {...staggerItem(7)}>
              <div className="availability-badge rounded p-3 text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full" style={{ background: "#50fa7b" }} />
                    <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#50fa7b" }} />
                  </span>
                  <span style={{ color: "#50fa7b" }}>open_to_work: true</span>
                </div>
                <p className="mt-1 pl-4" style={{ color: "#6272a4" }}>
                  // full-time · hybrid · remote · consulting
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
