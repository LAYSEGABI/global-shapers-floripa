import { Fragment } from "react";
import { useTranslation } from "react-i18next";
import "./Faixa.css";

// Chaves numeradas em shapersLab.faixa (p1 … p5), na ordem em que aparecem.
const PALAVRAS = ["p1", "p2", "p3", "p4", "p5"];

/*
 * Um grupo com as 5 palavras. A seta "de emenda" no fim só aparece no letreiro do
 * celular, entre o fim de uma cópia e o começo da outra.
 */
function Grupo({ copia = false }) {
  const { t } = useTranslation();

  return (
    <p className={`sl-faixa__grupo${copia ? " sl-faixa__grupo--copia" : ""}`} aria-hidden={copia || undefined}>
      {PALAVRAS.map((chave, i) => (
        <Fragment key={chave}>
          {i > 0 && (
            <span className="sl-faixa__seta" aria-hidden="true">
              →
            </span>
          )}
          <span className="sl-faixa__palavra">{t(`shapersLab.faixa.${chave}`)}</span>
        </Fragment>
      ))}
      <span className="sl-faixa__seta sl-faixa__seta--emenda" aria-hidden="true">
        →
      </span>
    </p>
  );
}

export default function Faixa() {
  return (
    <div className="sl-faixa">
      {/*
        No celular (sem reduced motion) o trilho corre em loop até -50%; ver Faixa.css.
        4 grupos (2 por metade): um grupo sozinho tem 474–653px e não cobriria uma tela de
        767px; dois têm ≥ 948px. Só o primeiro é lido pelo leitor de tela.
      */}
      <div className="sl-faixa__trilho">
        <Grupo />
        <Grupo copia />
        <Grupo copia />
        <Grupo copia />
      </div>
    </div>
  );
}
