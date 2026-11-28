import { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { useContent } from "../contexts/ContentContext";
import { useProgress } from "../contexts/ProgressContext";

export const FullPageSpinner = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-500">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-mumuki-rose mb-4" />
      <p>{t("loading", { defaultValue: "Cargando" })}...</p>
    </div>
  );
};

const NoBooks = () => {
  const { t } = useTranslation();
  return (
    <div className="flex flex-col items-center justify-center py-20 text-gray-600">
      <p>{t("noBooks", { defaultValue: "No hay libros cargados." })}</p>
    </div>
  );
};

/**
 * Bloquea el render hasta que el contenido esté cargado y haya un libro activo
 * Todo lo que esté debajo puede usar `useActiveBook()` sin chequear undefined
 * Los errores de carga pasan directo al ErrorBoundary
 */
export const ContentGate = ({ children }: { children: ReactNode }) => {
  const { status, error, activeBookId } = useContent();

  if (status === "loading") return <FullPageSpinner />;
  if (status === "error")
    throw error ?? new Error("No se pudo cargar el contenido");
  if (!activeBookId) return <NoBooks />;

  return children;
};

/**
 * Bloquea el render hasta la primera carga del progreso del libro activo
 * Las recargas posteriores (por ejemplo al cambiar de archivo de progreso) no desmontan la app
 */
export const ProgressGate = ({ children }: { children: ReactNode }) => {
  const { isReady } = useProgress();
  if (!isReady) return <FullPageSpinner />;
  return children;
};
