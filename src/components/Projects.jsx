import { useState } from "react";
import { projectsData } from "../data/projects";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { FaGithub } from "react-icons/fa";

const ARTWORK_CONFIG = {
  warm: {
    brand: "warmpaws",
    badge: "WINTER CARE",
    bars: ["w-4/5", "w-full", "w-3/4"],
  },
  apps: {
    brand: "Discover apps",
    badge: "Explore",
    swatches: ["#a7b4e8", "#e7b49c", "#b6d7b9"],
    chart: [35, 55, 42, 78, 62, 90, 70],
  },
  parcel: {
    brand: "Parcel overview",
    badge: "TRACKING LIVE",
    steps: 4,
  },
};

function ProjectArtwork({ type }) {
  const config = ARTWORK_CONFIG[type];

  return (
    <div
      aria-hidden="true"
      className="project-art flex items-center justify-center overflow-hidden p-7"
    >
      <div className="project-art-window w-full max-w-[290px] rounded-xl p-4">
        {type === "warm" && config && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide text-[#FF5FA2]">
                {config.brand}
              </span>
              <span className="h-2 w-12 rounded-full bg-gray-700" />
            </div>
            <div className="grid grid-cols-[1fr_.7fr] gap-3">
              <div>
                {config.bars.map((widthClass, i) => (
                  <div
                    key={widthClass}
                    className={`h-2 rounded bg-gray-700 ${i === 0 ? "h-3 bg-gray-500/50" : "mt-2"} ${widthClass}`}
                  />
                ))}
                <div className="mt-4 h-7 w-20 rounded-full bg-[#FF5FA2]" />
              </div>
              <div className="rounded-lg bg-[#26332e] p-3">
                <div className="mx-auto h-12 w-12 rounded-full border border-emerald-200/30 bg-emerald-200/10" />
                <div className="mx-auto mt-2 h-2 w-4/5 rounded bg-gray-500/60" />
              </div>
            </div>
          </>
        )}

        {type === "apps" && config && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-200">
                {config.brand}
              </span>
              <span className="rounded-full bg-gray-700 px-2 py-1 text-[8px] text-gray-300">
                {config.badge}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {config.swatches.map((color) => (
                <div
                  key={color}
                  className="rounded-lg border border-gray-700 bg-[#191b20] p-2"
                >
                  <div
                    className="mx-auto h-7 w-7 rounded-lg"
                    style={{ backgroundColor: color }}
                  />
                  <div className="mt-2 h-1.5 rounded bg-gray-600" />
                  <div className="mt-1 h-1 w-2/3 rounded bg-gray-700" />
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-end gap-1">
              {config.chart.map((height, i) => (
                <div
                  key={`${height}-${i}`}
                  className="flex-1 rounded-t bg-[#FF5FA2]/70"
                  style={{ height: `${height / 2}px` }}
                />
              ))}
            </div>
          </>
        )}

        {type === "parcel" && config && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-200">
                {config.brand}
              </span>
              <span className="text-[8px] text-[#FF5FA2]">{config.badge}</span>
            </div>
            <div className="rounded-lg border border-gray-700 bg-[#15171b] p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-1.5 w-16 rounded bg-gray-600" />
                  <div className="mt-2 h-2 w-24 rounded bg-gray-400/70" />
                </div>
                <div className="h-7 w-7 rounded-lg bg-[#FF5FA2]/20" />
              </div>
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: config.steps }, (_, i) => (
                  <div key={i} className="flex flex-1 items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-[#FF5FA2]" />
                    <span className="h-px flex-1 bg-gray-700" />
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div className="h-8 rounded bg-gray-700/40" />
              <div className="h-8 rounded bg-gray-700/40" />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ProjectImage({ project }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!project.image || failedSrc === project.image) {
    return <ProjectArtwork type={project.visual} />;
  }

  return (
    <img
      src={project.image}
      alt={`${project.name} screenshot`}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(project.image)}
      className="aspect-video w-full object-cover"
    />
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-row panel overflow-hidden">
      <ProjectImage project={project} />
      <div className="flex flex-col justify-center p-6 md:p-10">
        <div className="flex items-center justify-between gap-3">
          <span className="eyebrow">{project.category}</span>
          <span className="font-mono text-[10px] text-gray-500">
            {project.year}
          </span>
        </div>
        <h3 className="mt-3 font-display text-4xl font-semibold">
          {project.name}
        </h3>
        <p className="mt-3 text-base leading-6 text-gray-400">
          {project.shortDesc}
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.slice(0, 3).map((tech) => (
            <span key={tech} className="skill-chip">
              {tech}
            </span>
          ))}
        </div>
        <a
          href={`#/project/${project.slug}`}
          className="mt-6 flex items-center justify-between border-t border-gray-800 pt-4 text-left text-sm font-semibold text-gray-200 hover:text-[#FF5FA2]"
        >
          <span>View details</span>
          <FiArrowUpRight
            className="h-4 w-4 shrink-0 text-[#FF5FA2]"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}

function ExternalActionLink({
  href,
  label,
  variant = "secondary",
  icon: Icon = FiArrowUpRight,
}) {
  const styles =
    variant === "primary"
      ? "inline-flex items-center gap-2 rounded-full bg-[#FF5FA2] px-5 py-3 text-sm font-semibold text-black hover:bg-[#ff8cba]"
      : "inline-flex items-center gap-2 rounded-full border border-gray-700 px-5 py-3 text-sm text-gray-200 hover:border-[#FF5FA2] hover:text-[#FF5FA2]";

  if (!href) {
    return (
      <span className="rounded-full border border-gray-800 px-5 py-3 text-xs text-gray-500">
        {label}
      </span>
    );
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={styles}>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section-shell">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">05 / SELECTED WORK</p>
          <h2 className="section-title">
            A few things
            <br />
            I’ve brought to life.
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-gray-500">
          A selection of interfaces, systems, and practical problems explored
          through code.
        </p>
      </div>

      <div className="mt-10 space-y-8">
        {projectsData.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}

export function ProjectPage({ slug }) {
  const project = projectsData.find((item) => item.slug === slug);
  const backLink = (
    <a
      href="#projects"
      className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-[#FF5FA2]"
    >
      <FiArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>Back to projects</span>
    </a>
  );

  if (!project) {
    return (
      <section className="py-20">
        <p className="mb-4">Project not found.</p>
        {backLink}
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-3xl py-12">
      {backLink}
      <p className="eyebrow mt-8">
        {project.category} / {project.year}
      </p>
      <h1 className="section-title">{project.name}</h1>

      <div className="mt-8">
        <ProjectImage project={project} />
        <p className="mt-6 text-base leading-7 text-gray-300">
          {project.overview}
        </p>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          <div>
            <p className="eyebrow">MY CONTRIBUTION</p>
            <p className="mt-2 text-sm leading-6 text-gray-300">
              {project.role}
            </p>
          </div>
          <div>
            <p className="eyebrow">TECHNOLOGY STACK</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span key={tech} className="skill-chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-7 grid gap-6 sm:grid-cols-2">
          <div className="rounded-xl border border-gray-800 bg-[#131518] p-5">
            <p className="eyebrow">CHALLENGES</p>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {project.challenges}
            </p>
          </div>
          <div className="rounded-xl border border-gray-800 bg-[#131518] p-5">
            <p className="eyebrow">NEXT ITERATION</p>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {project.improvements}
            </p>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <ExternalActionLink
            href={project.liveUrl}
            label={
              project.liveUrl
                ? "View live project"
                : "Live demo link not supplied"
            }
            variant="primary"
            icon={FiArrowUpRight}
          />
          <ExternalActionLink
            href={project.clientRepo}
            label={
              project.clientRepo
                ? "Client repository"
                : "Repository link not supplied"
            }
            icon={FaGithub}
          />
        </div>
      </div>
    </article>
  );
}
