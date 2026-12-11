import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

// Tempo máximo esperando imagens carregarem para corrigir a posição da âncora.
const REALIGN_TIMEOUT_MS = 3000;

function scrollToHash(hash, behavior) {
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // mantém o id cru se não for um URI válido
  }

  const element = id ? document.getElementById(id) : null;
  if (!element) return false;

  // scrollIntoView respeita o scroll-padding-top do <html> (global.css),
  // que é o que compensa a navbar fixa — o mesmo comportamento das âncoras nativas.
  element.scrollIntoView({ behavior, block: "start" });
  return true;
}

/*
 * Controla a rolagem ao navegar:
 * - pathname mudou e não há hash → vai para o topo;
 * - há hash (ex.: /#about) → rola até o elemento com esse id depois que a página renderiza.
 * Navegações na mesma página (ex.: clicar em "Eventos" estando na Home) rolam suavemente.
 */
export default function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  const previousPathname = useRef(null);

  useEffect(() => {
    const isFirstRender = previousPathname.current === null;
    const pageChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (!hash) {
      // No carregamento inicial (ou F5) deixa o navegador decidir a posição.
      if (isFirstRender) return;
      window.scrollTo({ top: 0, left: 0, behavior: pageChanged ? "instant" : "smooth" });
      return;
    }

    const behavior = pageChanged ? "instant" : "smooth";
    const cleanups = [];

    const frame = requestAnimationFrame(() => {
      if (!scrollToHash(hash, behavior) || !pageChanged) return;

      // Ao chegar de outra página, imagens ainda carregando acima da seção podem
      // empurrá-la para baixo. Reposiciona uma vez quando elas terminarem, a menos
      // que a pessoa já tenha começado a rolar por conta própria.
      const pending = Array.from(document.images).filter((img) => !img.complete);
      if (pending.length === 0) return;

      let remaining = pending.length;
      let cancelled = false;

      const stop = () => {
        cancelled = true;
      };
      const onSettled = () => {
        remaining -= 1;
        if (remaining === 0 && !cancelled) scrollToHash(hash, "instant");
      };

      pending.forEach((img) => {
        img.addEventListener("load", onSettled, { once: true });
        img.addEventListener("error", onSettled, { once: true });
      });
      const userEvents = ["wheel", "touchstart", "keydown"];
      userEvents.forEach((evt) => window.addEventListener(evt, stop, { passive: true }));
      const timeout = setTimeout(stop, REALIGN_TIMEOUT_MS);

      cleanups.push(() => {
        stop();
        clearTimeout(timeout);
        userEvents.forEach((evt) => window.removeEventListener(evt, stop));
        pending.forEach((img) => {
          img.removeEventListener("load", onSettled);
          img.removeEventListener("error", onSettled);
        });
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      cleanups.forEach((fn) => fn());
    };
  }, [pathname, hash, key]);

  return null;
}
