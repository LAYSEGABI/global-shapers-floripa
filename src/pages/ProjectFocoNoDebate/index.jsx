// A base da página vem primeiro para que o CSS das seções (importado depois) possa sobrescrevê-la.
import "./FocoNoDebate.css";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import PageTitle from "../../components/shared/PageTitle";
import Cabecalho from "./components/Cabecalho/Cabecalho";
import Hero from "./components/Hero/Hero";
import OQueE from "./components/OQueE/OQueE";
import Episodios from "./components/Episodios/Episodios";
import PontoEmComum from "./components/PontoEmComum/PontoEmComum";
import QuemFaz from "./components/QuemFaz/QuemFaz";
import Acompanhe from "./components/Acompanhe/Acompanhe";
import Rodape from "./components/Rodape/Rodape";

// Landing page do Foco no Debate (/projetos/foco-no-debate).
// Todas as classes desta página usam o prefixo "fnd-" para não colidir com o CSS global.
// Esta rota não usa a Navbar nem o Footer do site (ver App.jsx): o header é o <Cabecalho />
// e o rodapé é o <Rodape />.
function ProjectFocoNoDebate() {
  const { t } = useTranslation();

  // A barra de rolagem principal e o scroll-padding são do <html>: marcamos o <html>
  // só enquanto a página está aberta (estilos em FocoNoDebate.css).
  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("fnd-html");
    return () => html.classList.remove("fnd-html");
  }, []);

  return (
    <div className="fnd-page">
      <PageTitle title={t("pages.focoNoDebate.title")} />
      <Cabecalho />
      <Hero />
      <OQueE />
      <Episodios />
      <PontoEmComum />
      <QuemFaz />
      <Acompanhe />
      <Rodape />
    </div>
  );
}

export default ProjectFocoNoDebate;
