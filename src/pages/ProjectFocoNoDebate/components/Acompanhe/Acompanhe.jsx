import { useTranslation } from "react-i18next";
import { Bell, Mail } from "lucide-react";
import { FND_LINKS } from "../../../../data/focoNoDebate";
import LogoFoco from "../LogoFoco/LogoFoco";
import { useEntrada, ordem } from "../../entrada";
import "./Acompanhe.css";

// O lucide-react 1.x não tem mais ícones de marca: este é o mesmo desenho do protótipo.
function InstagramIcone() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

// Ícone do TikTok, local pelo mesmo motivo do Instagram (sem ícones de marca no lucide).
function TikTokIcone() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.4-.45-6.38 2.19-6.38 5.64 0 3.36 2.78 5.75 5.73 5.75 3.16 0 5.73-2.57 5.73-5.75V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  );
}

export default function Acompanhe() {
  const { t } = useTranslation();
  const entrada = useEntrada();

  return (
    <section id="acompanhe" className="fnd-acompanhe" aria-labelledby="fnd-acompanhe-titulo">
      <div className="fnd-container fnd-acompanhe__grade" ref={entrada}>
        <div className="fnd-acompanhe__texto">
          {/* A pupila (um furo no PNG branco) fica da cor do fundo da seção: o marinho. */}
          <LogoFoco
            variante="branco"
            className="fnd-acompanhe__logo fnd-entra"
            alt={t("focoNoDebate.logoAlt")}
            loading="lazy"
            corPupila="#1e2b4b"
          />
          <h2 id="fnd-acompanhe-titulo" className="fnd-selo fnd-selo--laranja fnd-entra" style={ordem(1)}>
            <Bell size={18} aria-hidden="true" />
            {t("focoNoDebate.acompanhe.selo")}
          </h2>
          <p className="fnd-acompanhe__lema fnd-entra" style={ordem(2)}>
            <span className="fnd-acompanhe__lema-faixa">{t("focoNoDebate.acompanhe.lema")}</span>
          </p>
          <p className="fnd-acompanhe__chamada fnd-entra" style={ordem(3)}>{t("focoNoDebate.acompanhe.texto")}</p>
        </div>

        <div className="fnd-acompanhe__canais">
          <a
            className="fnd-acompanhe__canal fnd-entra"
            style={ordem(4)}
            href={FND_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("focoNoDebate.acompanhe.instagramAria")}
          >
            <InstagramIcone />
            {t("focoNoDebate.acompanhe.instagram")}
          </a>
          <a
            className="fnd-acompanhe__canal fnd-entra"
            style={ordem(5)}
            href={FND_LINKS.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("focoNoDebate.acompanhe.tiktokAria")}
          >
            <TikTokIcone />
            {t("focoNoDebate.acompanhe.tiktok")}
          </a>
          <a
            className="fnd-acompanhe__canal fnd-entra"
            style={ordem(6)}
            href={`mailto:${FND_LINKS.email}`}
            aria-label={t("focoNoDebate.acompanhe.emailAria")}
          >
            <Mail size={22} aria-hidden="true" />
            {FND_LINKS.email}
          </a>
        </div>
      </div>
    </section>
  );
}
