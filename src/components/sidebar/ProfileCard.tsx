import { type FC } from "react";
import { profile, socialLinks } from "../../data/profile";
import { Card } from "../ui/Card";
import { LinkCard } from "./LinkCard";

const ProfileCard: FC = () => {
  return (
    <Card className="px-6 py-8">
      <div className="text-center mb-6">
        <div className="relative mx-auto mb-4 w-20 h-20">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 blur-md opacity-70" />
          <img
            src={profile.avatar}
            className="relative w-20 h-20 rounded-full object-cover border-2 border-zinc-950"
            alt="avatar"
          />
        </div>

        <h1 className="text-xl font-bold tracking-tight">{profile.name}</h1>
        <p className="text-sm text-white/50 mt-1">{profile.role}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/60">
          <svg
            viewBox="0 0 24 24"
            className="h-3.5 w-3.5 fill-cyan-400"
            aria-hidden
          >
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
          </svg>
          {profile.location}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        {socialLinks.map((link) => (
          <LinkCard key={link.href} {...link} />
        ))}
      </div>
    </Card>
  );
};

export { ProfileCard };
