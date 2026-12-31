import styles from "./header.module.css";
import { type HeaderProps } from "./Header.props";

export function Header({ text, ...props }: HeaderProps) {
  return (
    <h1 className={styles.header} {...props}>
      {text}
    </h1>
  );
}
