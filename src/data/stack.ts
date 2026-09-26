import type { TechGroup } from "./types";

export const stack: TechGroup[] = [
  {
    group: "Languages",
    items: [
      { name: "C#", icon: "cs" },
      { name: "TypeScript", icon: "ts" },
      { name: "JavaScript", icon: "js" },
    ],
  },
  {
    group: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Angular", icon: "angular" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Three.js", icon: "threejs" },
    ],
  },
  {
    group: "Backend",
    items: [
      { name: ".NET", icon: "dotnet" },
      { name: "MySQL", icon: "mysql" },
      { name: "PostgreSQL", icon: "postgres" },
    ],
  },
];
