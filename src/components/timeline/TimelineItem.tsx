import { type FC } from "react";
import type { Project } from "../../data/types";

type Props = {
  project: Project;
};

const TimelineItem: FC<Props> = ({ project }) => {
  return (
    <li className="relative pb-12 pl-12 last:pb-0">
      <div className="absolute left-[16px] top-2.5 h-3 w-3 rounded-full bg-cyan-400 ring-4 ring-zinc-950 shadow-[0_0_12px_rgba(34,211,238,0.6)]" />
      <a
        href={project.href}
        target="_blank"
        rel="noreferrer"
        className="group block"
      >
        <h3 className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight transition group-hover:text-cyan-300">
          {project.name}
          {project.inDevelopment && (
            <span className="text-sm font-normal text-white/40">
              (In Development)
            </span>
          )}
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 fill-none stroke-white/30 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:stroke-cyan-300"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M7 17L17 7M8 7h9v9" />
          </svg>
        </h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-white/55">
          {project.description}
        </p>
      </a>
    </li>
  );
};

export { TimelineItem };
