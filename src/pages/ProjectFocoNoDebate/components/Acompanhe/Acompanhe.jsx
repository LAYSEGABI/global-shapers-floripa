import { useTranslation } from "react-i18next";
import { Bell } from "lucide-react";
import logo from "../../../../assets/Logos/logo-foco-no-debate-branco.png";
import { FND_LINKS } from "../../../../data/focoNoDebate";
import Pendente from "../Pendente/Pendente";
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

export default function Acompanhe() {
  const { t } = useTranslation();

  return (
    <section id="acompanhe" className="fnd-acompanhe" aria-labelledby="fnd-acompanhe-titulo">
      <div className="fnd-container fnd-acompanhe__grade">
        <div className="fnd-acompanhe__texto">
          <img
            className="fnd-acompanhe__logo"
            src={logo}
            alt={t("focoNoDebate.logoAlt")}
            width="900"
            height="442"
            loading="lazy"
          />
          <h2 id="fnd-acompanhe-titulo" className="fnd-selo fnd-selo--laranja">
            <Bell size={18} aria-hidden="true" />
            {t("focoNoDebate.acompanhe.selo")}
          </h2>
          <p className="fnd-acompanhe__lema">
            <span className="fnd-acompanhe__lema-faixa">{t("focoNoDebate.acompanhe.lema")}</span>
          </p>
          <p className="fnd-acompanhe__chamada">{t("focoNoDebate.acompanhe.texto")}</p>
        </div>

        <div className="fnd-acompanhe__canais">
          <a
            className="fnd-acompanhe__instagram"
            href={FND_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("focoNoDebate.acompanhe.instagramAria")}
          >
            <InstagramIcone />
            {t("focoNoDebate.acompanhe.instagram")}
          </a>
          <Pendente tom="escuro" rotulo={t("focoNoDebate.pendente.tiktokRotulo")} className="fnd-acompanhe__pendente">
            {t("focoNoDebate.pendente.tiktok")}
          </Pendente>
          <Pendente tom="escuro" rotulo={t("focoNoDebate.pendente.contatoRotulo")} className="fnd-acompanhe__pendente">
            {t("focoNoDebate.pendente.contato")}
          </Pendente>
        </div>
      </div>
    </section>
  );
}
