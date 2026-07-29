import AuthSeal from "../AuthSeal/AuthSeal";
import ThemeToggle from "../ThemeToggle/ThemeToggle";
import "./AuthCard.scss";

function AuthCard({ title, tagline, error, children, footer }) {
  return (
    <main className="auth-page">
      <div className="auth-page__toggle">
        <ThemeToggle />
      </div>

      <div className="auth-card">
        <AuthSeal />
        <h1 className="auth-card__title">{title}</h1>
        <p className="auth-card__tagline">{tagline}</p>

        {error && (
          <p className="auth-card__error" role="alert">
            {error}
          </p>
        )}

        {children}

        <p className="auth-card__footer">{footer}</p>
      </div>
    </main>
  );
}

export default AuthCard;