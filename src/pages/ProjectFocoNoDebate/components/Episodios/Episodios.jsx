import { useTranslation } from "react-i18next";
import { Tv } from "lucide-react";
import { FND_EPISODIOS, FND_TRILHAS } from "../../../../data/focoNoDebate";
import Pendente from "../Pendente/Pendente";
import Trilha from "./Trilha";
import "./Episodios.css";

export default function Episodios() {
  const { t } = useTranslation();

  return (
    <section id="episodios" className="fnd-episodios" aria-labelledby="fnd-episodios-titulo">
      <div className="fnd-pontos fnd-episodios__pontos" aria-hidden="true" />

      <div className="fnd-container fnd-episodios__conteudo">
        <header className="fnd-episodios__cabecalho">
          <span className="fnd-selo fnd-selo--laranja">
            <Tv size={18} aria-hidden="true" />
            {t("focoNoDebate.episodios.selo")}
          </span>
          <h2 id="fnd-episodios-titulo" className="fnd-episodios__titulo">
            <span className="fnd-episodios__titulo-parte fnd-episodios__titulo-parte--branca">
              {t("focoNoDebate.episodios.tituloParte1")}
            </span>{" "}
            <span className="fnd-episodios__titulo-parte fnd-episodios__titulo-parte--laranja">
              {t("focoNoDebate.episodios.tituloParte2")}
            </span>
          </h2>
          <p className="fnd-episodios__descricao">{t("focoNoDebate.episodios.descricao")}</p>
          <Pendente tom="escuro" rotulo={t("focoNoDebate.pendente.rotulo")} className="fnd-episodios__pendente">
            {t("focoNoDebate.pendente.modulos")}
          </Pendente>
        </header>

        {FND_TRILHAS.map((id) => (
          <Trilha key={id} id={id} episodios={FND_EPISODIOS.filter((ep) => ep.trilha === id)} />
        ))}
      </div>
    </section>
  );
}
