"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { ArrowUp, Mail, Phone } from "lucide-react";

export default function Footer() {
  const { personal } = portfolioData;

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer>
      <div className="hatched-band">
        <div className="editorial-col h-full" />
      </div>

      <div className="editorial-col px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs font-semibold">
            {personal.fullName} · Senior Mobile Developer
          </p>
          <p
            className="font-mono text-xs mt-1"
            style={{ color: "var(--fg-muted)" }}
          >
            © {new Date().getFullYear()} · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={personal.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg border transition-colors hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg border transition-colors hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={personal.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="p-2 rounded-lg border transition-colors hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
          >
            <Phone className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personal.socials.email}`}
            aria-label="Email"
            className="p-2 rounded-lg border transition-colors hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="p-2 rounded-lg border transition-colors hover:bg-[var(--bg-subtle)]"
            style={{ borderColor: "var(--border)", color: "var(--fg-muted)" }}
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
