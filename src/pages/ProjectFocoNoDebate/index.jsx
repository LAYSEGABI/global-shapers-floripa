import { useTranslation } from "react-i18next";
import PageTitle from "../../components/shared/PageTitle";

// Placeholder: só valida a rota. O conteúdo da landing page vem depois.
function ProjectFocoNoDebate() {
  const { t } = useTranslation();
  const title = t("pages.focoNoDebate.title");

  return (
    <section className="container page-offset">
      <PageTitle title={title} />
      <h1>{title}</h1>
    </section>
  );
}

export default ProjectFocoNoDebate;
