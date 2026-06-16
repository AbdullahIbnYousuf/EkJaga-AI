import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

type PlaceholderPageProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PlaceholderPage({
  eyebrow,
  title,
  description
}: PlaceholderPageProps) {
  return (
    <main className="placeholder-page">
      <section className="placeholder-panel" aria-labelledby="page-title">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title">{title}</h1>
        <p>{description}</p>
        <Link className="secondary-button" to="/">
          <ArrowLeft aria-hidden="true" size={18} />
          Public home
        </Link>
      </section>
    </main>
  );
}
