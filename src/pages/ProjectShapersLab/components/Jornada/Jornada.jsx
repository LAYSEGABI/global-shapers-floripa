import { useTranslation } from "react-i18next";
import { jornada2026, ANO_JORNADA } from "../../../../data/shapersLab";
import useRevelar from "../../../../hooks/useRevelar";
import "./Jornada.css";

const doisDigitos = (n) => String(n).padStart(2, "0");

export default function Jornada() {
  const { t, i18n } = useTranslation();
  const revelar = useRevelar({ prefixo: "sl" });

  // Ex.: "10 de set." (pt), "Sep 10" (en), "10 sept" (es).
  const formatoData = new Intl.DateTimeFormat(i18n.language, { day: "numeric", month: "short" });
  const horario = t("shapersLab.jornada.horario");
  const online = t("shapersLab.jornada.online");

  return (
    <section id="sl-jornada" className="sl-jornada" aria-labelledby="sl-jornada-titulo">
      <div className="sl-mancha sl-jornada__mancha" aria-hidden="true">
        <div className="sl-mancha__pontos" />
      </div>

      <div className="sl-jornada__conteudo">
        <div className="sl-jornada__cabecalho sl-subir" ref={revelar}>
          <p className="sl-jornada__selo">{t("shapersLab.jornada.selo")}</p>
          <h2 id="sl-jornada-titulo" className="sl-jornada__titulo">
            <span className="sl-jornada__titulo-linha sl-jornada__titulo-linha--1">
              {t("shapersLab.jornada.tituloLinha1")}
            </span>{" "}
            <span className="sl-jornada__titulo-linha sl-jornada__titulo-linha--2">
              {t("shapersLab.jornada.tituloLinha2")}
            </span>
          </h2>
          <p className="sl-jornada__descricao">{t("shapersLab.jornada.descricao")}</p>
        </div>

        {/* O número visível é decorativo (aria-hidden): o leitor de tela usa a numeração do próprio <ol>.
            role="list" mantém a semântica de lista no Safari/VoiceOver, que a remove com list-style: none. */}
        <ol className="sl-jornada__lista" role="list">
          {jornada2026.map(({ id, dia, mes }, i) => {
            const data = new Date(ANO_JORNADA, mes - 1, dia);
            return (
              <li className="sl-jornada__item" key={id}>
                <span className="sl-jornada__numero" aria-hidden="true">
                  {i + 1}
                </span>
                <div className="sl-jornada__texto">
                  <p className="sl-jornada__verbo">{t(`shapersLab.jornada.itens.${id}.verbo`)}</p>
                  <p className="sl-jornada__tema">{t(`shapersLab.jornada.itens.${id}.tema`)}</p>
                  <p className="sl-jornada__data">
                    <time dateTime={`${ANO_JORNADA}-${doisDigitos(mes)}-${doisDigitos(dia)}`}>
                      {formatoData.format(data)}
                    </time>
                    {` · ${horario} · ${online}`}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
