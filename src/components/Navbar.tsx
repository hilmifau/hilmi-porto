"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "@/data/portfolioData";
import { ChevronRight, Menu, X } from "lucide-react";

const navLinks = [
  { name: "about.md",      href: "#about",      id: "about",      icon: "📄" },
  { name: "skills.json",   href: "#skills",     id: "skills",     icon: "📦" },
  { name: "projects/",     href: "#projects",   id: "projects",   icon: "📁" },
  { name: "experience.log",href: "#experience", id: "experience", icon: "📋" },
  { name: "contact.sh",    href: "#contact",    id: "contact",    icon: "📬" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
      const sections = navLinks.map((l) => document.getElementById(l.id)).filter(Boolean);
      const scrollPos = window.scrollY + 120;
      let current = "";
      for (const section of sections) {
        if (section && section.offsetTop <= scrollPos) current = section.id;
      }
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: "#1c1c1c",
        borderBottom: `1px solid ${isScrolled ? "#30363d" : "#2d2d2d"}`,
        boxShadow: isScrolled ? "0 4px 24px rgba(0,0,0,0.5)" : "none",
      }}
    >
      {/* VS Code Title Bar top strip */}
      <div
        className="flex items-center justify-between px-4 py-2"
        style={{ background: "#2d2d2d", borderBottom: "1px solid #1c1c1c" }}
      >
        {/* Traffic lights + Brand */}
        <div className="flex items-center gap-3">
          {/* macOS-style window dots */}
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="terminal-dot terminal-dot-red" />
            <span className="terminal-dot terminal-dot-yellow" />
            <span className="terminal-dot terminal-dot-green" />
          </div>
          <div className="w-px h-4 bg-[#404040] hidden sm:block" />
          <a
            href="#"
            className="flex items-center gap-1.5 text-xs"
            style={{ color: "#cdd9e5" }}
          >
            <span style={{ color: "#50fa7b" }}>▶</span>
            <span style={{ fontFamily: "JetBrains Mono, monospace" }}>
              <span style={{ color: "#50fa7b" }}>{portfolioData.personal.name.toLowerCase()}</span>
              <span style={{ color: "#6272a4" }}>@</span>
              <span style={{ color: "#8be9fd" }}>dev</span>
              <span style={{ color: "#6272a4" }}>:~$</span>
            </span>
          </a>
        </div>

        {/* Center: editor title */}
        <span className="text-xs hidden md:block" style={{ color: "#6272a4" }}>
          Portfolio — VS Code
        </span>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            id="navbar-cta"
            className="btn-terminal text-xs py-1.5 px-3"
          >
            <span style={{ color: "#6272a4" }}>$</span>
            <span> hire --me</span>
          </motion.a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-1.5 rounded transition-colors"
          style={{ color: "#cdd9e5" }}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <AnimatePresence mode="wait">
            {mobileMenuOpen ? (
              <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <X className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                <Menu className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* VS Code File Tabs */}
      <div
        className="hidden md:flex items-end overflow-x-auto"
        style={{ background: "#1c1c1c", borderBottom: "1px solid #2d2d2d" }}
      >
        {navLinks.map((link) => {
          const isActive = activeSection === link.id;
          return (
            <a
              key={link.name}
              href={link.href}
              className="relative flex items-center gap-1.5 px-4 py-2 text-xs whitespace-nowrap transition-all"
              style={{
                background: isActive ? "#0d1117" : "transparent",
                color: isActive ? "#cdd9e5" : "#6272a4",
                borderRight: "1px solid #2d2d2d",
                borderTop: isActive ? "1px solid #50fa7b" : "1px solid transparent",
                fontFamily: "JetBrains Mono, monospace",
              }}
            >
              <span className="text-[10px] opacity-60">{link.icon}</span>
              <span>{link.name}</span>
              {isActive && (
                <motion.span
                  layoutId="tab-indicator"
                  className="absolute top-0 left-0 right-0 h-px"
                  style={{ background: "#50fa7b" }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </a>
          );
        })}
        {/* Remaining space */}
        <div className="flex-1" style={{ borderBottom: "1px solid #2d2d2d" }} />
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            style={{ background: "#1c1c1c", borderBottom: "1px solid #30363d", overflow: "hidden" }}
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-2 px-3 py-2 rounded text-xs transition-colors"
                  style={{
                    color: activeSection === link.id ? "#50fa7b" : "#cdd9e5",
                    background: activeSection === link.id ? "rgba(80,250,123,0.08)" : "transparent",
                    fontFamily: "JetBrains Mono, monospace",
                  }}
                >
                  <ChevronRight className="w-3 h-3" style={{ color: "#6272a4" }} />
                  <span style={{ color: "#6272a4" }}>./</span>
                  <span>{link.name}</span>
                </motion.a>
              ))}
              <div className="pt-2 mt-2" style={{ borderTop: "1px solid #30363d" }}>
                <a
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-terminal-filled w-full flex items-center justify-center gap-2 text-xs py-2 rounded"
                  style={{ fontFamily: "JetBrains Mono, monospace" }}
                >
                  <span>$ hire --me</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
