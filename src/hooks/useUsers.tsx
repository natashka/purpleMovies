import { useLocalStorage } from "./useLocalStorage.tsx";
import { type User } from "./User.ts";

type CurrentUser =
  | User
  | {
      name: null;
      isLoggedIn: false;
    };

export function useUsers(): [CurrentUser, (name: string) => void, () => void] {
  // Убедимся, что по дефолту у нас всегда массив, чтобы не было ошибок с .find или .length
  const [users, setUsers] = useLocalStorage<User>("users");

  // Ищем залогиненного пользователя
  const currentUser: CurrentUser = users?.find((user) => user.isLogined) ?? {
    name: null,
    isLogined: false,
  };

  const loginLS = (name: string): void => {
    const trimmedName = name.trim();
    if (!trimmedName) return;

    // 1. Проверяем, есть ли уже пользователь с таким именем
    const userExists: boolean = users.some((user) => user.name === trimmedName);

    if (!userExists) {
      // 2. Если пользователя нет, сбрасываем флаг у всех остальных и добавляем нового
      const nextUsers = users.map((user) => ({ ...user, isLogined: false }));
      setUsers([...nextUsers, { name: trimmedName, isLogined: true }]);
    } else {
      // 3. Если пользователь есть, переключаем isLogined: true для него, а для остальных — false
      const nextUsers = users.map((user) => {
        return user.name === trimmedName
          ? { ...user, isLogined: true }
          : { ...user, isLogined: false }; // разлогиниваем остальных
      });
      setUsers(nextUsers);
    }
  };

  const logoutLS = (): void => {
    const nextUsers = users.map((user) => {
      return user.isLogined ? { ...user, isLogined: false } : user;
    });
    setUsers(nextUsers);
  };

  return [currentUser, loginLS, logoutLS];
}
