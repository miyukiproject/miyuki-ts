import { useTranslation } from "react-i18next";
import { Description } from "../Description";
import { Heading1 } from "../Title";
import { useChapter } from "../../routing/scopeContext";

export const ChapterHeader = () => {
  const { t } = useTranslation();
  const { chapter, chapterIndex } = useChapter();

  return (
    <header className="mb-8">
      <Heading1>
        {t("chapterTitle", { number: chapterIndex + 1, name: chapter.name })}
      </Heading1>

      <Description className="bg-white p-4 flex gap-4">
        {chapter.description}
      </Description>
    </header>
  );
};
