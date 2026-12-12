import { Trans, useTranslation } from "react-i18next";
import { Info, Target, TriangleAlert } from "lucide-react";
import { useEntrada, ordem } from "../../entrada";
import "./OQueE.css";

export default function OQueE() {
  const { t } = useTranslation();
  const entrada = useEntrada();

  return (
    <section id="o-que-e" className="fnd-oquee" aria-labelledby="fnd-oquee-titulo">
      <div className="fnd-container fnd-oquee__grade">
        <div className="fnd-oquee__texto" ref={entrada}>
          <h2 id="fnd-oquee-titulo" className="fnd-selo fnd-selo--petroleo fnd-entra" style={ordem(0)}>
            <Info size={18} aria-hidden="true" />
            {t("focoNoDebate.oQueE.titulo")}
          </h2>
          <p className="fnd-oquee__destaque fnd-entra" style={ordem(1)}>{t("focoNoDebate.oQueE.destaque")}</p>
          <p className="fnd-oquee__corpo fnd-entra" style={ordem(2)}>
            <Trans i18nKey="focoNoDebate.oQueE.texto" components={{ strong: <strong /> }} />
          </p>

          <p className="fnd-oquee__para-quem fnd-entra" style={ordem(3)}>
            <span className="fnd-oquee__para-quem-selo">{t("focoNoDebate.oQueE.paraQuem")}</span>
            {t("focoNoDebate.oQueE.paraQuemTexto")}
          </p>
        </div>

        <div className="fnd-oquee__cartao" ref={entrada}>
          <div className="fnd-oquee__bloco fnd-entra" style={ordem(0)}>
            <h3 className="fnd-oquee__bloco-titulo fnd-oquee__bloco-titulo--desafio">
              <TriangleAlert size={18} aria-hidden="true" />
              {t("focoNoDebate.oQueE.desafioTitulo")}
            </h3>
            <p>{t("focoNoDebate.oQueE.desafioTexto")}</p>
          </div>
          <div className="fnd-oquee__bloco fnd-oquee__bloco--objetivo fnd-entra" style={ordem(1)}>
            <h3 className="fnd-oquee__bloco-titulo fnd-oquee__bloco-titulo--objetivo">
              <Target size={18} aria-hidden="true" />
              {t("focoNoDebate.oQueE.objetivoTitulo")}
            </h3>
            <p>{t("focoNoDebate.oQueE.objetivoTexto")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
