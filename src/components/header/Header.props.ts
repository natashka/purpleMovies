import type { ComponentPropsWithoutRef } from "react";

export interface HeaderProps extends ComponentPropsWithoutRef<"h1"> {
  text: string;
}
