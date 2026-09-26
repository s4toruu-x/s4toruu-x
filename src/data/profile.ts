import avatar from "../assets/kashimo.png";
import type { SocialLink } from "./types";

export const profile = {
  name: "s4toruu",
  role: "Developer",
  location: "Portugal",
  avatar,
};

export const socialLinks: SocialLink[] = [
  {
    href: "https://github.com/s4toruu-x",
    title: "GitHub",
    description: "Check out my projects",
    icon: "https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png",
    variant: "secondary",
  },
  {
    href: "https://ko-fi.com/s4toruu",
    title: "Ko-fi",
    description: "Support my work",
    icon: "https://storage.ko-fi.com/cdn/cup-border.png",
    variant: "support",
  },
];
