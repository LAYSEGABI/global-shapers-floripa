import useRevelar from "../../hooks/useRevelar";

/*
 * Animações de entrada do Foco no Debate (CSS em FocoNoDebate.css, "Entradas").
 *
 * - O ref de useEntrada() vai no elemento que agrupa os itens ("grupo"): quando o grupo
 *   entra na tela, os itens com a classe "fnd-entra" dentro dele animam uma vez só.
 * - A ordem de cada item no grupo (style={ordem(i)}) define o escalonamento; do 8º em
 *   diante entram junto com o 8º (o limite fica no CSS).
 * - Grupos não podem ficar um dentro do outro: o CSS acha os itens por descendência.
 * - Sem JS ou com prefers-reduced-motion: reduce, o useRevelar não marca nada e tudo
 *   aparece parado.
 */
export function useEntrada({ aoCarregar = false } = {}) {
  return useRevelar({
    prefixo: "fnd",
    threshold: 0.1,
    rootMargin: "0px 0px -8% 0px",
    aoCarregar,
  });
}

export function ordem(i) {
  return { "--fnd-ordem": i };
}
