import classNames from "classnames";
import styles from "./search.module.css";
import { type InputProps } from "./Search.props";

export function Search(
  { ref, name, onChange, placeholder, value }: InputProps,
  isComplex: boolean,
) {
  return (
    <>
      <div className={classNames(styles.searchWrapper)}>
        {isComplex && (
          <img
            className={classNames(styles.searchIcon)}
            src="/search.svg"
            alt="search"
          />
        )}
        <input
          ref={ref}
          type={"text"}
          name={name}
          onChange={onChange}
          placeholder={placeholder}
          value={value}
          className={classNames(styles.searchField)}
        />
      </div>
    </>
  );
}
