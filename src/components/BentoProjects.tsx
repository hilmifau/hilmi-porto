"use client";

import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData, Project } from "@/data/portfolioData";
import { ExternalLink, CheckCircle } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

const gitHashes = [
  "e8a1f2c",
  "b3d9e4a",
  "c5a2e8d",
  "f7b3c91",
  "a1c7e92",
  "d4f2a80",
  "b9e3d15",
  "7c2f8a4",
  "6d3e1a9",
  "4f8b2c0",
];

const gitBranches = [
  "feat/brilink-bri",
  "feat/graponka-app",
  "feat/office-app",
  "feat/po-nari-mobile",
  "feat/dpas-prudential",
  "feat/cimb-banking",
  "feat/pos-platform",
  "feat/alert-me-apps",
  "feat/ubl-showcase",
  "feat/mhstudio-wedding",
];

type FilterType = "ALL" | "ENTERPRISE" | "MOBILE" | "WEB";

export default function BentoProjects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<FilterType>("ALL");
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });

  const filteredProjects = projects.filter((p) => {
    if (filter === "ALL") return true;
    if (filter === "ENTERPRISE") return p.category.toLowerCase().includes("enterprise") || p.category.toLowerCase().includes("fintech") || !!p.company;
    if (filter === "MOBILE") return p.category.toLowerCase().includes("mobile") || p.tags.includes("React Native") || p.tags.includes("Android Native");
    if (filter === "WEB") return p.category.toLowerCase().includes("web") || p.tags.includes("Next.js") || p.tags.includes("WordPress") || p.tags.includes("React.js");
    return true;
  });

  return (
    <section id="projects" className="py-6 sm:py-8 relative" ref={sectionRef} style={{ background: "#0d1117" }}>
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
            <span className="prompt-path">~/projects</span>
            <span className="prompt-dollar">$</span>
            <span className="ml-1" style={{ color: "#cdd9e5" }}>git log</span>
            <span style={{ color: "#bd93f9" }}> --oneline</span>
            <span style={{ color: "#8be9fd" }}> --graph</span>
          </div>
          <span className="section-label shrink-0">// 03. projects</span>
        </motion.div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2 py-3 border-b border-[#21262d] text-xs font-mono">
          <span className="text-[#6272a4] mr-1">$ filter --category:</span>
          {(["ALL", "ENTERPRISE", "MOBILE", "WEB"] as FilterType[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className="px-2.5 py-1 rounded transition-all"
              style={{
                background: filter === tab ? "rgba(80,250,123,0.12)" : "rgba(255,255,255,0.02)",
                color: filter === tab ? "#50fa7b" : "#6272a4",
                border: filter === tab ? "1px solid #50fa7b50" : "1px solid #21262d",
              }}
            >
              [{tab === "ALL" ? `ALL (${projects.length})` : tab}]
            </button>
          ))}
        </div>

        {/* git log one-liner overview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="py-2.5 text-xs space-y-1 overflow-x-auto"
          style={{ fontFamily: "JetBrains Mono, monospace", borderBottom: "1px solid #21262d" }}
        >
          {filteredProjects.slice(0, 4).map((p, i) => (
            <div key={p.id} className="flex items-center gap-3 min-w-max sm:min-w-0">
              <span style={{ color: "#6272a4" }}>*</span>
              <span className="git-hash shrink-0">{gitHashes[i % gitHashes.length]}</span>
              <span style={{ color: "#ff79c6" }} className="shrink-0">({gitBranches[i % gitBranches.length]})</span>
              <span style={{ color: "#cdd9e5" }}>feat: add {p.title.toLowerCase()}</span>
            </div>
          ))}
        </motion.div>

        {/* Project cards as terminal windows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {filteredProjects.map((project, index) => {
            const hash = gitHashes[index % gitHashes.length];
            const branch = gitBranches[index % gitBranches.length];

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 + index * 0.08 }}
                className={`${project.bentoSpan?.includes("md:col-span-2") ? "md:col-span-2" : ""}`}
              >
                <div
                  className="terminal-window h-full group transition-all duration-300 flex flex-col"
                  style={{ cursor: "default" }}
                  onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#50fa7b40")}
                  onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#30363d")}
                >
                  {/* Terminal chrome with branch info */}
                  <div className="terminal-titlebar justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="terminal-dot terminal-dot-red" />
                      <span className="terminal-dot terminal-dot-yellow" />
                      <span className="terminal-dot terminal-dot-green" />
                    </div>
                    <div className="flex items-center gap-2 text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                      <span style={{ color: "#50fa7b" }}>⎇</span>
                      <span style={{ color: "#bd93f9" }}>{branch}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`GitHub: ${project.title}`}
                          className="p-1 rounded transition-colors"
                          style={{ color: "#6272a4" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#cdd9e5")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#6272a4")}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Demo: ${project.title}`}
                          className="p-1 rounded transition-colors"
                          style={{ color: "#6272a4" }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = "#50fa7b")}
                          onMouseLeave={(e) => (e.currentTarget.style.color = "#6272a4")}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="terminal-body flex flex-col flex-1">
                    {/* Commit & category badges */}
                    <div className="flex items-center gap-2 mb-2 text-xs flex-wrap" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                      <span className="git-hash">{hash}</span>
                      <span style={{ color: "#30363d" }}>|</span>
                      <span
                        style={{
                          color: "#ff79c6",
                          border: "1px solid rgba(255,121,198,0.25)",
                          background: "rgba(255,121,198,0.08)",
                          padding: "1px 6px",
                          borderRadius: 3,
                        }}
                        className="text-[12px]"
                      >
                        {project.category}
                      </span>
                      {project.company && (
                        <span
                          style={{
                            color: "#50fa7b",
                            border: "1px solid rgba(80,250,123,0.25)",
                            background: "rgba(80,250,123,0.08)",
                            padding: "1px 6px",
                            borderRadius: 3,
                          }}
                          className="text-[12px]"
                        >
                          🏢 {project.company}
                        </span>
                      )}
                    </div>

                    {/* Title & subtitle */}
                    <div>
                      <p
                        className="text-base font-bold glitch-text group-hover:glow-green transition-colors"
                        data-text={project.title}
                        style={{ color: "#50fa7b", fontFamily: "JetBrains Mono, monospace" }}
                      >
                        {project.title}
                      </p>
                      {project.subtitle && (
                        <p className="text-[13px] text-[#8be9fd] mb-2 font-mono">
                          {project.subtitle}
                        </p>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-sm leading-relaxed mb-3 flex-1" style={{ color: "#8a8a9a" }}>
                      <span style={{ color: "#6272a4" }}>// </span>
                      {project.description}
                    </p>

                    {/* Key Highlights if any */}
                    {project.highlights && project.highlights.length > 0 && (
                      <div className="mb-3 space-y-1 text-[13px]" style={{ fontFamily: "JetBrains Mono, monospace" }}>
                        {project.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-1.5 text-[#cdd9e5]">
                            <span className="text-[#50fa7b] shrink-0">+</span>
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Demo button if demo link is present */}
                    {project.demoUrl && (
                      <div className="mb-3">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-[#50fa7b] hover:underline font-mono"
                        >
                          <span>$ curl -I {project.demoUrl.replace("https://", "")} ↗</span>
                        </a>
                      </div>
                    )}

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-3" style={{ borderTop: "1px solid #21262d" }}>
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[13px] px-2 py-0.5"
                          style={{
                            fontFamily: "JetBrains Mono, monospace",
                            color: "#bd93f9",
                            border: "1px solid #bd93f920",
                            background: "rgba(189,147,249,0.06)",
                            borderRadius: "3px",
                          }}
                        >
                          #{tag.toLowerCase()}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
