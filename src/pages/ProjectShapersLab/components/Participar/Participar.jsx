import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { linkQueroSerShaper, linkQueroFacilitar } from "../../../../data/shapersLab";
import cerebro from "../../../../assets/Images/ShapersLab/sl-cerebro.webp";
import useRevelar from "../../../../hooks/useRevelar";
import "./Participar.css";

// Link interno → <Link>; externo (http) → nova aba; mailto/tel → <a> normal.
function BotaoLink({ href, className, children }) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {children}
      </Link>
    );
  }
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
}

export default function Participar() {
  const { t } = useTranslation();
  const revelar = useRevelar({ prefixo: "sl" });

  return (
    <section id="sl-participar" className="sl-participar" aria-labelledby="sl-participar-titulo">
      {/* Decoração */}
      <div className="sl-mancha sl-participar__mancha" aria-hidden="true">
        <div className="sl-mancha__pontos" />
      </div>
      <img
        className="sl-participar__cerebro"
        src={cerebro}
        alt=""
        aria-hidden="true"
        width="500"
        height="413"
        loading="lazy"
      />
      <div className="sl-estrela sl-participar__estrela sl-participar__estrela--grande" aria-hidden="true" />
      <div
        className="sl-estrela sl-estrela--pequena sl-participar__estrela sl-participar__estrela--pequena"
        aria-hidden="true"
      />

      <div className="sl-participar__conteudo">
        <div className="sl-participar__balao sl-subir" ref={revelar}>
          <h2 id="sl-participar-titulo" className="sl-participar__titulo">
            <span className="sl-participar__titulo-linha">{t("shapersLab.participar.tituloLinha1")}</span>{" "}
            <span className="sl-participar__titulo-linha">
              <span className="sl-participar__titulo-destaque">{t("shapersLab.participar.tituloDestaque")}</span>{" "}
              {t("shapersLab.participar.tituloResto")}
            </span>
          </h2>
          <span className="sl-participar__rabinho" aria-hidden="true" />
        </div>

        <p className="sl-participar__descricao">{t("shapersLab.participar.descricao")}</p>

        <div className="sl-participar__botoes">
          <BotaoLink href={linkQueroSerShaper} className="sl-participar__botao sl-participar__botao--shaper">
            {t("shapersLab.participar.botaoShaper")}
          </BotaoLink>
          <BotaoLink href={linkQueroFacilitar} className="sl-participar__botao sl-participar__botao--facilitar">
            {t("shapersLab.participar.botaoFacilitar")}
          </BotaoLink>
        </div>
      </div>
    </section>
  );
}
