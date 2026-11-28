import { Link } from "react-router-dom";
import { useChapter } from "../routing/scopeContext";
import { paths } from "../routing/paths";
import { Heading3 } from "./Title";
import { useTranslation } from "react-i18next";

export const AppendixLink = () => {
  const { t } = useTranslation();
  const { chapter, chapterIndex } = useChapter();

  if (!chapter.appendix) return null;

  return (
    <section className="mt-10">
      <Heading3>{t("appendix")}</Heading3>

      <p className="text-gray-600">
        {t("appendixTeaser")}{" "}
        <Link
          to={paths.appendix(chapterIndex)}
          className="text-blue-600 hover:underline"
        >
          {t("appendixLink")}
        </Link>
      </p>
    </section>
  );
};
