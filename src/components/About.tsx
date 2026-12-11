"use client";

import React from "react";

export default function About() {
  return (
    <section id="about">
      {/* Hatched separator */}
      <div className="hatched-band">
        <div className="editorial-col h-full" />
      </div>

      <div className="section-band">
        <div className="editorial-col p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight">
              About
            </h2>
            <span
              className="font-mono text-xs"
              style={{ color: "var(--fg-muted)" }}
            >
              Mobile &amp; Full-Stack Engineer
            </span>
          </div>

          <ul
            className="space-y-4 text-sm sm:text-[15px] leading-relaxed"
            style={{ color: "var(--fg-secondary)" }}
          >
            <li className="flex items-start gap-3">
              <span
                className="mt-2 w-1.5 h-1.5 shrink-0"
                style={{ backgroundColor: "var(--fg-muted)" }}
                aria-hidden="true"
              />
              <span>
                I&apos;m <strong style={{ color: "var(--fg)" }}>Hilmi Fauzi</strong>,
                a Senior Mobile Developer with{" "}
                <strong style={{ color: "var(--fg)" }}>5+ years of experience</strong>{" "}
                building high-reliability banking and financial products at{" "}
                <a
                  href="#experience"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#2563eb",
                  }}
                >
                  Bank BRI
                </a>
                ,{" "}
                <a
                  href="#experience"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#dc2626",
                  }}
                >
                  Prudential Syariah
                </a>
                , and{" "}
                <a
                  href="#experience"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#d97706",
                  }}
                >
                  CIMB Niaga
                </a>
                .
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span
                className="mt-2 w-1.5 h-1.5 shrink-0"
                style={{ backgroundColor: "var(--fg-muted)" }}
                aria-hidden="true"
              />
              <span>
                Beyond enterprise Android Native (Kotlin/XML) and React Native apps,
                I design and ship full-stack web products — recently launching{" "}
                <a
                  href="https://tom-express.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#16a34a",
                  }}
                >
                  TOM Express
                </a>
                ,{" "}
                <a
                  href="https://waliproperty.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#ea580c",
                  }}
                >
                  Wali Property
                </a>
                ,{" "}
                <a
                  href="https://abonburungofficialstore.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#0891b2",
                  }}
                >
                  Abon Burung Official Store
                </a>
                , and{" "}
                <a
                  href="https://vip-undangan-app.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline font-medium"
                  style={{
                    color: "var(--fg)",
                    textDecorationColor: "#7c3aed",
                  }}
                >
                  VIP Gate &amp; Seating
                </a>
                .
              </span>
            </li>

            <li className="flex items-start gap-3">
              <span
                className="mt-2 w-1.5 h-1.5 shrink-0"
                style={{ backgroundColor: "var(--fg-muted)" }}
                aria-hidden="true"
              />
              <span>
                Focused on Clean MVVM architecture, banking-grade SSL Pinning security,
                and intuitive UX. Currently open to{" "}
                <strong style={{ color: "var(--fg)" }}>
                  full-time Senior Mobile / Frontend roles
                </strong>{" "}
                (Remote or Hybrid) as well as end-to-end product engineering.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
