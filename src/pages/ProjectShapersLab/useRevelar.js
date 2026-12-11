import { useCallback } from "react";

/*
 * Entrada suave ao rolar. Devolve um ref callback: pode ir em vários elementos
 * do mesmo componente (cada um ganha o próprio observador e dispara uma vez só).
 *
 * - Marca o elemento com "sl-revelar" (só aí o CSS o esconde) e, quando ele entra
 *   na tela, adiciona "sl-revelado" (o CSS anima até o estado final).
 * - Sem IntersectionObserver ou com prefers-reduced-motion: reduce, não marca nada:
 *   o conteúdo aparece normalmente. Sem JS, idem (nenhuma classe é adicionada).
 * - O ref callback roda no commit, antes da pintura: o elemento não pisca visível.
 */
function podeAnimar() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return false;
  return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

export default function useRevelar() {
  return useCallback((el) => {
    if (!el || !podeAnimar()) return undefined;

    el.classList.add("sl-revelar");
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.classList.add("sl-revelado");
          observador.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observador.observe(el);

    return () => observador.disconnect();
  }, []);
}
