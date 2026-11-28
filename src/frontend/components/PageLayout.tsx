import { useTranslation } from "react-i18next";
import { Breadcrumbs } from "../Breadcrumbs";
import { useContent } from "../contexts/ContentContext";
import Footer from "../Footer";

type PageLayoutProps = {
  children: React.ReactNode;
}

export const PageLayout = ({ children }: PageLayoutProps) => {
  const { t } = useTranslation()
  const { isLoading } = useContent();

  if (isLoading) {
    return (
        <div className="flex flex-col items-center justify-center py-20 text-gray-500">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-mumuki-rose mb-4" />
          <p>{t("loading", { defaultValue: "Cargando..." })}</p>
        </div>
    );
  }

  return (
    <main className={`p-6 container`}>
      <Breadcrumbs />
      {children}
      <Footer />
    </main>
  );
};
