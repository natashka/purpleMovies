import styles from "./paragraph.module.css";
import classNames from "classnames";
import { type ParagraphProps } from "./Paragraph.props";

export function Paragraph({ fontSize, text }: ParagraphProps) {
  return (
    <div className={classNames(styles.paragraph, {})}>
      <p
        className={classNames(styles.root, {
          [styles.fs16]: fontSize === "16",
          [styles.fs20]: fontSize === "20",
        })}
      >
        {text}
      </p>
    </div>
  );
}
