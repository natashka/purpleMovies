import { useState } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T[] = [],
): [T[], (newData: T[]) => void] {
  const [data, setData] = useState<T[]>(() => {
    try {
      const savedData = localStorage.getItem(key);
      return savedData ? (JSON.parse(savedData) as T[]) : initialValue;
    } catch (error) {
      console.error("Ошибка чтения из localStorage:", error);
      return initialValue;
    }
  });

  const saveData = (newData: T[]): void => {
    try {
      localStorage.setItem(key, JSON.stringify(newData));
      setData(newData);
    } catch (error) {
      console.error("Ошибка записи в localStorage:", error);
    }
  };

  return [data, saveData];
}
