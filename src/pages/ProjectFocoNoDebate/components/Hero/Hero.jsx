import { Link } from "react-router-dom";
import { Trans, useTranslation } from "react-i18next";
import { Play } from "lucide-react";
import logo from "../../../../assets/Logos/logo-foco-no-debate.png";
import { FND_HERO_PERGUNTAS, FND_LINKS, urlDoEpisodio } from "../../../../data/focoNoDebate";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="fnd-hero" aria-labelledby="fnd-hero-titulo">
      <div className="fnd-hero__palco">
        <div className="fnd-hero__circulos" aria-hidden="true">
          <span className="fnd-hero__circulo fnd-hero__circulo--laranja" />
          <span className="fnd-hero__circulo fnd-hero__circulo--bege" />
          <span className="fnd-hero__circulo fnd-hero__circulo--petroleo" />
        </div>
        <div className="fnd-pontos fnd-hero__pontos" aria-hidden="true" />

        <div className="fnd-container fnd-hero__conteudo">
          <div className="fnd-hero__texto">
            <img
              className="fnd-hero__logo"
              src={logo}
              alt={t("focoNoDebate.logoAlt")}
              width="900"
              height="442"
            />

            <h1 id="fnd-hero-titulo" className="fnd-hero__titulo">
              <span className="fnd-hero__titulo-linha fnd-hero__titulo-linha--1">
                {t("focoNoDebate.hero.tituloLinha1")}
              </span>{" "}
              <span className="fnd-hero__titulo-linha fnd-hero__titulo-linha--2">
                {t("focoNoDebate.hero.tituloLinha2")}
              </span>
            </h1>

            <p className="fnd-hero__descricao">
              <Trans i18nKey="focoNoDebate.hero.descricao" components={{ strong: <strong /> }} />
            </p>

            <div className="fnd-hero__acoes">
              <a
                className="fnd-botao fnd-botao--cheio"
                href={FND_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Play size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                {t("focoNoDebate.hero.assistir")}
              </a>
              <Link className="fnd-botao fnd-botao--contorno" to="#ponto-em-comum">
                {t("focoNoDebate.hero.conhecerPontoEmComum")}
              </Link>
            </div>
          </div>

          <div className="fnd-hero__perguntas-area">
            <ul className="fnd-hero__perguntas" aria-label={t("focoNoDebate.hero.perguntasAria")}>
              {FND_HERO_PERGUNTAS.map(({ n, lado, rotacao, tom }) => {
                const pergunta = t(`focoNoDebate.episodios.perguntas.${n}`);

                return (
                  <li key={n} className={`fnd-hero__pergunta fnd-hero__pergunta--${lado}`}>
                    <a
                      className={`fnd-hero__pergunta-link fnd-hero__pergunta-link--${tom}`}
                      href={urlDoEpisodio(n)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={t("focoNoDebate.episodios.capaAria", { n, pergunta })}
                      style={{ "--fnd-rotacao": `${rotacao}deg` }}
                    >
                      <span className="fnd-hero__pergunta-ep">
                        {t("focoNoDebate.episodios.rotuloEp", { n })}
                      </span>
                      <span className="fnd-hero__pergunta-texto">
                        <span className="fnd-hero__pergunta-faixa">{pergunta}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
