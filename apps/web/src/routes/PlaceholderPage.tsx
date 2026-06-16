import { ArrowLeft, CircleDashed } from "lucide-react";
import { Link } from "react-router-dom";

import { ChannelBadge, EmptyState, RaisedButton, StatusPill } from "@/components/ui";

type PlaceholderPageProps = {
  eyebrow: string;
  inShell?: boolean;
  title: string;
  description: string;
};

export function PlaceholderPage({
  eyebrow,
  inShell = false,
  title,
  description
}: PlaceholderPageProps) {
  const Heading = inShell ? "h2" : "h1";
  const content = (
    <section className="placeholder-panel surface-raised" aria-labelledby="page-title">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <Heading id="page-title">{title}</Heading>
      </div>
      <p className="placeholder-panel__copy">{description}</p>
      <div className="status-row" aria-label="Placeholder status">
        <StatusPill tone="info" icon={<CircleDashed aria-hidden="true" size={14} />}>
          Planned work package
        </StatusPill>
        <ChannelBadge channel="simulator" />
      </div>
      <EmptyState
        title="Foundation placeholder"
        description="This route is intentionally present without final product behavior so later work packages can add one complete slice at a time."
      />
      <div className="placeholder-panel__actions">
        <RaisedButton asChild variant="secondary" icon={<ArrowLeft aria-hidden="true" size={18} />}>
          <Link to="/">Public home</Link>
        </RaisedButton>
      </div>
    </section>
  );

  if (inShell) {
    return <div className="placeholder-page placeholder-page--inside-shell">{content}</div>;
  }

  return (
    <main className="placeholder-page">
      {content}
    </main>
  );
}
