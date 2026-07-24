import "./Button.scss";

function Button({ children, isLoading, loadingText, ...buttonProps }) {
  return (
    <button className="btn" disabled={isLoading} {...buttonProps}>
      {isLoading ? loadingText ?? "Loading…" : children}
    </button>
  );
}

export default Button;