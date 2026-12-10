"use client";

import React, { useState } from "react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import {
  FileText,
  Mail,
  Phone,
  Copy,
  Check,
  ArrowUpRight,
  MapPin,
} from "lucide-react";

export default function Hero() {
  const { personal, stats } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.socials.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="top">
      {/* 1. Split Hero Banner (Quick Recruiter Summary + Portrait) */}
      <div className="section-band">
        <div className="editorial-col grid grid-cols-1 sm:grid-cols-12">
          {/* Left: Dot-grid Executive Triage */}
          <div
            className="sm:col-span-7 dot-grid p-6 sm:p-7 flex flex-col justify-between gap-5 border-b sm:border-b-0 sm:border-r"
            style={{ borderColor: "var(--border)" }}
          >
            <div className="space-y-3">
              <div
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-xs font-medium"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                  color: "var(--fg-secondary)",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                <span>{personal.status.text} · Remote / Hybrid</span>
              </div>

              <p
                className="text-sm sm:text-[15px] leading-relaxed"
                style={{ color: "var(--fg-secondary)" }}
              >
                <strong style={{ color: "var(--fg)" }}>4+ years</strong> delivering
                mission-critical mobile &amp; web applications across{" "}
                <strong style={{ color: "var(--fg)" }}>Bank BRI</strong>,{" "}
                <strong style={{ color: "var(--fg)" }}>Prudential Syariah</strong>, and{" "}
                <strong style={{ color: "var(--fg)" }}>CIMB Niaga</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="CV_Hilmi_Fauzi.pdf"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90"
                style={{
                  backgroundColor: "var(--fg)",
                  color: "var(--bg)",
                }}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Download CV</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors hover:bg-[var(--bg-muted)]"
                style={{
                  borderColor: "var(--border-strong)",
                  backgroundColor: "var(--bg)",
                  color: "var(--fg)",
                }}
              >
                <span>View Projects</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium transition-colors hover:bg-[var(--bg-muted)]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--bg)",
                  color: "var(--fg-secondary)",
                }}
              >
                <span>Get in touch</span>
              </a>
            </div>
          </div>

          {/* Right: Portrait Frame */}
          <div
            className="sm:col-span-5 p-5 flex flex-col items-center justify-center gap-2.5"
            style={{ backgroundColor: "var(--bg-subtle)" }}
          >
            <div
              className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-xl overflow-hidden border"
              style={{ borderColor: "var(--border-strong)" }}
            >
              <Image
                src={personal.avatar}
                alt={personal.fullName}
                fill
                sizes="(max-width: 640px) 144px, 160px"
                className="object-cover object-top"
                priority
              />
            </div>
            <div
              className="inline-flex items-center gap-1.5 text-xs font-mono"
              style={{ color: "var(--fg-muted)" }}
            >
              <MapPin className="w-3 h-3" />
              <span>{personal.location}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Identity & 3x2 Quick-Contact Tiles */}
      <div className="section-band">
        <div className="editorial-col grid grid-cols-1 sm:grid-cols-12 items-stretch">
          {/* Identity */}
          <div
            className="sm:col-span-8 p-6 sm:p-7 flex flex-col justify-between gap-4 border-b sm:border-b-0 sm:border-r"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <p
                className="font-mono text-xs mb-1"
                style={{ color: "var(--fg-muted)" }}
              >
                Hey, I&apos;m
              </p>
              <h1 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight leading-none">
                {personal.fullName}
              </h1>
              <p
                className="text-sm sm:text-base font-medium mt-2"
                style={{ color: "var(--fg-secondary)" }}
              >
                {personal.role} —{" "}
                <span style={{ color: "var(--fg-muted)" }}>
                  {personal.subRole}
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-xs transition-opacity hover:opacity-80"
                style={{ color: "var(--fg-secondary)" }}
                title="Copy email address"
              >
                <span>{personal.socials.email}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3.5 h-3.5" style={{ color: "var(--fg-muted)" }} />
                )}
              </button>

              <a
                href={`mailto:${personal.socials.email}`}
                className="font-mono text-xs underline underline-offset-4"
                style={{ color: "var(--fg)" }}
              >
                Send email ↗
              </a>
            </div>
          </div>

          {/* 3x2 Quick-Action Tile Grid (inspired by obuseklearns.dev) */}
          <div
            className="sm:col-span-4 p-5 flex items-center justify-center"
            style={{ backgroundColor: "var(--bg-subtle)" }}
          >
            <div className="grid grid-cols-3 gap-2.5 w-full max-w-[200px]">
              <a
                href={personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                title="GitHub"
                className="aspect-square rounded-xl flex items-center justify-center border transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "#18181b",
                  color: "#ffffff",
                  borderColor: "var(--border)",
                }}
              >
                <GithubIcon className="w-5 h-5" />
              </a>

              <a
                href={personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="aspect-square rounded-xl flex items-center justify-center transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#0a66c2", color: "#ffffff" }}
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>

              <a
                href={personal.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="aspect-square rounded-xl flex items-center justify-center transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#16a34a", color: "#ffffff" }}
              >
                <Phone className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${personal.socials.email}`}
                aria-label="Email"
                title="Email"
                className="aspect-square rounded-xl flex items-center justify-center transition-transform hover:-translate-y-0.5"
                style={{ backgroundColor: "#2563eb", color: "#ffffff" }}
              >
                <Mail className="w-5 h-5" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy Email"
                title="Copy Email"
                className="aspect-square rounded-xl flex items-center justify-center border transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--bg)",
                  color: "var(--fg)",
                  borderColor: "var(--border-strong)",
                }}
              >
                {copiedEmail ? (
                  <Check className="w-5 h-5 text-emerald-500" />
                ) : (
                  <Copy className="w-5 h-5" />
                )}
              </button>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Resume PDF"
                title="Resume (PDF)"
                className="aspect-square rounded-xl flex items-center justify-center border transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: "var(--fg)",
                  color: "var(--bg)",
                  borderColor: "var(--border)",
                }}
              >
                <FileText className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Key Impact Metrics Strip */}
      <div className="section-band">
        <div
          className="editorial-col grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x"
          style={{ borderColor: "var(--border)" }}
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="px-5 py-4 flex flex-col gap-0.5"
              style={{ borderColor: "var(--border)" }}
            >
              <span className="text-xl sm:text-2xl font-bold tracking-tight">
                {stat.value}
              </span>
              <span
                className="text-xs font-mono"
                style={{ color: "var(--fg-muted)" }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
