import { useTranslation } from "react-i18next";
import { Heading1 } from "../Title";
import IntroBanner from "./IntroBanner";
import { Link } from "react-router-dom";
import { useActiveBook } from "../../contexts/ContentContext";
import { paths } from "../../routing/paths";

export const BookHeader = () => {
  const { book } = useActiveBook();
  return (
    <header className="text-center lg:w-2/3 mx-auto">
      <img
        src="https://mumuki.io/logo-alt-large.png"
        alt="Mumuki"
        className="mx-auto mb-4 h-20"
      />
      <Heading1>{book.name}</Heading1>
      <p className="mb-4 text-justify text-[17px]">{book.description}</p>
      <IntroBanner />
      <StartBookButton />
    </header>
  );
};

const StartBookButton = () => {
  const { t } = useTranslation();

  return (
    <Link
      to={paths.chapter(0)}
      className="inline-block text-white hover:text-white bg-mumuki-rose hover:bg-mumuki-rose-darken hover:underline px-4 py-2 rounded"
    >
      {t("startPracticing")}
    </Link>
  );
};
