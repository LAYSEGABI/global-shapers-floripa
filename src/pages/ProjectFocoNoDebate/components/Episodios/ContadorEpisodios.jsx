import { useEffect, useRef, useState } from "react";

const DURACAO_MS = 1100;

function podeAnimar() {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return false;
  return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

// Desacelera no fim (easeOutCubic): os últimos números passam mais devagar.
function suavizar(p) {
  return 1 - (1 - p) ** 3;
}

/*
 * Número do título da Série de episódios: conta de 0 até o total quando aparece na tela,
 * uma vez só. Sem animação possível (prefers-reduced-motion, sem IntersectionObserver),
 * mostra o total direto.
 * Não reaproveita o Counter do site (components/shared/Counter.jsx) porque ele sempre
 * começa em 0 e conta mesmo com prefers-reduced-motion, e muda de largura enquanto conta.
 * Aqui a largura é reservada (algarismos de mesma largura + min-width): o título não pula.
 */
export default function ContadorEpisodios({ total }) {
  const ref = useRef(null);
  const [valor, setValor] = useState(() => (podeAnimar() ? 0 : total));
  const digitos = String(total).length;

  useEffect(() => {
    const el = ref.current;
    if (!el || !podeAnimar()) return undefined;

    let quadro = null;
    const contar = () => {
      let inicio = null;
      const passo = (agora) => {
        inicio ??= agora;
        const p = Math.min((agora - inicio) / DURACAO_MS, 1);
        setValor(Math.round(suavizar(p) * total));
        if (p < 1) quadro = requestAnimationFrame(passo);
      };
      quadro = requestAnimationFrame(passo);
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          observador.disconnect();
          contar();
        }
      },
      { threshold: 0.5, rootMargin: "0px 0px -8% 0px" },
    );
    observador.observe(el);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, [total]);

  return (
    <span ref={ref} className="fnd-episodios__contador" style={{ minWidth: `${digitos}ch` }}>
      {valor}
    </span>
  );
}
