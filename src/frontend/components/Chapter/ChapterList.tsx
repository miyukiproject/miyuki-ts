import { useTranslation } from "react-i18next";
import { ChapterCard } from "./ChapterCard";
import { Heading2 } from "../Title";
import { useContent } from "../../contexts/ContentContext";

export const ChapterList = () => {
  const { t } = useTranslation();
  const { getBook } = useContent();
  const book = getBook();
  if (!book) return;
  return (
    <section className="lg:w-2/3 mx-auto">
      <Heading2>{t("chapters")}</Heading2>
      <div className="space-y-8">
        {book.chapters.map((chapter, index) => (
          <ChapterCard key={index} index={index} chapter={chapter} />
        ))}
      </div>
    </section>
  );
};
