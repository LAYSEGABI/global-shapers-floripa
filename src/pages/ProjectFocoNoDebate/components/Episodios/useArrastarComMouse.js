import { useRef, useState } from "react";

// Movimento mínimo (px) para contar como arrasto. Abaixo disso é um clique normal.
const LIMIAR_ARRASTO = 5;

function preferMenosMovimento() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Posição do card mais próximo (onde o scroll-snap encaixaria).
function posicaoDeEncaixe(faixa) {
  const primeiro = faixa.firstElementChild;
  const maximo = faixa.scrollWidth - faixa.clientWidth;
  if (!primeiro) return Math.min(faixa.scrollLeft, maximo);

  const gap = parseFloat(getComputedStyle(faixa).columnGap) || 0;
  const passo = primeiro.getBoundingClientRect().width + gap;
  return Math.min(Math.max(0, Math.round(faixa.scrollLeft / passo) * passo), maximo);
}

/*
 * Arrastar o carrossel com o mouse (pointer events, sem biblioteca).
 * - Só age com mouse: no toque, o arrasto nativo do navegador continua.
 * - Durante o arrasto o scroll-snap fica desligado (classe de "arrastando");
 *   ao soltar, rola até o card mais próximo e o snap volta.
 * - Se houve arrasto, o clique que vem em seguida é cancelado (não abre o reel).
 * Devolve { arrastando, handlers }: handlers vão no elemento rolável.
 */
export default function useArrastarComMouse(faixaRef) {
  const arrasto = useRef(null);
  const cancelarClique = useRef(false);
  const [arrastando, setArrastando] = useState(false);

  const terminar = (evento) => {
    const atual = arrasto.current;
    const faixa = faixaRef.current;
    if (!atual || atual.pointerId !== evento.pointerId) return;
    arrasto.current = null;
    if (!atual.moveu || !faixa) return;

    if (faixa.hasPointerCapture(evento.pointerId)) faixa.releasePointerCapture(evento.pointerId);
    setArrastando(false);
    faixa.scrollTo({
      left: posicaoDeEncaixe(faixa),
      behavior: preferMenosMovimento() ? "auto" : "smooth",
    });
  };

  const handlers = {
    onPointerDown(evento) {
      if (evento.pointerType !== "mouse" || evento.button !== 0) return;
      cancelarClique.current = false;
      arrasto.current = {
        pointerId: evento.pointerId,
        inicioX: evento.clientX,
        inicioScroll: faixaRef.current.scrollLeft,
        moveu: false,
      };
    },

    onPointerMove(evento) {
      const atual = arrasto.current;
      const faixa = faixaRef.current;
      if (!atual || atual.pointerId !== evento.pointerId || !faixa) return;

      const deslocamento = evento.clientX - atual.inicioX;
      if (!atual.moveu) {
        if (Math.abs(deslocamento) < LIMIAR_ARRASTO) return;
        atual.moveu = true;
        cancelarClique.current = true;
        faixa.setPointerCapture(evento.pointerId);
        setArrastando(true);
      }
      faixa.scrollLeft = atual.inicioScroll - deslocamento;
    },

    onPointerUp: terminar,
    onPointerCancel: terminar,

    // Fase de captura: barra o clique antes de chegar no link do reel.
    onClickCapture(evento) {
      if (!cancelarClique.current) return;
      cancelarClique.current = false;
      evento.preventDefault();
      evento.stopPropagation();
    },

    // Impede o "arrastar link/imagem" nativo do navegador, que roubaria o gesto.
    onDragStart(evento) {
      evento.preventDefault();
    },
  };

  return { arrastando, handlers };
}
