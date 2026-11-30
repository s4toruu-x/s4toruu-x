export type Project = {
  name: string;
  description: string;
  href: string;
  inDevelopment?: boolean;
};

export type Tech = {
  name: string;
  icon: string;
};

export type TechGroup = {
  group: string;
  items: Tech[];
};

export type SocialLink = {
  href: string;
  title: string;
  description: string;
  icon: string;
  variant?: "primary" | "secondary" | "support";
};
