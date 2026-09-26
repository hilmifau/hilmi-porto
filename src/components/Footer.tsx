"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/Icons";
import { Mail, ArrowUp, Phone } from "lucide-react";

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const socials = [
    { href: personal.socials.github,   icon: <GithubIcon className="w-3.5 h-3.5" />,   label: "github" },
    { href: personal.socials.linkedin, icon: <LinkedinIcon className="w-3.5 h-3.5" />, label: "linkedin" },
    { href: `https://wa.me/${personal.phone.replace(/[^0-9]/g, "")}`, icon: <Phone className="w-3.5 h-3.5" />, label: "whatsapp" },
    { href: `mailto:${personal.socials.email}`, icon: <Mail className="w-3.5 h-3.5" />, label: "email" },
  ];

  return (
    <footer style={{ background: "#161b22", borderTop: "1px solid #30363d" }}>
      {/* Main footer area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          {/* Brand prompt */}
          <div style={{ fontFamily: "JetBrains Mono, monospace" }}>
            <a href="#" className="flex items-center gap-1 text-base mb-1 group">
              <span style={{ color: "#50fa7b" }} className="group-hover:glow-green transition-all">
                {personal.name.toLowerCase()}
              </span>
              <span style={{ color: "#6272a4" }}>@</span>
              <span style={{ color: "#8be9fd" }}>dev</span>
              <span style={{ color: "#6272a4" }}>:~$</span>
              <span className="term-cursor-line ml-1" />
            </a>
            <p className="text-sm" style={{ color: "#6272a4" }}>
              <span style={{ color: "#6272a4" }}>// </span>
              Senior Mobile Developer (Android Native &amp; React Native) · Bank BRI · Prudential · CIMB Niaga
            </p>
          </div>

          {/* Availability indicator */}
          <div
            className="availability-badge rounded px-3 py-1.5 text-xs flex items-center gap-2"
            style={{ fontFamily: "JetBrains Mono, monospace" }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping-slow absolute inline-flex h-full w-full rounded-full" style={{ background: "#50fa7b" }} />
              <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#50fa7b" }} />
            </span>
            <span style={{ color: "#50fa7b" }}>open_to_work: true</span>
          </div>

          {/* Socials + back to top */}
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                aria-label={s.label}
                className="p-2 rounded transition-colors"
                style={{
                  color: "#6272a4",
                  border: "1px solid #30363d",
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.color = "#50fa7b";
                  (e.currentTarget as HTMLElement).style.borderColor = "#50fa7b40";
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.color = "#6272a4";
                  (e.currentTarget as HTMLElement).style.borderColor = "#30363d";
                }}
              >
                {s.icon}
              </motion.a>
            ))}
            <div style={{ width: 1, height: 20, background: "#30363d", margin: "0 4px" }} />
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Back to top"
              className="p-2 rounded transition-colors"
              style={{
                color: "#6272a4",
                border: "1px solid #30363d",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.color = "#50fa7b";
                (e.currentTarget as HTMLElement).style.borderColor = "#50fa7b40";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.color = "#6272a4";
                (e.currentTarget as HTMLElement).style.borderColor = "#30363d";
              }}
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Bottom bar — terminal comment style */}
      <div style={{ borderTop: "1px solid #21262d" }}>
        <div
          className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
          style={{ fontFamily: "JetBrains Mono, monospace", color: "#6272a4" }}
        >
          <p>
            <span style={{ color: "#6272a4" }}>// </span>
            <span style={{ color: "#6272a4" }}>© {new Date().getFullYear()} {personal.fullName}. All rights reserved.</span>
          </p>
          <p>
            <span style={{ color: "#6272a4" }}>// Built with </span>
            <span style={{ color: "#8be9fd" }}>Next.js</span>
            <span style={{ color: "#6272a4" }}> · </span>
            <span style={{ color: "#bd93f9" }}>Tailwind</span>
            <span style={{ color: "#6272a4" }}> · </span>
            <span style={{ color: "#ffb86c" }}>Framer Motion</span>
            <span style={{ color: "#6272a4" }}> · </span>
            <span style={{ color: "#ff79c6" }}>JetBrains Mono</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
