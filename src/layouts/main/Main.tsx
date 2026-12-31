import classNames from "classnames";
import styles from "./main.module.css";
import { type MainProps } from "./Main.props.ts";

export function Main({ children }: MainProps) {
  return (
    <main className={styles["main-block"]}>
      <div className={classNames(styles.main)}>{children}</div>
    </main>
  );
}
