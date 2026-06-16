import type { ReactNode } from "react";

export type StatusTone = "success" | "warning" | "danger" | "info" | "neutral";

type StatusPillProps = {
  children: ReactNode;
  icon?: ReactNode;
  tone?: StatusTone;
};

export function StatusPill({ children, icon, tone = "neutral" }: StatusPillProps) {
  return (
    <span className={`status-pill status-${tone}`}>
      {icon}
      <span>{children}</span>
    </span>
  );
}
