"use client";

import React, { useState } from "react";
import { portfolioData, Project } from "@/data/portfolioData";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Building2,
  Smartphone,
  Globe,
} from "lucide-react";

type FilterType = "All" | "Enterprise FinTech" | "Web & Full-Stack" | "Mobile App";

function CategoryIcon({ category }: { category: Project["category"] }) {
  if (category === "Enterprise FinTech") {
    return <Building2 className="w-4 h-4" />;
  }
  if (category === "Mobile App") {
    return <Smartphone className="w-4 h-4" />;
  }
  return <Globe className="w-4 h-4" />;
}

export default function BentoProjects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState<FilterType>("All");
  const [showAllProjects, setShowAllProjects] = useState(false);

  // Default expand featured projects so HR can scan key work immediately
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    projects.forEach((p) => {
      if (p.featured) initial[p.id] = true;
    });
    return initial;
  });

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProjects = projects.filter((p) =>
    filter === "All" ? true : p.category === filter
  );

  const visibleProjects =
    filter === "All" && !showAllProjects
      ? filteredProjects.slice(0, 7)
      : filteredProjects;

  const filters: FilterType[] = [
    "All",
    "Enterprise FinTech",
    "Web & Full-Stack",
    "Mobile App",
  ];

  return (
    <section id="projects">
      {/* Hatched separator */}
      <div className="hatched-band">
        <div className="editorial-col h-full" />
      </div>

      <div className="section-band">
        <div className="editorial-col">
          {/* Header & Filters */}
          <div className="p-6 sm:p-8 pb-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <div className="flex items-baseline gap-2.5">
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold tracking-tight">
                  Projects
                </h2>
                <span
                  className="font-mono text-xs"
                  style={{ color: "var(--fg-muted)" }}
                >
                  ( {projects.length} )
                </span>
              </div>
              <span
                className="font-mono text-xs"
                style={{ color: "var(--fg-muted)" }}
              >
                Enterprise &amp; Live Web Builds
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {filters.map((tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className="px-3 py-1.5 rounded-md text-xs font-medium border transition-colors"
                    style={{
                      backgroundColor: active ? "var(--fg)" : "var(--bg-subtle)",
                      color: active ? "var(--bg)" : "var(--fg-secondary)",
                      borderColor: active ? "var(--fg)" : "var(--border)",
                    }}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion Project List */}
          <div
            className="divide-y border-t"
            style={{ borderColor: "var(--border)" }}
          >
            {visibleProjects.map((project) => {
              const isOpen = !!expandedIds[project.id];

              return (
                <div
                  key={project.id}
                  className="transition-colors"
                  style={{ borderColor: "var(--border)" }}
                >
                  {/* Row Header */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleProject(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        toggleProject(project.id);
                      }
                    }}
                    className="px-6 sm:px-8 py-4 flex items-center justify-between gap-4 cursor-pointer hover:bg-[var(--bg-subtle)] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-10 h-10 rounded-lg border flex items-center justify-center shrink-0"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--bg-subtle)",
                          color: "var(--fg-secondary)",
                        }}
                      >
                        <CategoryIcon category={project.category} />
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm sm:text-base font-semibold tracking-tight truncate">
                            {project.title}
                          </h3>
                          {project.demoUrl && (
                            <span
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono border"
                              style={{
                                color: "var(--accent)",
                                borderColor: "var(--border)",
                                backgroundColor: "var(--accent-soft)",
                              }}
                            >
                              Live
                            </span>
                          )}
                        </div>
                        <p
                          className="text-xs font-mono truncate mt-0.5"
                          style={{ color: "var(--fg-muted)" }}
                        >
                          {[project.year, project.company || project.category, project.subtitle]
                            .filter(Boolean)
                            .join(" · ")}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border text-xs font-mono transition-colors hover:bg-[var(--bg-muted)]"
                          style={{
                            borderColor: "var(--border)",
                            color: "var(--fg)",
                            backgroundColor: "var(--bg)",
                          }}
                          title={`Open ${project.title}`}
                        >
                          <span className="hidden sm:inline">Visit</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}

                      <span
                        className="p-1.5 rounded-md"
                        style={{ color: "var(--fg-muted)" }}
                        aria-label={isOpen ? "Collapse details" : "Expand details"}
                      >
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </div>

                  {/* Expanded Content */}
                  {isOpen && (
                    <div
                      className="px-6 sm:px-8 pb-5 pt-1 space-y-3.5"
                      style={{ backgroundColor: "var(--bg-subtle)" }}
                    >
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--fg-secondary)" }}
                      >
                        {project.description}
                      </p>

                      {project.highlights && project.highlights.length > 0 && (
                        <ul
                          className="space-y-1.5 text-xs sm:text-[13px]"
                          style={{ color: "var(--fg-secondary)" }}
                        >
                          {project.highlights.map((hl, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span
                                className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0"
                                style={{ backgroundColor: "var(--accent)" }}
                              />
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-0.5 rounded-md border font-mono text-[11px]"
                              style={{
                                borderColor: "var(--border)",
                                backgroundColor: "var(--bg)",
                                color: "var(--fg-secondary)",
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium underline underline-offset-4"
                            style={{ color: "var(--fg)" }}
                          >
                            <span>
                              {project.demoUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                            </span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Show More / Less toggle */}
          {filter === "All" && filteredProjects.length > 7 && (
            <div
              className="px-6 sm:px-8 py-4 border-t text-center"
              style={{ borderColor: "var(--border)" }}
            >
              <button
                type="button"
                onClick={() => setShowAllProjects((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-mono transition-colors hover:bg-[var(--bg-subtle)]"
                style={{
                  borderColor: "var(--border-strong)",
                  color: "var(--fg)",
                }}
              >
                {showAllProjects
                  ? "Show fewer projects"
                  : `Show all ${filteredProjects.length} projects (+${filteredProjects.length - 7} more)`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
