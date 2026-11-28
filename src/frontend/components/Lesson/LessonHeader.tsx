import { useTranslation } from "react-i18next";
import { Heading1 } from "../Title";
import { useChapter, useLesson } from "../../routing/scopeContext";

export const LessonHeader = () => {
  const { t } = useTranslation();
  const { chapter } = useChapter();
  const { lesson, lessonIndex } = useLesson();

  return (
    <div className="flex justify-between items-center mb-6">
      <Heading1>
        {t("lessonTitle", { number: lessonIndex + 1, name: lesson.name })}
      </Heading1>
      <div className="text-4xl font-bold">
        <i className={`da da-${chapter.language.name}`}></i>
      </div>
    </div>
  );
};
