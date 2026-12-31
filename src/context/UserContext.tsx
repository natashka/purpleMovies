import { createContext, useMemo } from "react";
import { useUsers } from "../hooks/useUsers.tsx";
import { type UserProviderProps } from "./UserProvider.props.ts";

interface UserContextType {
  user: string | null | undefined;
  isAuth: boolean;
  login: (name: string) => void;
  logout: () => void;
}

// 2. Initialize with `null` when there is no sensible default value
export const UserContext = createContext<UserContextType | null>(null);

//export const UserContext = createContext(null);

export function UserContextProvider({ children }: UserProviderProps) {
  const [currentUser, loginLS, logoutLS] = useUsers();

  const login = (newUser: string): void => {
    // Здесь можно сохранить токен в localStorage
    loginLS(newUser);
  };

  const logout = (): void => {
    // Здесь можно удалить токен из localStorage
    logoutLS();
  };
  const value = useMemo<UserContextType>(
    () => ({
      user: currentUser.name,
      isAuth: currentUser.name !== null,
      login,
      logout,
    }),
    [currentUser],
  );
  return <UserContext value={value}>{children}</UserContext>;
}
