"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";

export default function TechStack() {
  const { skillCategories } = portfolioData;

  return (
    <section id="skills">
      {/* Hatched separator */}
      <div className="hatched-band">
        <div className="editorial-col h-full" />
      </div>

      <div className="section-band">
        <div className="editorial-col p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight">
              Stack
            </h2>
            <span
              className="font-mono text-xs"
              style={{ color: "var(--fg-muted)" }}
            >
              Core Technologies &amp; Architecture
            </span>
          </div>

          <div
            className="rounded-xl border overflow-hidden divide-y"
            style={{
              borderColor: "var(--border)",
            }}
          >
            {skillCategories.map((group) => (
              <div
                key={group.index}
                className="grid grid-cols-1 sm:grid-cols-12"
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="sm:col-span-4 px-4 py-3.5 sm:py-4 flex items-center gap-2.5 border-b sm:border-b-0 sm:border-r"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--bg-subtle)",
                  }}
                >
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--fg-muted)" }}
                  >
                    {group.index}
                  </span>
                  <span className="text-sm font-medium">{group.category}</span>
                </div>

                <div className="sm:col-span-8 px-4 py-3.5 sm:py-4 flex flex-wrap gap-2 items-center">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full border text-xs font-medium"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--bg-subtle)",
                        color: "var(--fg-secondary)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
