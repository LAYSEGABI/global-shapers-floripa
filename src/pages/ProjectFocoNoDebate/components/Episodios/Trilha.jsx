import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import useArrastarComMouse from "./useArrastarComMouse";
import { useEntrada, ordem } from "../../entrada";

// Capas reais dos episódios, por número: capas/ep-NN.webp. Um episódio novo com
// capa aparece sozinho; capa sem episódio nos dados não é usada.
const ARQUIVOS_DAS_CAPAS = import.meta.glob("../../../../assets/Images/FocoNoDebate/capas/ep-*.webp", {
  eager: true,
  import: "default",
});

function capaDoEpisodio(n) {
  const nome = `ep-${String(n).padStart(2, "0")}.webp`;
  const caminho = Object.keys(ARQUIVOS_DAS_CAPAS).find((c) => c.endsWith(`/${nome}`));
  return caminho ? ARQUIVOS_DAS_CAPAS[caminho] : null;
}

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
  // As capas entram em sequência na primeira vez que a trilha aparece (só opacity e scale:
  // não muda a largura da faixa nem atrapalha o arraste).
  const entrada = useEntrada();

  const nome = t(`focoNoDebate.episodios.trilhas.${id}.nome`);
  const tituloId = `fnd-trilha-${id}`;
  // "Eps. X a Y" calculado a partir dos dados.
  const numeros = episodios.map((ep) => ep.n);
  const intervalo = { de: Math.min(...numeros), ate: Math.max(...numeros) };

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
    <div className="fnd-trilha" ref={entrada}>
      <div className="fnd-trilha__topo">
        <h3 id={tituloId} className="fnd-trilha__titulo">
          <span>{nome}</span>
          <span className="fnd-trilha__eps">{t("focoNoDebate.episodios.intervaloEps", intervalo)}</span>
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
        {episodios.map(({ n, url }, i) => {
          const pergunta = t(`focoNoDebate.episodios.perguntas.${n}`);
          const capa = capaDoEpisodio(n);

          return (
            <li key={n} className="fnd-trilha__item fnd-entra fnd-entra--zoom" style={ordem(i)}>
              <a
                className="fnd-capa"
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("focoNoDebate.episodios.capaAria", { n, pergunta })}
              >
                {capa && (
                  <img
                    className="fnd-capa__imagem"
                    src={capa}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    draggable="false"
                  />
                )}
                <span className="fnd-capa__play" aria-hidden="true">
                  <Play size={11} fill="currentColor" strokeWidth={0} />
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
