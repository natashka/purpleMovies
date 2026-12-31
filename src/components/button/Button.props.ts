import type { ComponentProps, MouseEventHandler, ReactNode } from "react";

export interface ButtonProps extends ComponentProps<"button"> {
  children?: ReactNode;
  text: string;
  onClick: MouseEventHandler;
}
