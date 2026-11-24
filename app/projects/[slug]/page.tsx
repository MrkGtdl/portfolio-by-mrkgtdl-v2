
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";

import { projects, getProject } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

function ProjectVisual({ theme }: { theme: "dark" | "light" }) {
  const isLight = theme === "light";

  return (
    <div
      className={`absolute inset-0 p-3 sm:p-5 lg:p-7 ${isLight ? "bg-[#e9e9e6]" : "bg-[#111111]"
        }`}
    >
      <div
        className={`h-full overflow-hidden rounded-lg ${isLight
            ? "bg-[#f7f7f5] shadow-xl"
            : "border border-white/10 bg-[#151515]"
          }`}
      >
        <div
          className={`flex h-9 items-center justify-between border-b px-4 ${isLight ? "border-black/10" : "border-white/10"
            }`}
        >
          <div
            className={`h-2 w-16 rounded-full ${isLight ? "bg-black/70" : "bg-white/25"
              }`}
          />

          <div className="hidden gap-4 sm:flex">
            {[1, 2, 3].map((item) => (
              <span
                key={item}
                className={`h-1.5 w-9 rounded-full ${isLight ? "bg-black/10" : "bg-white/10"
                  }`}
              />
            ))}
          </div>
        </div>

        {isLight ? (
          <div className="grid h-[calc(100%-36px)] grid-cols-2">
            <div className="flex flex-col justify-center p-4 sm:p-8 lg:p-10">
              <div className="mb-3 h-2 w-14 rounded-full bg-black/15" />
              <div className="h-7 w-full max-w-[350px] rounded bg-black sm:h-10" />
              <div className="mt-2 h-7 w-3/4 max-w-[280px] rounded bg-black sm:h-10" />
              <div className="mt-5 h-8 w-24 rounded-full bg-black" />
            </div>

            <div className="flex items-center justify-center">
              <div className="h-24 w-24 rounded-full bg-black/[0.06] sm:h-40 sm:w-40 lg:h-56 lg:w-56" />
            </div>
          </div>
        ) : (
          <div className="flex h-[calc(100%-36px)] flex-col justify-center p-4 sm:p-8 lg:p-10">
            <div className="h-2 w-14 rounded-full bg-white/20" />
            <div className="mt-4 h-8 w-3/4 max-w-[450px] rounded bg-white/80 sm:h-12" />
            <div className="mt-2 h-8 w-1/2 max-w-[300px] rounded bg-white/15 sm:h-12" />

            <div className="mt-6 grid max-w-lg grid-cols-3 gap-2 sm:gap-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-14 rounded-md border border-white/10 bg-white/[0.035] sm:h-20"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const sectionLabel =
  "font-mono text-[10px] uppercase tracking-[0.22em] text-[#1f1e1f]/60";

const sectionHeading =
  "max-w-3xl text-2xl font-medium leading-[1.12] tracking-[-0.04em] sm:text-3xl lg:text-4xl";

const bodyText =
  "max-w-2xl text-sm leading-6 text-[#1f1e1f]/65 sm:text-base sm:leading-7";

const sectionLayout =
  "mx-auto grid w-full max-w-[1440px] gap-6 lg:grid-cols-[0.35fr_1fr] lg:gap-12";

type CaseStudy = {
  problem?: string;
  solution?: string;
  frontendResponsibilities?: string[];
  backendResponsibilities?: string[];
  technicalImplementation?: string;
  challenges?: string[];
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const currentIndex = projects.findIndex(
    (item) => item.slug === project.slug
  );

  const nextProject = projects[(currentIndex + 1) % projects.length];

  const caseStudy = project as typeof project & CaseStudy;

  const hasRoleDetails =
    Boolean(caseStudy.frontendResponsibilities?.length) ||
    Boolean(caseStudy.backendResponsibilities?.length);

  return (
    <main className="min-h-screen bg-transparent text-[#1f1e1f]">

      {/* BACK */}
      <div className="px-5 pt-24 sm:px-8 sm:pt-28 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#1f1e1f]/70 transition-colors hover:text-[#1f1e1f]"
          >
            <ArrowLeft
              size={13}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to Projects
          </Link>
        </div>
      </div>

      {/* HERO */}
      <section className="px-5 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-12 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex items-center justify-between border-b border-black/10 pb-3">
            <span className={sectionLabel}>{project.category}</span>
            <span className={sectionLabel}>{project.year}</span>
          </div>

          <div className="pt-8 sm:pt-10">
            <h1 className="break-words text-[15vw] font-semibold leading-[0.85] tracking-[-0.09em] sm:text-[12vw] lg:text-[9vw]">
              {project.title}
            </h1>

            <div className="mt-7 grid gap-6 lg:grid-cols-[1fr_0.5fr] lg:items-end">
              <p className="max-w-2xl text-sm leading-6 text-[#1f1e1f]/65 sm:text-base sm:leading-7">
                {project.description}
              </p>

              <div className="grid grid-cols-2 gap-5 border-t border-black/10 pt-4 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                <div>
                  <span className={sectionLabel}>Role</span>
                  <p className="mt-1.5 text-sm sm:text-base">
                    {project.role}
                  </p>
                </div>

                <div>
                  <span className={sectionLabel}>Timeline</span>
                  <p className="mt-1.5 text-sm sm:text-base">
                    {project.timeline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN VISUAL */}
      <section className="px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div
            className={`relative aspect-[16/9] overflow-hidden rounded-xl border border-black/10 sm:rounded-2xl ${project.theme === "light" ? "bg-[#e9e9e6]" : "bg-[#111111]"
              }`}
          >
            <ProjectVisual theme={project.theme} />
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className={sectionLayout}>
          <span className={sectionLabel}>01 / Overview</span>

          <div>
            <h2 className={sectionHeading}>
              Building a clear digital experience around the needs of the user.
            </h2>

            <p className={`${bodyText} mt-4`}>
              {project.overview}
            </p>

            {/* TECHNOLOGIES */}
            <div className="mt-7 border-t border-black/10 pt-4">
              <span className={sectionLabel}>Technologies</span>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[#1f1e1f]/65"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      {caseStudy.problem && (
        <section className="px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12">
          <div className={sectionLayout}>
            <span className={sectionLabel}>02 / Problem</span>

            <div>
              <h2 className={sectionHeading}>The problem to solve.</h2>
              <p className={`${bodyText} mt-4`}>
                {caseStudy.problem}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* SOLUTION */}
      {caseStudy.solution && (
        <section className="px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12">
          <div className={sectionLayout}>
            <span className={sectionLabel}>03 / Solution</span>

            <div>
              <h2 className={sectionHeading}>
                How I approached the build.
              </h2>
              <p className={`${bodyText} mt-4`}>
                {caseStudy.solution}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* MY ROLE */}
      {hasRoleDetails && (
        <section className="border-y border-black/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className={sectionLayout}>
            <span className={sectionLabel}>04 / My Role</span>

            <div className="grid gap-8 sm:grid-cols-2">
              {caseStudy.frontendResponsibilities?.length ? (
                <div>
                  <h2 className="text-xl font-medium tracking-tight">
                    Frontend
                  </h2>

                  <ul className="mt-3 space-y-2">
                    {caseStudy.frontendResponsibilities.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-6 text-[#1f1e1f]/65"
                      >
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {caseStudy.backendResponsibilities?.length ? (
                <div>
                  <h2 className="text-xl font-medium tracking-tight">
                    Backend
                  </h2>

                  <ul className="mt-3 space-y-2">
                    {caseStudy.backendResponsibilities.map((item) => (
                      <li
                        key={item}
                        className="text-sm leading-6 text-[#1f1e1f]/65"
                      >
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </div>
        </section>
      )}

      {/* TECHNICAL IMPLEMENTATION */}
      {caseStudy.technicalImplementation && (
        <section className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className={sectionLayout}>
            <span className={sectionLabel}>
              05 / Technical Implementation
            </span>

            <div>
              <h2 className={sectionHeading}>Under the hood.</h2>

              <p className={`${bodyText} mt-4 whitespace-pre-line`}>
                {caseStudy.technicalImplementation}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* CHALLENGES */}
      {caseStudy.challenges?.length ? (
        <section className="border-y border-black/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
          <div className={sectionLayout}>
            <span className={sectionLabel}>06 / Challenges</span>

            <div>
              <h2 className={sectionHeading}>
                Challenges and solutions.
              </h2>

              <div className="mt-5 divide-y divide-black/10 border-t border-black/10">
                {caseStudy.challenges.map((challenge, index) => (
                  <div
                    key={`${index}-${challenge}`}
                    className="grid grid-cols-[32px_1fr] gap-4 py-4"
                  >
                    <span className="font-mono text-[10px] text-[#1f1e1f]/50">
                      0{index + 1}
                    </span>

                    <p className="text-sm leading-6 text-[#1f1e1f]/65">
                      {challenge}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {/* FEATURES */}
      <section className="border-y border-black/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className={sectionLayout}>
          <span className={sectionLabel}>07 / Key Features</span>

          <div className="divide-y divide-black/10 border-t border-black/10">
            {project.features.map((feature, index) => (
              <div
                key={feature}
                className="grid grid-cols-[32px_1fr] gap-4 py-4"
              >
                <span className="font-mono text-[10px] text-[#1f1e1f]/50">
                  0{index + 1}
                </span>

                <p className="text-sm leading-6 text-[#1f1e1f]/65">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERFACE */}
      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-5 flex items-center justify-between border-b border-black/10 pb-3">
            <span className={sectionLabel}>08 / Interface</span>
            <span className={sectionLabel}>Selected Views</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {/* VIEW 01 */}
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#111111]">
              <div className="h-full w-full bg-gradient-to-br from-white/[0.06] via-transparent to-transparent p-3 sm:p-5">
                <div className="h-full rounded-lg border border-white/10 bg-[#151515] p-4 sm:p-6">
                  <div className="h-2 w-14 rounded-full bg-white/20" />

                  <div className="mt-5 h-7 w-3/4 rounded bg-white/10 sm:h-10" />
                  <div className="mt-2 h-7 w-1/2 rounded bg-white/[0.05] sm:h-10" />

                  <div className="mt-6 grid grid-cols-2 gap-2">
                    <div className="h-16 rounded-md border border-white/10 bg-white/[0.025] sm:h-20" />
                    <div className="h-16 rounded-md border border-white/10 bg-white/[0.025] sm:h-20" />
                  </div>
                </div>
              </div>
            </div>

            {/* VIEW 02 */}
            <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-[#111111]">
              <div className="h-full w-full bg-gradient-to-br from-white/[0.04] via-transparent to-transparent p-3 sm:p-5">
                <div className="h-full rounded-lg border border-white/10 bg-[#151515] p-4 sm:p-6">
                  <div className="grid grid-cols-[0.3fr_1fr] gap-3">
                    <div className="space-y-2 border-r border-white/10 pr-3">
                      <div className="h-2 w-10 rounded-full bg-white/20" />
                      <div className="h-1.5 w-full rounded-full bg-white/10" />
                      <div className="h-1.5 w-4/5 rounded-full bg-white/10" />
                      <div className="h-1.5 w-3/4 rounded-full bg-white/10" />
                    </div>

                    <div>
                      <div className="h-2 w-16 rounded-full bg-white/20" />

                      <div className="mt-5 h-16 rounded-md border border-white/10 bg-white/[0.025] sm:h-20" />

                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <div className="h-12 rounded-md border border-white/10 bg-white/[0.02]" />
                        <div className="h-12 rounded-md border border-white/10 bg-white/[0.02]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXTERNAL LINK */}
      <section className="px-5 pb-14 sm:px-8 sm:pb-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <div className="border-t border-black/10 pt-5">
            <a
              href="#"
              className="group flex items-center justify-between"
            >
              <div>
                <span className={sectionLabel}>External Link</span>

                <p className="mt-1 text-xl font-medium tracking-tight transition-opacity group-hover:opacity-60 sm:text-2xl">
                  View Live Project
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 transition-all duration-300 group-hover:bg-[#1f1e1f] group-hover:text-white">
                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="border-t border-black/10 px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group block"
          >
            <span className={sectionLabel}>Next Project</span>

            <div className="mt-3 flex items-end justify-between gap-4">
              <h2 className="break-words text-[12vw] font-semibold leading-[0.85] tracking-[-0.08em] transition-transform duration-300 group-hover:translate-x-1 sm:text-[9vw] lg:text-[6vw]">
                {nextProject.title}
              </h2>

              <ArrowUpRight
                size={24}
                strokeWidth={1.5}
                className="mb-1 shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </div>
          </Link>
        </div>
      </section>

    </main>
  );
}
