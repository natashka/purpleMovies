import type { ChangeEventHandler, ComponentProps } from "react";

export interface InputProps extends ComponentProps<"input"> {
  name: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
  placeholder: string;
  value: string;
}
export interface ComplexInputProps {
  inputProps: InputProps;
  isComplex: boolean;
}
