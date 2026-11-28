import { useTranslation } from "react-i18next";
import { useChapter } from "../../routing/scopeContext";
import { paths } from "../../routing/paths";
import { Description } from "../Description";
import { NotFound } from "../NotFound";
import { PageLayout } from "../PageLayout";
import { Heading1 } from "../Title";

export const Appendix = () => {
  const { t } = useTranslation();
  const { chapter, chapterIndex } = useChapter();

  if (!chapter.appendix) return <NotFound backTo={paths.chapter(chapterIndex)} />;

  return (
    <PageLayout>
      <Heading1>
        {t("appendix")}: {chapter.name}
      </Heading1>
      <Description className="prose max-w-none">{chapter.appendix}</Description>
    </PageLayout>
  );
};
