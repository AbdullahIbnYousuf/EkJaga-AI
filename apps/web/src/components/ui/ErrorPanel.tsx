import { TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

type ErrorPanelProps = {
  action?: ReactNode;
  message: string;
  title?: string;
};

export function ErrorPanel({
  action,
  message,
  title = "Something needs attention"
}: ErrorPanelProps) {
  return (
    <section className="state-panel surface-raised-sm" role="alert">
      <div className="status-pill status-danger">
        <TriangleAlert aria-hidden="true" size={16} />
        <span>{title}</span>
      </div>
      <p>{message}</p>
      {action}
    </section>
  );
}
