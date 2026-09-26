import { type FC } from "react";
import type { TechGroup } from "../../data/types";
import { Card } from "../ui/Card";

type Props = {
  stack: TechGroup[];
};

const TechStack: FC<Props> = ({ stack }) => {
  return (
    <Card className="px-6 py-6">
      <h2 className="text-sm font-semibold tracking-tight text-white/80">
        Tech Stack
      </h2>
      <div className="mt-4 flex flex-col gap-4">
        {stack.map(({ group, items }) => (
          <div key={group}>
            <h3 className="text-[10px] font-medium uppercase tracking-widest text-white/40">
              {group}
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {items.map((tech) => (
                <div key={tech.name} className="group relative">
                  <img
                    src={`https://skillicons.dev/icons?i=${tech.icon}`}
                    alt={tech.name}
                    className="h-9 w-9 transition duration-200 group-hover:-translate-y-0.5 group-hover:scale-110"
                    loading="lazy"
                  />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-white/10 bg-zinc-900 px-2 py-0.5 text-xs text-white opacity-0 transition group-hover:opacity-100">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export { TechStack };
