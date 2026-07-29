import { Link } from "react-router-dom";
import ThemeToggle from "../../components/ThemeToggle/ThemeToggle";
import AuthSeal from "../../components/AuthSeal/AuthSeal";
import "./LandingPage.scss";

const FEATURES = [
  {
    title: "Forge your legend",
    text: "Build characters with race, class, level, and attributes rooted in Munchkin and Dungeons & Dragons.",
  },
  {
    title: "Equip your arsenal",
    text: "Track weapons, armor, gold, and gear for every character, all in one living inventory.",
  },
  {
    title: "Master your magic",
    text: "Assign spells to spellcasting classes and keep every arcane trick close at hand.",
  },
];

function LandingPage() {
  return (
    <div className="landing-page">
      <header className="landing-page__header">
        <div className="landing-page__brand">
          <AuthSeal />
          <span>Character Codex</span>
        </div>
        <div className="landing-page__actions">
          <ThemeToggle />
          <Link to="/login" className="landing-page__link">
            Log in
          </Link>
          <Link to="/register" className="landing-page__cta">
            Sign up
          </Link>
        </div>
      </header>

      <main>
        <section className="landing-page__hero">
          <h1>
            Archive your <em>legend</em>
          </h1>
          <p>
            A character manager for tabletop adventurers — create, equip, and
            grow your Munchkin and D&D characters in one archive built for
            your table.
          </p>
          <div className="landing-page__hero-actions">
            <Link to="/register" className="landing-page__cta">
              Start your codex
            </Link>
            <Link to="/login" className="landing-page__link-btn">
              I already have an account
            </Link>
          </div>
        </section>

        <section className="landing-page__features" aria-label="Features">
          {FEATURES.map((feature) => (
            <article key={feature.title} className="landing-page__feature">
              <h2>{feature.title}</h2>
              <p>{feature.text}</p>
            </article>
          ))}
        </section>
      </main>

      <footer className="landing-page__footer">
        <p>Character Codex — an archive for adventurers.</p>
      </footer>
    </div>
  );
}

export default LandingPage;