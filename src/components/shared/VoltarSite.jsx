import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import "./VoltarSite.css";

// Botão redondo com uma seta que leva de volta à Home do site.
// Usado nos headers próprios das landings (Foco no Debate e Shapers Lab).
// tema: "claro" (header de fundo claro) ou "escuro" (header de fundo escuro).
export default function VoltarSite({ tema = "claro", className = "" }) {
  const { t } = useTranslation();
  const texto = t("shared.voltarSite");
  const classeTema = tema === "escuro" ? "voltar-site--escuro" : "voltar-site--claro";

  return (
    <Link to="/" className={`voltar-site ${classeTema} ${className}`.trim()} aria-label={texto} title={texto}>
      <ArrowLeft size={20} aria-hidden="true" />
    </Link>
  );
}
