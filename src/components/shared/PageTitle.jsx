import { useTranslation } from "react-i18next";

// Título da aba no padrão "Nome da página | Global Shapers Florianópolis".
// O React 19 move o <title> para o <head> automaticamente.
export default function PageTitle({ title }) {
  const { t } = useTranslation();

  return <title>{`${title} | ${t("pages.siteName")}`}</title>;
}
