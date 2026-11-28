import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { PageLayout } from "./PageLayout";

type NotFoundProps = {
  /** A dónde lleva el botón de volver. Por defecto, al inicio del libro. */
  backTo?: string;
};

export const NotFound = ({ backTo = "/" }: NotFoundProps) => {
  const { t } = useTranslation();

  return (
    <PageLayout>
      <div className="bg-white border rounded-lg p-8 my-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          {t("notFound", { defaultValue: "¡Ups! La página no existe" })}
        </h2>
        <p className="text-gray-600 mb-6">
          {t("notFoundExplanation", {
            defaultValue: "Fijate si escribiste bien la dirección.",
          })}
        </p>
        <Link
          to={backTo}
          className="inline-block bg-mumuki-rose hover:bg-mumuki-rose-darken text-white px-5 py-2.5 rounded font-medium"
        >
          {t("goBack", { defaultValue: "Volver" })}
        </Link>
      </div>
    </PageLayout>
  );
};
