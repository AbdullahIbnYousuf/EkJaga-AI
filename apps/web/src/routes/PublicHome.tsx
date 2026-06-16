import { MessageCircle, Mic, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

import { ChannelBadge, RaisedButton, StatusPill } from "@/components/ui";

export function PublicHome() {
  return (
    <main className="public-page">
      <section className="hero-panel surface-raised-lg" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Hosted communication MVP</p>
          <h1 id="home-title">EkJaga AI</h1>
          <p className="hero-text">
            One calm inbox for website, voice, Telegram, WhatsApp, and
            Messenger conversations, with AI assistance and human control.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <RaisedButton asChild icon={<MessageCircle aria-hidden="true" size={18} />}>
              <Link to="/chat">Start chat</Link>
            </RaisedButton>
            <RaisedButton asChild variant="secondary" icon={<Mic aria-hidden="true" size={18} />}>
              <Link to="/voice">Talk by voice</Link>
            </RaisedButton>
          </div>
        </div>
        <div className="voice-preview surface-raised" aria-label="Voice support preview">
          <div className="voice-orb surface-inset-deep">
            <Mic aria-hidden="true" size={42} />
          </div>
          <p>Bangla voice, safe AI, and human takeover stay traceable.</p>
          <div className="status-row">
            <StatusPill tone="success" icon={<ShieldCheck aria-hidden="true" size={14} />}>
              Server-side secrets
            </StatusPill>
            <ChannelBadge channel="website" />
            <StatusPill>Hosted on Vercel</StatusPill>
          </div>
        </div>
      </section>
    </main>
  );
}
