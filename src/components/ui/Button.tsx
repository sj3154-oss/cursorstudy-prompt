import styles from "./Button.module.css";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "dark" | "outlined" | "green";
  uppercase?: boolean;
  small?: boolean;
  active?: boolean;
}

export function Button({
  variant = "dark",
  uppercase = false,
  small = false,
  active = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={[
        styles.button,
        styles[variant],
        uppercase ? styles.uppercase : "",
        small ? styles.small : "",
        active ? styles.active : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </button>
  );
}
