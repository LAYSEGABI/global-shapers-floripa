import { useTranslation } from "react-i18next";
import "./Hero.css";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="sl-hero" aria-labelledby="sl-hero-titulo">
      {/* Decoração */}
      <div className="sl-mancha sl-hero__mancha sl-hero__mancha--1" aria-hidden="true">
        <div className="sl-mancha__pontos" />
      </div>
      <div className="sl-mancha sl-hero__mancha sl-hero__mancha--2" aria-hidden="true">
        <div className="sl-mancha__pontos" />
      </div>
      <div className="sl-estrela sl-estrela--girando sl-hero__estrela sl-hero__estrela--1" aria-hidden="true" />
      <div className="sl-estrela sl-estrela--girando sl-hero__estrela sl-hero__estrela--2" aria-hidden="true" />
      <div className="sl-estrela sl-estrela--girando sl-hero__estrela sl-hero__estrela--3" aria-hidden="true" />
      <div className="sl-estrela sl-estrela--pequena sl-estrela--girando sl-hero__estrela sl-hero__estrela--4" aria-hidden="true" />

      <div className="sl-hero__conteudo">
        <p className="sl-hero__selo">{t("shapersLab.hero.selo")}</p>

        <div className="sl-hero__balao">
          <h1 id="sl-hero-titulo" className="sl-hero__titulo">
            <span className="sl-hero__titulo-linha sl-hero__titulo-linha--1">
              {t("shapersLab.hero.tituloLinha1")}
            </span>{" "}
            <span className="sl-hero__titulo-linha sl-hero__titulo-linha--2">
              {t("shapersLab.hero.tituloLinha2")}
            </span>
          </h1>
        </div>

        <p className="sl-hero__frase">
          <span className="sl-hero__frase-destaque">{t("shapersLab.hero.fraseDestaque")}</span>{" "}
          {t("shapersLab.hero.fraseResto")}
        </p>

        <p className="sl-hero__descricao">{t("shapersLab.hero.descricao")}</p>

        <div className="sl-hero__botoes">
          <a href="#sl-jornada" className="sl-hero__botao sl-hero__botao--cheio">
            {t("shapersLab.hero.botaoJornada")}
          </a>
          <a href="#sl-participar" className="sl-hero__botao sl-hero__botao--contorno">
            {t("shapersLab.hero.botaoParticipar")}
          </a>
        </div>
      </div>
    </section>
  );
}
