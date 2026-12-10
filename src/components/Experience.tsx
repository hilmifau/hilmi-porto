"use client";

import React, { useState } from "react";
import { portfolioData } from "@/data/portfolioData";
import { ChevronDown, ChevronUp, MapPin, Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  const { experiences, education } = portfolioData;

  // Default expand top 3 enterprise engineering roles for HR clarity
  const [expanded, setExpanded] = useState<Record<number, boolean>>({
    0: true,
    1: true,
    2: true,
    3: false,
  });

  const toggle = (idx: number) => {
    setExpanded((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <>
      <section id="experience">
        {/* Hatched separator */}
        <div className="hatched-band">
          <div className="editorial-col h-full" />
        </div>

        <div className="section-band">
          <div className="editorial-col">
            {/* Header */}
            <div className="p-6 sm:p-8 pb-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight">
                  Experience
                </h2>
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  4+ Years · Enterprise Banking &amp; FinTech
                </span>
              </div>
            </div>

            {/* Experience List */}
            <div
              className="divide-y border-t"
              style={{ borderColor: "var(--border)" }}
            >
              {experiences.map((exp, idx) => {
                const isOpen = !!expanded[idx];

                return (
                  <div
                    key={idx}
                    className="p-6 sm:p-8 space-y-3"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {/* Company & Status Row */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => toggle(idx)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggle(idx);
                        }
                      }}
                      className="flex items-start justify-between gap-4 cursor-pointer group"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <div
                          className="mt-0.5 w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--bg-subtle)",
                            color: "var(--fg-secondary)",
                          }}
                        >
                          <Briefcase className="w-4 h-4" />
                        </div>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-semibold tracking-tight group-hover:underline underline-offset-4">
                              {exp.company}
                            </h3>
                            {exp.current && (
                              <span
                                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-mono border"
                                style={{
                                  borderColor: "var(--border)",
                                  backgroundColor: "var(--bg-subtle)",
                                  color: "var(--accent-blue)",
                                }}
                              >
                                <span
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ backgroundColor: "var(--accent-blue)" }}
                                />
                                Current
                              </span>
                            )}
                          </div>

                          <p
                            className="text-sm font-medium mt-0.5"
                            style={{ color: "var(--fg-secondary)" }}
                          >
                            {exp.role}
                          </p>

                          <div
                            className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono mt-1"
                            style={{ color: "var(--fg-muted)" }}
                          >
                            <span>{exp.period}</span>
                            {exp.duration && !exp.current && (
                              <>
                                <span>·</span>
                                <span>{exp.duration}</span>
                              </>
                            )}
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </span>
                          </div>
                        </div>
                      </div>

                      <span
                        className="p-1.5 rounded-md shrink-0"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>

                    {/* Expanded Details */}
                    {isOpen && (
                      <div className="pl-0 sm:pl-12 pt-2 space-y-4">
                        <ul
                          className="space-y-2 text-sm leading-relaxed"
                          style={{ color: "var(--fg-secondary)" }}
                        >
                          {exp.description.map((desc, dIdx) => (
                            <li key={dIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: "var(--fg-muted)" }}
                              />
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>

                        {exp.projects && exp.projects.length > 0 && (
                          <div className="space-y-2">
                            <p
                              className="font-mono text-xs"
                              style={{ color: "var(--fg-muted)" }}
                            >
                              Key Deliverables
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {exp.projects.map((proj, pIdx) => (
                                <div
                                  key={pIdx}
                                  className="p-3 rounded-lg border"
                                  style={{
                                    borderColor: "var(--border)",
                                    backgroundColor: "var(--bg-subtle)",
                                  }}
                                >
                                  <p className="text-xs font-semibold">
                                    {proj.name}
                                  </p>
                                  <p
                                    className="text-xs mt-1 leading-relaxed"
                                    style={{ color: "var(--fg-secondary)" }}
                                  >
                                    {proj.desc}
                                  </p>
                                  <p
                                    className="font-mono text-[11px] mt-1.5"
                                    style={{ color: "var(--fg-muted)" }}
                                  >
                                    {proj.tech}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2.5 py-0.5 rounded-md border font-mono text-[11px]"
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
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education">
        <div className="hatched-band">
          <div className="editorial-col h-full" />
        </div>

        <div className="section-band">
          <div className="editorial-col">
            <div className="p-6 sm:p-8 pb-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight">
                  Education
                </h2>
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  Academic &amp; Bootcamp Credentials
                </span>
              </div>
            </div>

            <div
              className="divide-y border-t"
              style={{ borderColor: "var(--border)" }}
            >
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="px-6 sm:px-8 py-5 flex items-start gap-3.5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div
                    className="mt-0.5 w-9 h-9 rounded-lg border flex items-center justify-center shrink-0"
                    style={{
                      borderColor: "var(--border)",
                      backgroundColor: "var(--bg-subtle)",
                      color: "var(--fg-secondary)",
                    }}
                  >
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-semibold">
                        {edu.institution}
                      </h3>
                      <span
                        className="font-mono text-xs"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {edu.period}
                      </span>
                    </div>
                    <p
                      className="text-sm font-medium mt-0.5"
                      style={{ color: "var(--fg-secondary)" }}
                    >
                      {edu.degree}
                      {edu.status && (
                        <span
                          className="ml-2 font-mono text-xs"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          · {edu.status}
                        </span>
                      )}
                    </p>
                    {edu.description && (
                      <p
                        className="text-xs sm:text-[13px] mt-1.5 leading-relaxed"
                        style={{ color: "var(--fg-muted)" }}
                      >
                        {edu.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
