import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Blue Lock Investing",
    description:
      "A fan-made Blue Lock virtual stock market. Trade characters, bet on matches, and climb the rankings.",
    href: "https://bl-investing-web.pages.dev/",
  },
  {
    name: "Digital Twins",
    description:
      "A 3D BIM viewer that loads IFC building models and overlays live sensor data, flagging warnings and critical alerts in real time.",
    href: "https://digital-twins.s4toruu.workers.dev/",
  },
  {
    name: "Zynola",
    description:
      "A turn-based browser game about collecting animals from all eras, with Discord sign-in.",
    href: "https://zynola.s4toruu.workers.dev/",
    inDevelopment: true,
  },
];
