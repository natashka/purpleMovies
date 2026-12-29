import { Main } from "../../layouts/main/Main.tsx";
import { Header } from "../../components/header/Header.tsx";
import { Paragraph } from "../../components/paragraph/Paragraph.tsx";
import { Search } from "../../components/search/Search.tsx";
import { Button } from "../../components/button/Button.tsx";
import { type ChangeEvent, useState } from "react";
import { CardList } from "../../components/cardList/CardList.tsx";
import styles from "./mainPage.module.css";
import classNames from "classnames";

export function MainPage() {
  const [value, setValue] = useState<string>("");

  const onSearch = (val: string): void => {
    console.log(`Found: ${val}`);
  };

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>): void => {
    setValue(e.target.value);
  };

  const handleSearchClick = (): void => {
    if (value.trim() === "") return;
    onSearch(value);
    setValue("");
  };
  return (
    <>
      {/*<MenuHeader />*/}
      <Main>
        <div className={classNames(styles["search-frame"])}>
          <div className={classNames(styles["frame"])}>
            <Header text="Поиск" />
            <Paragraph text="Введите название фильма, сериала или мультфильма для поиска и добавления в избранное." />
          </div>
          <div className={classNames(styles["search"])}>
            <Search
              inputProps={{
                name: "search",
                placeholder: "Введите название",
                value: value,
                onChange: handleSearchChange,
              }}
              isComplex={true}
            />
            <Button onClick={handleSearchClick} text="Искать" />
          </div>
        </div>
        <CardList />
      </Main>
    </>
  );
}
