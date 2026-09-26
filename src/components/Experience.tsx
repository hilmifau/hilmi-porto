"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";

const commitHashes = ["d8b4e21", "f9b3a12", "c7d4e88", "a1f0b93"];

export default function Experience() {
  const { experiences } = portfolioData;
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });

  return (
    <section id="experience" className="py-6 sm:py-8 relative" ref={sectionRef} style={{ background: "#0d1117" }}>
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
            <span className="prompt-path">~/career</span>
            <span className="prompt-dollar">$</span>
            <span className="ml-1" style={{ color: "#cdd9e5" }}>git log</span>
            <span style={{ color: "#bd93f9" }}> --all</span>
            <span style={{ color: "#8be9fd" }}> --pretty=format:</span>
            <span style={{ color: "#ffb86c" }}>&quot;%h %s&quot;</span>
          </div>
          <span className="section-label shrink-0">// 04. experience</span>
        </motion.div>

        {/* Timeline entries */}
        <div className="mt-4 space-y-3.5">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, ease: "easeOut", delay: 0.2 + idx * 0.12 }}
            >
              <div
                className="terminal-window group"
                onMouseEnter={e => (e.currentTarget.style.borderColor = "#50fa7b40")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "#30363d")}
              >
                {/* Chrome */}
                <div className="terminal-titlebar justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="terminal-dot terminal-dot-red" />
                    <span className="terminal-dot terminal-dot-yellow" />
                    <span className="terminal-dot terminal-dot-green" />
                  </div>
                  <div className="flex items-center gap-2 text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                    <span className="git-hash">{commitHashes[idx % commitHashes.length]}</span>
                    <span style={{ color: "#30363d" }}>·</span>
                    <span style={{ color: "#6272a4" }}>{exp.period}</span>
                  </div>
                  <div>
                    {idx === 0 && (
                      <span
                        className="text-[12px] px-2 py-0.5 rounded"
                        style={{
                          color: "#50fa7b",
                          border: "1px solid rgba(80,250,123,0.3)",
                          background: "rgba(80,250,123,0.08)",
                          fontFamily: "JetBrains Mono, monospace",
                        }}
                      >
                        HEAD → main
                      </span>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="terminal-body text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                  {/* Commit header */}
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-1">
                      <span style={{ color: "#f1fa8c" }}>commit</span>
                      <span className="git-hash">{commitHashes[idx % commitHashes.length]}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ color: "#f1fa8c" }}>Author:</span>
                      <span style={{ color: "#50fa7b" }}>{exp.role}</span>
                      <span style={{ color: "#6272a4" }}>at</span>
                      <span style={{ color: "#8be9fd" }}>{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ color: "#f1fa8c" }}>Date:</span>
                      <span style={{ color: "#6272a4" }}>{exp.period}</span>
                      <span style={{ color: "#30363d" }}>·</span>
                      <span style={{ color: "#6272a4" }}>{exp.location}</span>
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid #21262d" }} className="pt-3 mb-3">
                    <p className="mb-2 font-semibold" style={{ color: "#cdd9e5" }}>
                      feat: {exp.role.toLowerCase()} @ {exp.company}
                    </p>

                    {/* Description as diff-style lines */}
                    <div className="space-y-1 ml-2">
                      {exp.description.map((desc, dIdx) => (
                        <div key={dIdx} className="flex gap-2">
                          <span className="git-add shrink-0">+</span>
                          <span style={{ color: "#8a8a9a" }}>{desc}</span>
                        </div>
                      ))}
                    </div>

                    {/* Key Enterprise Deliverables if any */}
                    {exp.projects && exp.projects.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-[#21262d]">
                        <p className="text-[13px] font-semibold text-[#8be9fd] mb-2">// Key In-App Deliverables:</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {exp.projects.map((proj, pIdx) => (
                            <div key={pIdx} className="p-2 rounded bg-[#0d1117]/80 border border-[#21262d]">
                              <span className="font-bold text-[#50fa7b] text-[13px]">{proj.name}</span>
                              <p className="text-[12px] text-[#8a8a9a] mt-0.5 leading-snug">{proj.desc}</p>
                              <span className="inline-block mt-1 text-[11px] text-[#bd93f9]">stack: {proj.tech}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: "1px solid #21262d" }}>
                    <span style={{ color: "#6272a4" }}>tags:</span>
                    {exp.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="px-2 py-0.5"
                        style={{
                          color: "#bd93f9",
                          border: "1px solid #bd93f920",
                          background: "rgba(189,147,249,0.06)",
                          borderRadius: "3px",
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* git log end indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.8 }}
            className="flex items-center gap-2 text-xs pl-2"
            style={{ color: "#6272a4", fontFamily: "JetBrains Mono, monospace" }}
          >
            <span>:</span>
            <span style={{ color: "#50fa7b" }}>q</span>
            <span>  # press q to exit git log</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
