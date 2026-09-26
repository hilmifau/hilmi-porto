"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";

const categoryMeta: Record<string, { key: string; color: string; version?: string }[]> = {
  "Mobile": [
    { key: "android-native",         color: "#8be9fd", version: "Kotlin/Java/XML" },
    { key: "react-native",           color: "#8be9fd", version: "^0.76.0" },
    { key: "flutter",                color: "#8be9fd", version: "^3.24.0" },
    { key: "expo",                   color: "#cdd9e5", version: "^52.0.0" },
    { key: "android-jetpack",        color: "#50fa7b", version: "androidx" },
    { key: "react-native-bridge",    color: "#ffb86c", version: "native-modules" },
    { key: "redux-toolkit",          color: "#bd93f9", version: "^2.2.0" },
    { key: "zustand",                color: "#ffb86c", version: "^4.5.0" },
  ],
  "Web & Front-End": [
    { key: "react.js",               color: "#8be9fd", version: "^19.0.0" },
    { key: "next.js",                color: "#cdd9e5", version: "^15.0.0" },
    { key: "vue.js",                 color: "#50fa7b", version: "^3.4.0" },
    { key: "typescript",             color: "#8be9fd", version: "^5.5.0" },
    { key: "javascript",             color: "#f1fa8c", version: "ES2024" },
    { key: "html5-css3",             color: "#ff79c6", version: "W3C" },
    { key: "tailwind-css",           color: "#8be9fd", version: "^4.0.0" },
    { key: "bootstrap",              color: "#bd93f9", version: "^5.3.0" },
    { key: "jquery-ajax",            color: "#6272a4", version: "^3.7.0" },
  ],
  "Back-End & Data": [
    { key: "node.js",                color: "#50fa7b", version: "^22.0.0" },
    { key: "express.js",             color: "#cdd9e5", version: "^4.21.0" },
    { key: "postgresql",             color: "#8be9fd", version: "^16.0.0" },
    { key: "mongodb",                color: "#50fa7b", version: "^7.0.0" },
    { key: "redis",                  color: "#ff5555", version: "^7.2.0" },
    { key: "graphql-apollo",         color: "#ff79c6", version: "^3.11.0" },
    { key: "supabase",               color: "#50fa7b", version: "^2.45.0" },
    { key: "prisma-orm",             color: "#bd93f9", version: "^5.19.0" },
    { key: "restful-apis",           color: "#f1fa8c", version: "spec" },
  ],
  "DevOps, Testing & Methods": [
    { key: "ssl-pinning",            color: "#50fa7b", version: "security" },
    { key: "clean-arch-mvvm",        color: "#8be9fd", version: "architecture" },
    { key: "git-github",             color: "#f1fa8c", version: "workflows" },
    { key: "docker",                 color: "#8be9fd", version: "containers" },
    { key: "jest-supertest",         color: "#50fa7b", version: "^29.7.0" },
    { key: "postman",                color: "#ffb86c", version: "api-testing" },
    { key: "ci-cd-automation",       color: "#bd93f9", version: "pipelines" },
    { key: "agile-scrum",            color: "#50fa7b", version: "methodology" },
  ],
};

const catColorMap: Record<string, string> = {
  "Mobile": "#8be9fd",
  "Web & Front-End": "#50fa7b",
  "Back-End & Data": "#f1fa8c",
  "DevOps, Testing & Methods": "#bd93f9",
};

// All tech for marquee
const allTechs = [
  "Kotlin", "Android Native", "React Native", "Java & XML", "Clean MVVM",
  "Android Jetpack", "React.js", "TypeScript", "Next.js", "Node.js", "Express.js",
  "Redux Toolkit", "SSL Pinning", "PostgreSQL", "MongoDB", "Supabase", "Prisma ORM",
  "Docker", "Jest", "CI/CD", "Git", "Agile Scrum",
];

export default function TechStack() {
  const { skillCategories } = portfolioData;
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.08 });

  return (
    <section id="skills" className="py-6 sm:py-8 relative" ref={sectionRef} style={{ background: "#0d1117" }}>
      <div className="term-divider" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-0">
        {/* Section prompt */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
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
            <span className="ml-1" style={{ color: "#cdd9e5" }}>cat</span>
            <span style={{ color: "#ffb86c" }}> ./package.json</span>
          </div>
          <span className="section-label shrink-0">// 02. skills</span>
        </motion.div>

        {/* Tech marquee */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="relative overflow-hidden py-2.5"
          style={{ borderBottom: "1px solid #21262d" }}
        >
          <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to right, #0d1117, transparent)" }} />
          <div className="absolute right-0 top-0 h-full w-20 z-10 pointer-events-none" style={{ background: "linear-gradient(to left, #0d1117, transparent)" }} />
          <div className="marquee-track gap-3">
            {[...allTechs, ...allTechs].map((tech, i) => (
              <span
                key={i}
                className="shrink-0 mx-1 px-3 py-1 text-xs whitespace-nowrap"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  color: "#6272a4",
                  border: "1px solid #21262d",
                  borderRadius: "3px",
                }}
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* package.json style */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-4"
        >
          <div className="terminal-window">
            <div className="terminal-titlebar">
              <span className="terminal-dot terminal-dot-red" />
              <span className="terminal-dot terminal-dot-yellow" />
              <span className="terminal-dot terminal-dot-green" />
              <span className="ml-3 text-xs" style={{ color: "#6272a4" }}>package.json — hilmi-dev</span>
            </div>
            <div className="terminal-body text-xs" style={{ fontFamily: "JetBrains Mono, monospace" }}>
              <div style={{ color: "#6272a4" }}>{"{"}</div>
              <div className="pl-4">
                <span style={{ color: "#9cdcfe" }}>&quot;name&quot;</span>
                <span style={{ color: "#cdd9e5" }}>: </span>
                <span style={{ color: "#ce9178" }}>&quot;hilmi-fauzi&quot;</span>
                <span style={{ color: "#cdd9e5" }}>,</span>
              </div>
              <div className="pl-4">
                <span style={{ color: "#9cdcfe" }}>&quot;version&quot;</span>
                <span style={{ color: "#cdd9e5" }}>: </span>
                <span style={{ color: "#b5cea8" }}>&quot;4.0.0&quot;</span>
                <span style={{ color: "#cdd9e5" }}>,</span>
              </div>
              <div className="pl-4 mb-3">
                <span style={{ color: "#9cdcfe" }}>&quot;description&quot;</span>
                <span style={{ color: "#cdd9e5" }}>: </span>
                <span style={{ color: "#ce9178" }}>&quot;Senior Mobile Developer | Android Native (Kotlin/Java) &amp; React Native — Tangerang Selatan, Indonesia&quot;</span>
                <span style={{ color: "#cdd9e5" }}>,</span>
              </div>

              {skillCategories.map((group, gi) => {
                const meta = categoryMeta[group.category] || [];
                const catColor = catColorMap[group.category] || "#cdd9e5";
                const sectionKey = group.category.toLowerCase().replace(/[^a-z]/g, "_");
                return (
                  <div key={gi} className="pl-4 mb-4">
                    <div>
                      <span style={{ color: "#9cdcfe" }}>&quot;{sectionKey}&quot;</span>
                      <span style={{ color: "#cdd9e5" }}>: {"{"}</span>
                      <span className="ml-2 text-[12px]" style={{ color: "#6272a4" }}>
                        // {group.category}
                      </span>
                    </div>
                    <div className="pl-4">
                      {group.skills.map((skill, si) => {
                        const m = meta[si] || { key: skill.name.toLowerCase(), color: "#cdd9e5", version: "*" };
                        return (
                          <motion.div
                            key={si}
                            initial={{ opacity: 0, x: -8 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ delay: 0.5 + gi * 0.1 + si * 0.04 }}
                            className="flex items-center gap-1 group cursor-default"
                          >
                            <span
                              className="transition-colors"
                              style={{ color: "#9cdcfe" }}
                              onMouseEnter={e => (e.currentTarget.style.color = catColor)}
                              onMouseLeave={e => (e.currentTarget.style.color = "#9cdcfe")}
                            >
                              &quot;{m.key}&quot;
                            </span>
                            <span style={{ color: "#cdd9e5" }}>: </span>
                            <span style={{ color: "#ce9178" }}>&quot;{m.version}&quot;</span>
                            {si < group.skills.length - 1 && <span style={{ color: "#cdd9e5" }}>,</span>}
                          </motion.div>
                        );
                      })}
                    </div>
                    <div style={{ color: "#cdd9e5" }}>{"}"}{gi < skillCategories.length - 1 && ","}</div>
                  </div>
                );
              })}

              <div style={{ color: "#6272a4" }}>{"}"}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
