import { useContext } from "react";
import { UserContext } from "../context/UserContext.tsx";

export function useUserContext() {
  const ctx = useContext(UserContext);
  if (!ctx)
    throw new Error("useUserContext must be used within UserContextProvider");
  return ctx;
}
