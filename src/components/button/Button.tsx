import styles from "./button.module.css";
import classNames from "classnames";
import { type ButtonProps } from "./Button.props";

export function Button({
  children,
  text,
  onClick,
  ref,
  ...props
}: ButtonProps) {
  return (
    <button
      className={classNames(styles.btn)}
      onClick={onClick}
      ref={ref}
      {...props}
    >
      {text}
      {children}
    </button>
  );
}
