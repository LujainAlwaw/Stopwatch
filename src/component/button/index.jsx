
import "./styles.css";

export function Button({
  children,
  onClick,
  variant = "secondary",
  disabled = false,
  type = "button",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      data-variant={variant}
      className="neumo-btn"
    >
      {children}
    </button>
  );
}