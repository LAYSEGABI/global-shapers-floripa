import { useTranslation } from "react-i18next";
import PageTitle from "../../components/shared/PageTitle";

// Placeholder: só valida a rota. O conteúdo da landing page vem depois.
function ProjectEcoTrilhas() {
  const { t } = useTranslation();
  const title = t("pages.ecotrilhas.title");

  return (
    <section className="container page-offset">
      <PageTitle title={title} />
      <h1>{title}</h1>
    </section>
  );
}

export default ProjectEcoTrilhas;
