import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

type EmptyStateProps = {
  action?: ReactNode;
  description: string;
  icon?: ReactNode;
  title: string;
};

export function EmptyState({ action, description, icon, title }: EmptyStateProps) {
  return (
    <section className="state-panel surface-raised-sm" aria-labelledby="empty-state-title">
      <div className="surface-inset status-pill status-info" aria-hidden="true">
        {icon ?? <Inbox size={18} />}
      </div>
      <h2 id="empty-state-title">{title}</h2>
      <p>{description}</p>
      {action}
    </section>
  );
}
