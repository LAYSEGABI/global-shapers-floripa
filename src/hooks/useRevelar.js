import { useCallback } from "react";

/*
 * Entrada suave ao rolar (compartilhado: Shapers Lab e Foco no Debate). Devolve um ref
 * callback: pode ir em vários elementos do mesmo componente (cada um ganha o próprio
 * observador e dispara uma vez só).
 *
 * - Marca o elemento com "<prefixo>-revelar" (só aí o CSS o esconde) e, quando ele entra
 *   na tela, adiciona "<prefixo>-revelado" (o CSS anima até o estado final).
 * - Sem IntersectionObserver ou com prefers-reduced-motion: reduce, não marca nada:
 *   o conteúdo aparece normalmente. Sem JS, idem (nenhuma classe é adicionada).
 * - O ref callback roda no commit, antes da pintura: o elemento não pisca visível.
 *
 * Opções:
 * - prefixo: prefixo das classes de cada página ("sl", "fnd"). Obrigatório.
 * - threshold / rootMargin: repassados ao IntersectionObserver.
 * - aoCarregar: anima já na montagem, sem esperar a rolagem (ex.: o Hero, no topo da página).
 */
function podeAnimar() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return false;
  return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export default function useRevelar({ prefixo, threshold = 0.15, rootMargin = "0px", aoCarregar = false }) {
  return useCallback(
    (el) => {
      if (!el || !podeAnimar()) return undefined;

      el.classList.add(`${prefixo}-revelar`);
      if (aoCarregar) {
        el.classList.add(`${prefixo}-revelado`);
        return undefined;
      }

      const observador = new IntersectionObserver(
        ([entrada]) => {
          if (entrada.isIntersecting) {
            el.classList.add(`${prefixo}-revelado`);
            observador.disconnect();
          }
        },
        { threshold, rootMargin },
      );
      observador.observe(el);

      return () => observador.disconnect();
    },
    [prefixo, threshold, rootMargin, aoCarregar],
  );
}
