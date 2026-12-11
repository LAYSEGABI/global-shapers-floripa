// src/pages/Projects/index.jsx

import { useTranslation } from "react-i18next";
import PageTitle from "../../components/shared/PageTitle";

function Projects() {
  const { t } = useTranslation();

  return (
    <section className="container page-offset">
      <PageTitle title={t("pages.projects.title")} />
      <h1>Nossos Projetos</h1>
      <p>Aqui ficarão todos os detalhes completos dos projetos: Ecotrilhas, Foco no Debate, Shaper Lab, etc.</p>
    </section>
  );
}

export default Projects;
