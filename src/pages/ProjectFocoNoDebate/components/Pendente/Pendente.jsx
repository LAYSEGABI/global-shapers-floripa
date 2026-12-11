import { MOSTRAR_PENDENTES } from "../../pendentes";
import "./Pendente.css";

/*
 * Caixa tracejada "A confirmar" para conteúdo que ainda não foi confirmado pelo time.
 * Controlado por MOSTRAR_PENDENTES (pendentes.js): quando false, devolve null e não deixa espaço vazio.
 *
 * tom: "escuro" (sobre marinho), "petroleo" (sobre petróleo) ou "claro" (sobre bege).
 * rotulo: texto em negrito antes do conteúdo (ex.: "A confirmar").
 * as: elemento HTML (ex.: "li" dentro de listas).
 */
export default function Pendente({ tom = "escuro", rotulo, as: Tag = "div", className = "", children }) {
  if (!MOSTRAR_PENDENTES) return null;

  return (
    <Tag className={`fnd-pendente fnd-pendente--${tom} ${className}`.trim()}>
      {rotulo && <strong className="fnd-pendente__rotulo">{rotulo}</strong>}
      {rotulo && " "}
      {rotulo ? <span>{children}</span> : children}
    </Tag>
  );
}
