"use client";

import React, { useState, useEffect, useMemo } from "react";
import { portfolioData } from "@/data/portfolioData";
import {
  Sun,
  Moon,
  Search,
  Menu,
  X,
  FileText,
  ExternalLink,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Stack", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const projects = portfolioData.projects
      .filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
      .slice(0, 6);

    const experiences = portfolioData.experiences.filter(
      (e) =>
        !q ||
        e.company.toLowerCase().includes(q) ||
        e.role.toLowerCase().includes(q) ||
        e.skills.some((s) => s.toLowerCase().includes(q))
    );

    return { projects, experiences };
  }, [query]);

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b backdrop-blur-md transition-colors"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg) 86%, transparent)",
          borderColor: "var(--border)",
        }}
      >
        <div className="editorial-col h-14 px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight whitespace-nowrap shrink-0"
            style={{ color: "var(--fg)" }}
          >
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: "var(--accent)" }}
              title="Open to Work"
            />
            <span>hilmi.dev</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-mono text-xs transition-opacity hover:opacity-100 opacity-70"
                style={{ color: "var(--fg)" }}
              >
                {link.name}
              </a>
            ))}
            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs transition-opacity hover:opacity-100 opacity-80"
              style={{ color: "var(--fg)" }}
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </nav>

          {/* Actions: Search, Theme Toggle, Mobile Menu */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-md border text-xs font-mono transition-colors hover:opacity-90"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-subtle)",
                color: "var(--fg-muted)",
              }}
              aria-label="Quick search"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline text-[11px]">Search</span>
              <kbd
                className="hidden sm:inline-block px-1 py-0.2 rounded text-[10px] border"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                }}
              >
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-md border transition-colors hover:opacity-80"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-subtle)",
                color: "var(--fg)",
              }}
              aria-label="Toggle color theme"
              title="Toggle light/dark mode"
            >
              <Sun className="w-4 h-4 hidden dark:block" />
              <Moon className="w-4 h-4 block dark:hidden" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-md border transition-colors"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--bg-subtle)",
                color: "var(--fg)",
              }}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            className="md:hidden border-t px-4 py-3 space-y-1"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--bg)",
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-sm font-medium transition-colors"
                style={{ color: "var(--fg)" }}
              >
                {link.name}
              </a>
            ))}
            <a
              href={portfolioData.personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium"
              style={{ color: "var(--fg)" }}
            >
              <FileText className="w-4 h-4" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        )}
      </header>

      {/* Command Palette / Quick Jump Modal for HR */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.55)" }}
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border shadow-2xl overflow-hidden"
            style={{
              backgroundColor: "var(--bg)",
              borderColor: "var(--border-strong)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="flex items-center gap-2.5 px-4 py-3 border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: "var(--fg-muted)" }} />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, companies (e.g. Kotlin, BRI, Next.js)..."
                className="w-full bg-transparent text-sm outline-none"
                style={{ color: "var(--fg)" }}
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-xs font-mono px-1.5 py-0.5 rounded border"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--fg-muted)",
                }}
              >
                ESC
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-3 space-y-4">
              {/* Quick Actions */}
              <div>
                <p
                  className="px-2 mb-1.5 font-mono text-[11px] uppercase tracking-wider"
                  style={{ color: "var(--fg-muted)" }}
                >
                  Quick Actions
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  <a
                    href={portfolioData.personal.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-medium transition-colors hover:opacity-80"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Open Resume / CV</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg border text-xs font-medium text-left transition-colors hover:opacity-80"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-subtle)",
                    }}
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copied ? "Email Copied!" : "Copy Email Address"}</span>
                  </button>
                </div>
              </div>

              {/* Matching Projects */}
              {searchResults.projects.length > 0 && (
                <div>
                  <p
                    className="px-2 mb-1.5 font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    Projects
                  </p>
                  <div className="space-y-1">
                    {searchResults.projects.map((p) => (
                      <a
                        key={p.id}
                        href={p.demoUrl || "#projects"}
                        target={p.demoUrl ? "_blank" : undefined}
                        rel={p.demoUrl ? "noopener noreferrer" : undefined}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors hover:bg-[var(--bg-muted)]"
                      >
                        <div className="min-w-0">
                          <p className="font-medium truncate">{p.title}</p>
                          <p
                            className="text-xs truncate"
                            style={{ color: "var(--fg-muted)" }}
                          >
                            {p.subtitle || p.category}
                          </p>
                        </div>
                        {p.demoUrl && (
                          <ExternalLink
                            className="w-3.5 h-3.5 shrink-0"
                            style={{ color: "var(--fg-muted)" }}
                          />
                        )}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Matching Experience */}
              {searchResults.experiences.length > 0 && (
                <div>
                  <p
                    className="px-2 mb-1.5 font-mono text-[11px] uppercase tracking-wider"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    Experience
                  </p>
                  <div className="space-y-1">
                    {searchResults.experiences.map((exp, idx) => (
                      <a
                        key={idx}
                        href="#experience"
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors hover:bg-[var(--bg-muted)]"
                      >
                        <div className="min-w-0">
                          <p className="font-medium truncate">{exp.company}</p>
                          <p
                            className="text-xs truncate"
                            style={{ color: "var(--fg-muted)" }}
                          >
                            {exp.role} · {exp.period}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
