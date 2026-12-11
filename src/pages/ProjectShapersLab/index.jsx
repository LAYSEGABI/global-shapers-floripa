// A base da página vem primeiro para que o CSS das seções (importado depois) possa sobrescrevê-la.
import "./ShapersLab.css";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import PageTitle from "../../components/shared/PageTitle";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Faixa from "./components/Faixa/Faixa";
import Sobre from "./components/Sobre/Sobre";
import Jornada from "./components/Jornada/Jornada";
import Aprendizados from "./components/Aprendizados/Aprendizados";
import PrimeiraEdicao from "./components/PrimeiraEdicao/PrimeiraEdicao";
import Pesquisa from "./components/Pesquisa/Pesquisa";
import Participar from "./components/Participar/Participar";

// Landing page do Shapers Lab (/projetos/shapers-lab).
// Todas as classes desta página usam o prefixo "sl-" para não colidir com o CSS global.
// Esta rota não usa a Navbar do site (ver App.jsx): o header é o <Header />.
function ProjectShapersLab() {
  const { t } = useTranslation();

  // O scroll-padding-top do global.css é do <html>: marcamos o <html> só enquanto
  // a página está aberta (estilos em ShapersLab.css).
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("sl-html");
    return () => html.classList.remove("sl-html");
  }, []);

  return (
    <div className="sl-page">
      <PageTitle title={t("pages.shapersLab.title")} />
      <Header />
      <Hero />
      <Faixa />
      <Sobre />
      <Jornada />
      <Aprendizados />
      <PrimeiraEdicao />
      <Pesquisa />
      <Participar />
    </div>
  );
}

export default ProjectShapersLab;
