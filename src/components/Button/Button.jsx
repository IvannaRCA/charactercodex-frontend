import "./Button.scss";

function Button({
  children,
  isLoading,
  loadingText,
  className = "",
  ...buttonProps
}) {
  return (
    <button
      className={`btn ${className}`.trim()}
      disabled={isLoading}
      {...buttonProps}
    >
      {isLoading ? loadingText ?? "Loading…" : children}
    </button>
  );
}

export default Button;