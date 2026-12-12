import { useEffect, useRef, useState } from "react";
import logoCor from "../../../../assets/Logos/logo-foco-no-debate.png";
import logoBranco from "../../../../assets/Logos/logo-foco-no-debate-branco.png";
import "./LogoFoco.css";

// Cores do olho desenhado por cima do olho do PNG (mesmo lugar e tamanho do desenho original).
const VARIANTES = {
  cor: { src: logoCor, disco: "#FFAA2A", iris: "#016D6B", pupila: "#020A06", brilho: "#E8E8E8" },
  // No PNG branco a pupila é um furo transparente: a cor dela vem por prop (a do fundo da seção).
  branco: { src: logoBranco, disco: "#727272", iris: "#D9D9D9", pupila: null, brilho: "#FFFFFF" },
};

// Centro do olho no viewBox do PNG (900 x 442).
const OLHO_X = 708.5;
const OLHO_Y = 190.5;

function prefereMenosMovimento() {
  return window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
}

// Para onde o olho olha: às vezes volta ao centro; senão um ponto num anel em volta dele
// (achatado na vertical, que é onde a íris tem menos espaço no desenho).
function sortearAlvo() {
  if (Math.random() < 0.3) return { x: 0, y: 0 };
  const angulo = Math.random() * 2 * Math.PI;
  const raio = 20 + Math.random() * 22;
  return { x: Math.cos(angulo) * raio, y: Math.sin(angulo) * raio * 0.8 };
}

/*
 * Logo do Foco no Debate com o olhinho animado: o olho olha sozinho para lados aleatórios
 * (não segue o mouse) e pisca de vez em quando. O PNG continua sendo a imagem do logo;
 * o SVG por cima só redesenha o olho para poder movê-lo.
 * Só anima enquanto o logo está na tela. Com prefers-reduced-motion: reduce, fica parado.
 */
export default function LogoFoco({
  variante = "cor",
  className = "",
  alt,
  loading,
  corPupila = "#1e2b4b",
}) {
  const cores = VARIANTES[variante] ?? VARIANTES.cor;
  const pupila = cores.pupila ?? corPupila;

  const raiz = useRef(null);
  const [olhar, setOlhar] = useState({ x: 0, y: 0 });
  // Sorteados uma vez por logo, para dois logos na mesma página não piscarem/olharem juntos.
  const [duracaoPiscar] = useState(() => 5 + Math.random() * 2);

  useEffect(() => {
    if (prefereMenosMovimento()) return undefined;

    const intervaloMs = 1600 + Math.random() * 600;
    let intervalo = null;

    const comecar = () => {
      if (intervalo === null) intervalo = setInterval(() => setOlhar(sortearAlvo()), intervaloMs);
    };
    const parar = () => {
      clearInterval(intervalo);
      intervalo = null;
    };

    if (!("IntersectionObserver" in window)) {
      comecar();
      return parar;
    }

    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) comecar();
      else parar();
    });
    observador.observe(raiz.current);

    return () => {
      observador.disconnect();
      parar();
    };
  }, []);

  return (
    <span ref={raiz} className={`fnd-logo ${className}`.trim()}>
      <img className="fnd-logo__img" src={cores.src} alt={alt} width="900" height="442" loading={loading} />
      <svg className="fnd-logo__olho" viewBox="0 0 900 442" aria-hidden="true" focusable="false">
        <circle cx={OLHO_X} cy={OLHO_Y} r="112" fill={cores.disco} />
        <g className="fnd-logo__piscar" style={{ animationDuration: `${duracaoPiscar.toFixed(2)}s` }}>
          <circle cx={OLHO_X} cy={OLHO_Y} r="110" fill={cores.iris} />
          <g className="fnd-logo__pupila" style={{ transform: `translate(${olhar.x}px, ${olhar.y}px)` }}>
            <circle cx={OLHO_X} cy={OLHO_Y} r="54" fill={pupila} />
            <circle cx="745" cy="154.5" r="26" fill={cores.brilho} />
          </g>
        </g>
      </svg>
    </span>
  );
}
