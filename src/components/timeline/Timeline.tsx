import { type FC } from "react";
import type { Project } from "../../data/types";
import { TimelineItem } from "./TimelineItem";

type Props = {
  title: string;
  projects: Project[];
};

const Timeline: FC<Props> = ({ title, projects }) => {
  return (
    <section className="flex-1">
      <h2 className="text-xs font-medium uppercase tracking-[0.25em] text-white/40">
        {title}
      </h2>
      <ol className="relative mt-8">
        <div
          className="absolute left-[21.5px] top-3 bottom-2 w-px bg-gradient-to-b from-indigo-500/60 via-cyan-400/30 to-transparent"
          aria-hidden
        />
        {projects.map((project) => (
          <TimelineItem key={project.href} project={project} />
        ))}
      </ol>
    </section>
  );
};

export { Timeline };
