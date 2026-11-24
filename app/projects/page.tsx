
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  ArrowLeft,
  List,
  Grid2X2,
} from "lucide-react";

import { projects } from "@/data/projects";

type ViewMode = "list" | "grid";

export default function ProjectsPage() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  return (
    <main className="min-h-screen overflow-hidden bg-transparent text-primary">
      {/* HEADER */}
      <section className="px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32 md:px-10 lg:px-16 lg:pb-32 lg:pt-36">
        <div className="mx-auto w-full max-w-[1600px]">
          <Link
            href="/"
            className="group mb-12 inline-flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-primary sm:mb-16 sm:text-[10px] sm:tracking-[0.25em] lg:mb-20"
          >
            <ArrowLeft
              size={14}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back Home
          </Link>

          <div className="flex items-center justify-between gap-4 border-b border-border pb-4 sm:pb-5">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted sm:text-[10px] sm:tracking-[0.3em]">
              Project Archive
            </span>

            <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-muted sm:text-[10px] sm:tracking-[0.3em]">
              {projects.length.toString().padStart(2, "0")} Projects
            </span>
          </div>

          <div className="mt-8 overflow-hidden sm:mt-10">
            <h1 className="whitespace-nowrap text-[17vw] font-semibold leading-[0.85] tracking-[-0.1em] text-primary sm:text-[14vw] sm:leading-[0.78] lg:text-[10vw]">
              PROJECTS
            </h1>
          </div>

          <p className="mt-6 max-w-xl text-xs leading-6 text-[#1f1e1f]/65 sm:mt-7 sm:text-sm sm:leading-7 lg:text-base">
            A collection of web projects, concepts, and digital experiences
            exploring modern interface design, responsive development, and
            thoughtful interaction.
          </p>
        </div>
      </section>

      {/* PROJECT SECTION */}
      <section className="px-5 pb-20 sm:px-8 sm:pb-28 md:px-10 lg:px-16 lg:pb-40">
        <div className="mx-auto w-full max-w-[1600px]">

          {/* VIEW CONTROLS - TABLET AND DESKTOP ONLY */}
          <div className="mb-5 hidden items-center justify-between sm:mb-6 sm:flex">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted sm:text-[10px] sm:tracking-[0.25em]">
              Browse Projects
            </span>

            <div className="flex items-center gap-1 rounded-full border border-border p-1">
              <button
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${viewMode === "list"
                  ? "bg-accent text-primary"
                  : "text-muted hover:text-primary"
                  }`}
              >
                <List size={16} strokeWidth={1.5} />
              </button>

              <button
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${viewMode === "grid"
                  ? "bg-accent text-primary"
                  : "text-muted hover:text-primary"
                  }`}
              >
                <Grid2X2 size={16} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* MOBILE LIST VIEW + DESKTOP LIST VIEW */}
          <div className={`${viewMode === "list" ? "block" : "block sm:hidden"}`}>
            <div className="border-t border-border">
              {projects.map((project) => {
                const isHovered = hoveredProject === project.slug;
                const isDimmed =
                  hoveredProject !== null && !isHovered;

                return (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    onMouseEnter={() => setHoveredProject(project.slug)}
                    onMouseLeave={() => setHoveredProject(null)}
                    className={[
                      "group relative block border-b border-border py-7",
                      "transition-[filter,opacity] duration-500 ease-out",
                      "sm:py-9 lg:py-12",
                      isDimmed
                        ? "lg:blur-[1.5px] lg:opacity-35"
                        : "blur-0 opacity-100",
                    ].join(" ")}
                  >
                    {/* META */}
                    <div className="mb-4 flex items-center justify-between gap-3 sm:mb-5">
                      <span className="min-w-0 truncate font-mono text-[9px] uppercase tracking-[0.16em] text-[#1f1e1f]/65 sm:text-[10px] sm:tracking-[0.28em]">
                        {project.number} / {project.category}
                      </span>

                      <span className="shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-[#1f1e1f]/65 sm:text-[10px] sm:tracking-[0.28em]">
                        {project.year}
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="relative flex flex-col gap-5 sm:gap-6 lg:grid lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 xl:gap-16">
                      <div className="min-w-0">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6 lg:gap-8">

                          {/* PROJECT THUMBNAIL */}
                          <div className="relative w-full shrink-0 sm:mt-1 sm:w-36 md:w-44 lg:w-48 xl:w-56">
                            <div className="absolute -right-1.5 -top-1.5 h-full w-full rounded-sm border border-accent/30 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />

                            <div className="relative aspect-[16/9] overflow-hidden rounded-sm border border-border bg-[#e8e6e3] sm:aspect-[4/3]">
                              {project.thumbnail ? (
                                <Image
                                  src={project.thumbnail}
                                  alt={`${project.title} project preview`}
                                  fill
                                  sizes="(max-width: 639px) 100vw, (max-width: 767px) 144px, (max-width: 1023px) 176px, (max-width: 1279px) 192px, 224px"
                                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                />
                              ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                                  <span className="font-mono text-xl font-semibold tracking-tight text-black/50 sm:text-2xl">
                                    {project.number}
                                  </span>
                                  <span className="px-3 text-center text-xs font-semibold text-black/60 sm:text-sm">
                                    {project.title}
                                  </span>
                                </div>
                              )}

                              {/* PROJECT NUMBER */}
                              <div className="absolute left-2 top-2 sm:left-3 sm:top-3">
                                <span className="font-mono text-lg font-semibold tracking-tighter text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)] sm:text-2xl">
                                  {project.number}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* PROJECT DETAILS */}
                          <div className="min-w-0 flex-1">
                            <h2 className="text-[9vw] font-semibold leading-[0.9] tracking-[-0.075em] text-primary transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-[5.5vw] sm:leading-[0.85] md:text-[5vw] lg:text-[4vw] xl:text-[4.5vw]">
                              {project.title}
                            </h2>

                            <p className="mt-3 line-clamp-3 max-w-xl text-xs leading-5 text-[#1f1e1f]/65 transition-colors duration-500 group-hover:text-primary sm:mt-4 sm:text-sm sm:leading-6 lg:line-clamp-2">
                              {project.description}
                            </p>

                            {/* STACK */}
                            <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                              {project.stack.map((item) => (
                                <span
                                  key={item}
                                  className="rounded-full border border-border px-2 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-[#1f1e1f]/65 transition-colors duration-300 group-hover:border-accent sm:px-3 sm:py-1.5 sm:text-[9px] sm:tracking-[0.12em]"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* ACTION ICON */}
                      <div className="hidden items-center justify-end lg:flex">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border text-primary transition-all duration-500 group-hover:border-accent group-hover:bg-accent xl:h-14 xl:w-14">
                          <ArrowUpRight
                            size={18}
                            strokeWidth={1.5}
                            className="transition-transform duration-500 group-hover:rotate-45"
                          />
                        </div>
                      </div>
                    </div>

                    {/* FOOTER */}
                    <div className="mt-5 flex items-center justify-between gap-3 sm:mt-6">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 group-hover:text-primary sm:text-[10px] sm:tracking-[0.25em]">
                        View Case Study
                      </span>

                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted lg:hidden sm:text-[10px] sm:tracking-[0.25em]">
                        {project.category}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* GRID VIEW - TABLET AND DESKTOP ONLY */}
          {viewMode === "grid" && (
            <div className="hidden sm:grid sm:grid-cols-2 sm:items-stretch sm:gap-x-5 sm:gap-y-9 sm:border-t sm:border-border sm:pt-6 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-10">
              {projects.map((project) => (
                <Link
                  key={project.slug}
                  href={`/projects/${project.slug}`}
                  className="group flex h-full min-w-0 flex-col"
                >
                  {/* PROJECT IMAGE */}
                  <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-sm bg-[#e8e6e3]">
                    {project.thumbnail ? (
                      <Image
                        src={project.thumbnail}
                        alt={`${project.title} project preview`}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-black/40">
                          {project.number} / {project.category}
                        </span>
                      </div>
                    )}

                    {/* HOVER ACTION */}
                    <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary opacity-100 transition-all duration-500 sm:bottom-4 sm:right-4 sm:h-11 sm:w-11 sm:translate-y-3 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                      <ArrowUpRight size={18} strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* PROJECT INFO */}
                  <div className="flex flex-1 flex-col pt-4 sm:pt-5">
                    {/* META */}
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="min-w-0 truncate font-mono text-[8px] uppercase tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.25em]">
                        {project.number} / {project.category}
                      </span>

                      <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.16em] text-muted sm:text-[9px] sm:tracking-[0.25em]">
                        {project.year}
                      </span>
                    </div>

                    {/* TITLE */}
                    <h2 className="line-clamp-2 min-h-[2.8rem] text-2xl font-semibold leading-tight tracking-[-0.06em] text-primary transition-transform duration-500 group-hover:translate-x-1 sm:min-h-[3.5rem] sm:text-3xl">
                      {project.title}
                    </h2>

                    {/* DESCRIPTION */}
                    <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-xs leading-6 text-[#1f1e1f]/65 sm:line-clamp-2 sm:min-h-[3rem] sm:text-sm">
                      {project.description}
                    </p>

                    {/* STACK */}
                    <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.08em] text-[#1f1e1f]/65 transition-colors duration-300 group-hover:border-accent sm:px-3 sm:py-1.5 sm:text-[9px] sm:tracking-[0.12em]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    {/* FOOTER */}
                    <div className="mt-auto mt-6 flex items-center justify-between border-t border-border pt-4">
                      <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-primary sm:text-[9px] sm:tracking-[0.25em]">
                        View Case Study
                      </span>

                      <ArrowUpRight
                        size={15}
                        strokeWidth={1.5}
                        className="text-muted transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FOOTER CTA */}
      <section className="border-t border-border px-5 sm:px-8 md:px-10 lg:px-16">
        <div className="mx-auto w-full max-w-[1600px] py-16 sm:py-24 lg:py-32">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
                More Work
              </span>

              <h2 className="mt-4 max-w-3xl text-2xl font-medium leading-tight tracking-[-0.04em] text-primary sm:text-4xl lg:text-5xl">
                More projects and experiments are being built.
              </h2>
            </div>

            <Link
              href="/#contact"
              className="group flex w-fit items-center gap-4 border-b border-border pb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-secondary transition-colors hover:border-primary hover:text-primary sm:text-[10px] sm:tracking-[0.25em]"
            >
              Get in touch
              <ArrowUpRight
                size={15}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
