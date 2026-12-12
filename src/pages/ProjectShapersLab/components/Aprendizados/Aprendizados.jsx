import { useTranslation } from "react-i18next";
import { aprendizados } from "../../../../data/shapersLab";
import boca from "../../../../assets/Images/ShapersLab/sl-boca.webp";
import useRevelar from "../../../../hooks/useRevelar";
import "./Aprendizados.css";

// Mesmo Instagram usado no Footer do site.
const INSTAGRAM_GSF = "https://www.instagram.com/globalshapersfloripa/";

export default function Aprendizados() {
  const { t } = useTranslation();
  const revelar = useRevelar({ prefixo: "sl" });

  return (
    <section id="sl-aprendizados" className="sl-aprendizados" aria-labelledby="sl-aprendizados-titulo">
      <div className="sl-mancha sl-aprendizados__mancha" aria-hidden="true">
        <div className="sl-mancha__pontos" />
      </div>

      <div className="sl-aprendizados__conteudo">
        <div className="sl-aprendizados__cabecalho sl-subir" ref={revelar}>
          <div className="sl-aprendizados__titulo-grupo">
            <h2 id="sl-aprendizados-titulo" className="sl-aprendizados__titulo">
              <span className="sl-aprendizados__titulo-linha sl-aprendizados__titulo-linha--1">
                {t("shapersLab.aprendizados.tituloLinha1")}
              </span>{" "}
              <span className="sl-aprendizados__titulo-linha sl-aprendizados__titulo-linha--2">
                {t("shapersLab.aprendizados.tituloLinha2")}
              </span>
            </h2>
            <img
              className="sl-aprendizados__boca"
              src={boca}
              alt=""
              aria-hidden="true"
              width="407"
              height="500"
            />
          </div>

          <a
            className="sl-aprendizados__link"
            href={INSTAGRAM_GSF}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("shapersLab.aprendizados.linkInstagram")}
          </a>
        </div>

        <div className="sl-aprendizados__grade">
          {aprendizados.map(({ id, tema }) => (
            <figure className="sl-aprendizados__item" key={id}>
              <div className={`sl-aprendizados__balao sl-aprendizados__balao--${tema}`}>
                <blockquote className="sl-aprendizados__frase">
                  {t(`shapersLab.aprendizados.itens.${id}.frase`)}
                </blockquote>
                <span className="sl-aprendizados__rabinho" aria-hidden="true" />
              </div>
              <figcaption className="sl-aprendizados__legenda">
                <strong className="sl-aprendizados__encontro">
                  {t(`shapersLab.aprendizados.itens.${id}.encontro`)}
                </strong>
                {` · ${t(`shapersLab.aprendizados.itens.${id}.edicao`)}`}
              </figcaption>
            </figure>
          ))}
        </div>

        <figure className="sl-aprendizados__fechamento">
          <blockquote className="sl-aprendizados__fechamento-frase">
            <span className="sl-aprendizados__fechamento-parte1">
              {t("shapersLab.aprendizados.fechamento.parte1")}
            </span>{" "}
            <span className="sl-aprendizados__fechamento-parte2">
              {t("shapersLab.aprendizados.fechamento.parte2")}
            </span>
          </blockquote>
          <figcaption className="sl-aprendizados__fechamento-legenda">
            {t("shapersLab.aprendizados.fechamento.legenda")}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
