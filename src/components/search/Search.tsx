import classNames from "classnames";
import styles from "./search.module.css";
import { type ComplexInputProps } from "./Search.props";

export function Search({ inputProps, isComplex }: ComplexInputProps) {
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
          ref={inputProps.ref}
          type={"text"}
          name={inputProps.name}
          onChange={inputProps.onChange}
          placeholder={inputProps.placeholder}
          value={inputProps.value}
          className={classNames(styles.searchField)}
        />
      </div>
    </>
  );
}
