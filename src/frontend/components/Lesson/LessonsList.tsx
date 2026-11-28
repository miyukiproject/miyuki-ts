import { Heading2 } from "../Title";
import { useTranslation } from "react-i18next";
import { LessonCard } from "./LessonCard";
import { useChapter } from "../../routing/scopeContext";

export const LessonsList = () => {
  const { t } = useTranslation();
  const { chapter, chapterIndex } = useChapter();

  return (
    <section>
      <Heading2>{t("lessons")}</Heading2>

      {chapter.lessons.map((lesson, index) => (
        <LessonCard
          key={index}
          chapterIndex={chapterIndex}
          lesson={lesson}
          lessonIndex={index}
        />
      ))}
    </section>
  );
};
