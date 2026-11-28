import { Link, useParams } from "react-router-dom"
import { Heading3 } from "./Title"
import { useTranslation } from "react-i18next";

export const AppendixLink = () => {
  const { t } = useTranslation();
  const { chapterId } = useParams()
    
    return <section className="mt-10">
        <Heading3>{t("appendix")}</Heading3>

        <p className="text-gray-600">
            {t("appendixTeaser")}{" "}
            <Link
                to={`/chapters/${chapterId}/appendix`}
                className="text-blue-600 hover:underline">
                {t("appendixLink")}
            </Link>
        </p>
    </section>
}