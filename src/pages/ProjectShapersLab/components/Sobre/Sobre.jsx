import { useTranslation } from "react-i18next";
import useRevelar from "../../../../hooks/useRevelar";
import "./Sobre.css";

// Chaves numeradas em shapersLab.sobre.numeros (n1 … n6), na ordem da grade.
const NUMEROS = ["n1", "n2", "n3", "n4", "n5", "n6"];

export default function Sobre() {
  const { t } = useTranslation();
  const revelar = useRevelar({ prefixo: "sl" });

  return (
    <section className="sl-sobre" aria-labelledby="sl-sobre-titulo">
      <div className="sl-sobre__conteudo">
        <div className="sl-sobre__topo sl-subir" ref={revelar}>
          <h2 id="sl-sobre-titulo" className="sl-sobre__titulo">
            <span className="sl-sobre__titulo-destaque">{t("shapersLab.sobre.tituloDestaque")}</span>{" "}
            {t("shapersLab.sobre.tituloMeio")}{" "}
            <span className="sl-sobre__titulo-fundo">{t("shapersLab.sobre.tituloFundo")}</span>
          </h2>

          <div className="sl-sobre__texto">
            <p className="sl-sobre__paragrafo">{t("shapersLab.sobre.p1")}</p>
            <p className="sl-sobre__paragrafo">{t("shapersLab.sobre.p2")}</p>

            <div className="sl-sobre__dado">
              <p className="sl-sobre__dado-numero">{t("shapersLab.sobre.dado.numero")}</p>
              <div className="sl-sobre__dado-texto">
                <p className="sl-sobre__dado-frase">{t("shapersLab.sobre.dado.texto")}</p>
                <p className="sl-sobre__dado-fonte">{t("shapersLab.sobre.dado.fonte")}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Número e rótulo ficam juntos no <dt>: o leitor de tela lê "5 encontros" como um termo só. */}
        <dl className="sl-sobre__numeros">
          {NUMEROS.map((chave) => (
            <div className="sl-sobre__numero" key={chave}>
              <dt className="sl-sobre__numero-termo">
                <span className="sl-sobre__numero-valor">{t(`shapersLab.sobre.numeros.${chave}.valor`)}</span>{" "}
                <span className="sl-sobre__numero-rotulo">{t(`shapersLab.sobre.numeros.${chave}.rotulo`)}</span>
              </dt>
              <dd className="sl-sobre__numero-descricao">
                {t(`shapersLab.sobre.numeros.${chave}.descricao`)}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
