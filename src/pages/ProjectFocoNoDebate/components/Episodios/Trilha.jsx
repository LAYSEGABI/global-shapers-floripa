import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Pendente from "../Pendente/Pendente";
import useArrastarComMouse from "./useArrastarComMouse";

// Distância de uma "página" do carrossel: quantos cards inteiros cabem na área visível.
function larguraDaPagina(faixa) {
  const primeiro = faixa.firstElementChild;
  if (!primeiro) return faixa.clientWidth;

  const gap = parseFloat(getComputedStyle(faixa).columnGap) || 0;
  const passo = primeiro.getBoundingClientRect().width + gap;
  const cardsVisiveis = Math.max(1, Math.floor((faixa.clientWidth + gap) / passo));
  return cardsVisiveis * passo;
}

function preferMenosMovimento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Trilha({ id, episodios }) {
  const { t } = useTranslation();
  const faixaRef = useRef(null);
  const [limites, setLimites] = useState({ inicio: true, fim: true });
  const { arrastando, handlers: arrastoHandlers } = useArrastarComMouse(faixaRef);

  const nome = t(`focoNoDebate.episodios.trilhas.${id}.nome`);
  const tituloId = `fnd-trilha-${id}`;

  // Atualiza quais botões ficam habilitados conforme a posição da rolagem.
  const atualizarLimites = useCallback(() => {
    const faixa = faixaRef.current;
    if (!faixa) return;

    // Tolerância de alguns pixels: o scroll-snap e o zoom podem deixar frações de pixel.
    const TOLERANCIA = 4;
    const inicio = faixa.scrollLeft <= TOLERANCIA;
    const fim = faixa.scrollLeft + faixa.clientWidth >= faixa.scrollWidth - TOLERANCIA;
    setLimites((atual) => (atual.inicio === inicio && atual.fim === fim ? atual : { inicio, fim }));
  }, []);

  useEffect(() => {
    const faixa = faixaRef.current;
    if (!faixa) return undefined;

    atualizarLimites();
    faixa.addEventListener("scroll", atualizarLimites, { passive: true });
    const observador = new ResizeObserver(atualizarLimites);
    observador.observe(faixa);

    return () => {
      faixa.removeEventListener("scroll", atualizarLimites);
      observador.disconnect();
    };
  }, [atualizarLimites]);

  const rolar = (direcao) => {
    const faixa = faixaRef.current;
    if (!faixa) return;

    faixa.scrollBy({
      left: direcao * larguraDaPagina(faixa),
      behavior: preferMenosMovimento() ? "auto" : "smooth",
    });
  };

  return (
    <div className="fnd-trilha">
      <div className="fnd-trilha__topo">
        <h3 id={tituloId} className="fnd-trilha__titulo">
          <span>{nome}</span>
          <span className="fnd-trilha__eps">{t(`focoNoDebate.episodios.trilhas.${id}.eps`)}</span>
        </h3>

        <div className="fnd-trilha__controles">
          <button
            type="button"
            className="fnd-trilha__botao fnd-trilha__botao--anterior"
            onClick={() => rolar(-1)}
            disabled={limites.inicio}
            aria-label={t("focoNoDebate.episodios.anterior", { trilha: nome })}
          >
            <ChevronLeft size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="fnd-trilha__botao fnd-trilha__botao--proximo"
            onClick={() => rolar(1)}
            disabled={limites.fim}
            aria-label={t("focoNoDebate.episodios.proximo", { trilha: nome })}
          >
            <ChevronRight size={18} strokeWidth={2.4} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={faixaRef}
        className={`fnd-trilha__faixa${arrastando ? " fnd-trilha__faixa--arrastando" : ""}`}
        aria-labelledby={tituloId}
        {...arrastoHandlers}
      >
        {episodios.map(({ n, url }) => {
          const rotuloEp = t("focoNoDebate.episodios.rotuloEp", { n });

          // Episódio ainda sem link/tema: card "A confirmar" só em dev; em produção some da lista.
          if (!url) {
            return (
              <Pendente key={n} as="li" tom="escuro" className="fnd-capa-pendente">
                <span className="fnd-capa__ep">{rotuloEp}</span>
                <span>
                  <strong>{t("focoNoDebate.pendente.rotulo")}:</strong> {t("focoNoDebate.pendente.ep11")}
                </span>
              </Pendente>
            );
          }

          const pergunta = t(`focoNoDebate.episodios.perguntas.${n}`);

          return (
            <li key={n} className="fnd-trilha__item">
              <a
                className={`fnd-capa fnd-capa--${id}`}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("focoNoDebate.episodios.capaAria", { n, pergunta })}
              >
                <span className="fnd-capa__topo">
                  <span className="fnd-capa__ep">{rotuloEp}</span>
                  <span className="fnd-capa__play" aria-hidden="true">
                    <Play size={11} fill="currentColor" strokeWidth={0} />
                  </span>
                </span>
                <span className="fnd-capa__pergunta">
                  <span className="fnd-capa__faixa">{pergunta}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
