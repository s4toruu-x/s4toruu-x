import { type FC, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

const Card: FC<Props> = ({ children, className = "" }) => {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-2xl ${className}`}
    >
      {children}
    </div>
  );
};

export { Card };
