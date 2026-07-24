import "./AuthSeal.scss";

function AuthSeal() {
  return (
    <div className="auth-seal" aria-hidden="true">
      <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="30" className="auth-seal__ring" />
        <path
          d="M20 26 L32 18 L44 26 L44 40 L32 48 L20 40 Z"
          className="auth-seal__book"
        />
        <line x1="32" y1="20" x2="32" y2="46" className="auth-seal__spine" />
      </svg>
    </div>
  );
}

export default AuthSeal;