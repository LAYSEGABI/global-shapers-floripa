import { useTranslation } from "react-i18next";
import { Tv } from "lucide-react";
import { FND_EPISODIOS, FND_TRILHAS } from "../../../../data/focoNoDebate";
import Trilha from "./Trilha";
import ContadorEpisodios from "./ContadorEpisodios";
import { useEntrada, ordem } from "../../entrada";
import "./Episodios.css";

// Marca o lugar do número na frase traduzida ("{{total}} episódios,") para trocar pelo contador.
const MARCA_DO_TOTAL = "\u0000";

export default function Episodios() {
  const { t } = useTranslation();
  const entrada = useEntrada();
  const total = FND_EPISODIOS.length;
  const [antesDoTotal, depoisDoTotal = ""] = t("focoNoDebate.episodios.tituloParte1", {
    total: MARCA_DO_TOTAL,
  }).split(MARCA_DO_TOTAL);

  return (
    <section id="episodios" className="fnd-episodios" aria-labelledby="fnd-episodios-titulo">
      <div className="fnd-pontos fnd-episodios__pontos" aria-hidden="true" />

      <div className="fnd-container fnd-episodios__conteudo">
        <header className="fnd-episodios__cabecalho" ref={entrada}>
          <span className="fnd-selo fnd-selo--laranja fnd-entra" style={ordem(0)}>
            <Tv size={18} aria-hidden="true" />
            {t("focoNoDebate.episodios.selo")}
          </span>
          <h2 id="fnd-episodios-titulo" className="fnd-episodios__titulo fnd-entra" style={ordem(1)}>
            <span className="fnd-episodios__titulo-parte fnd-episodios__titulo-parte--branca">
              {antesDoTotal}
              <ContadorEpisodios total={total} />
              {depoisDoTotal}
            </span>{" "}
            <span className="fnd-episodios__titulo-parte fnd-episodios__titulo-parte--laranja">
              {t("focoNoDebate.episodios.tituloParte2")}
            </span>
          </h2>
          <p className="fnd-episodios__descricao fnd-entra" style={ordem(2)}>{t("focoNoDebate.episodios.descricao")}</p>
        </header>

        {FND_TRILHAS.map((id) => (
          <Trilha key={id} id={id} episodios={FND_EPISODIOS.filter((ep) => ep.trilha === id)} />
        ))}
      </div>
    </section>
  );
}
