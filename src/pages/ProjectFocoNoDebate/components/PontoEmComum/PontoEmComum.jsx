import { Trans, useTranslation } from "react-i18next";
import { Check, MessageCircle } from "lucide-react";
import { useEntrada, ordem } from "../../entrada";
import "./PontoEmComum.css";

const PRINCIPIOS = ["argumento", "dialogo", "neutro"];
const ITENS_EDICAO = ["inscricoes", "capacitacao", "temas", "tempo"];

// Linhas "X ≠ Y". O "≠" é decorativo; leitores de tela ouvem "não é".
const CONTRASTES = [
  { esquerda: "discordar", direita: "atacar" },
  { esquerda: "ouvir", direita: "concordar" },
];

// Quebra o título antes da última palavra ("Ponto em" / "Comum"): com as linhas
// definidas, a etiqueta branca (inline-block) fica da largura da linha mais longa.
function linhasDoTitulo(titulo) {
  const palavras = titulo.split(" ");
  if (palavras.length < 2) return [titulo];
  return [palavras.slice(0, -1).join(" "), palavras.at(-1)];
}

export default function PontoEmComum() {
  const { t } = useTranslation();
  const k = (chave) => t(`focoNoDebate.pontoEmComum.${chave}`);
  const entrada = useEntrada();

  return (
    <section id="ponto-em-comum" className="fnd-pec" aria-labelledby="fnd-pec-titulo">
      <div className="fnd-pontos fnd-pec__pontos" aria-hidden="true" />

      <div className="fnd-container fnd-pec__conteudo">
        <div className="fnd-pec__topo">
          <div className="fnd-pec__intro" ref={entrada}>
            <span className="fnd-selo fnd-selo--laranja fnd-selo--pequeno fnd-entra" style={ordem(0)}>
              <MessageCircle size={16} aria-hidden="true" />
              {k("selo")}
            </span>
            <h2 id="fnd-pec-titulo" className="fnd-pec__titulo fnd-entra" style={ordem(1)}>
              <span className="fnd-pec__titulo-faixa">
                {linhasDoTitulo(k("titulo")).map((linha, i) => (
                  <span key={linha} className="fnd-pec__titulo-linha">
                    {i > 0 && " "}
                    {linha}
                  </span>
                ))}
              </span>
            </h2>
            <p className="fnd-pec__descricao fnd-entra" style={ordem(2)}>{k("descricao")}</p>
          </div>

          <div className="fnd-pec__lemas" ref={entrada}>
            <p className="fnd-pec__citacao fnd-entra" style={ordem(0)}>{k("citacao")}</p>
            {CONTRASTES.map(({ esquerda, direita }, i) => (
              <p key={esquerda} className="fnd-pec__contraste fnd-entra" style={ordem(i + 1)}>
                <span className="fnd-pec__palavra fnd-pec__palavra--cheia">{k(esquerda)}</span>{" "}
                <span className="fnd-pec__diferente" aria-hidden="true">
                  ≠
                </span>
                <span className="fnd-sr-only">{k("diferenteDe")}</span>{" "}
                <span className="fnd-pec__palavra fnd-pec__palavra--contorno">{k(direita)}</span>
              </p>
            ))}
          </div>
        </div>

        <div className="fnd-pec__bloco" ref={entrada}>
          <h3 className="fnd-pec__subtitulo-bloco fnd-entra" style={ordem(0)}>
            {k("principiosTitulo")}
          </h3>
          <ul className="fnd-pec__principios">
            {PRINCIPIOS.map((id, i) => (
              <li key={id} className="fnd-pec__principio fnd-entra" style={ordem(i + 1)}>
                <h4 className="fnd-pec__principio-titulo">{k(`principios.${id}.titulo`)}</h4>
                <p>{k(`principios.${id}.texto`)}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="fnd-pec__edicao">
          <div className="fnd-pec__edicao-como" ref={entrada}>
            <h3 className="fnd-pec__subtitulo-bloco fnd-entra" style={ordem(0)}>
              {k("edicaoTitulo")}
            </h3>
            <ul className="fnd-pec__itens">
              {ITENS_EDICAO.map((id, i) => (
                <li key={id} className="fnd-pec__item fnd-entra" style={ordem(i + 1)}>
                  <span className="fnd-pec__check" aria-hidden="true">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  <p>{k(`edicaoItens.${id}`)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="fnd-pec__edicao-final" ref={entrada}>
            <div className="fnd-pec__final fnd-entra" style={ordem(0)}>
              <span className="fnd-pec__final-rotulo">{k("finalRotulo")}</span>
              <span className="fnd-pec__final-data">{k("finalData")}</span>
              <span>{k("finalLocal")}</span>
              <span className="fnd-pec__final-vencedor">{k("vencedor")}</span>
            </div>
            <p className="fnd-pec__segunda-edicao fnd-entra" style={ordem(1)}>
              <Trans i18nKey="focoNoDebate.pontoEmComum.segundaEdicao" components={{ strong: <strong /> }} />
            </p>
          </div>
        </div>

        {/* "Carimbo": a frase entra de scale 1.06 para 1, mantendo a rotação dela. */}
        <p className="fnd-pec__lema fnd-entra fnd-entra--carimbo" ref={entrada}>
          <span className="fnd-pec__lema-faixa">{k("lema")}</span>
        </p>
      </div>
    </section>
  );
}
