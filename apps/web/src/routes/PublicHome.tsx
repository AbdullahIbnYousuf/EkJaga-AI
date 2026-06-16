import { MessageCircle, Mic, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export function PublicHome() {
  return (
    <main className="public-page">
      <section className="hero-panel" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow">Hosted communication MVP</p>
          <h1 id="home-title">EkJaga AI</h1>
          <p className="hero-text">
            One calm inbox for website, voice, Telegram, WhatsApp, and
            Messenger conversations, with AI assistance and human control.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <Link className="raised-button" to="/chat">
              <MessageCircle aria-hidden="true" size={18} />
              Start chat
            </Link>
            <Link className="secondary-button" to="/voice">
              <Mic aria-hidden="true" size={18} />
              Talk by voice
            </Link>
          </div>
        </div>
        <div className="voice-preview" aria-label="Voice support preview">
          <div className="voice-orb">
            <Mic aria-hidden="true" size={42} />
          </div>
          <p>Bangla voice, safe AI, and human takeover stay traceable.</p>
          <div className="status-row">
            <span className="status-pill">
              <ShieldCheck aria-hidden="true" size={14} />
              Server-side secrets
            </span>
            <span className="status-pill">Hosted on Vercel</span>
          </div>
        </div>
      </section>
    </main>
  );
}
