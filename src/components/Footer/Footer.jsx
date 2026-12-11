import "./Footer.css";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

// Importe sua logo branca
import LogoBranca from "../../assets/Logos/GSF-branca-fundo-azul.png";

// Importe as imagens das redes sociais (ajuste as extensões se forem .svg)
import InstaIcon from "../../assets/Logos/instagram.png"; 
import LinkedinIcon from "../../assets/Logos/linkedin.png";
import FaceIcon from "../../assets/Logos/facebook.png";
import YoutubeIcon from "../../assets/Logos/youtube.png";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          
          {/* GRUPO ESQUERDO DE LINKS */}
          <div className="footer-nav-group">
            <div className="footer-col">
              <h4>{t("footer.hub.title")}</h4>
              <ul>
                <li><Link to="/#about">{t("footer.hub.links.about")}</Link></li>
                <li><Link to="/#community">{t("footer.hub.links.community")}</Link></li>
                <li><Link to="/#events">{t("footer.hub.links.events")}</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t("footer.initiatives.title")}</h4>
              <ul>
                <li><a href="https://ecotrilhas.globalshapersflorianopolis.com.br/">{t("footer.initiatives.ecotrails")}</a></li>
                <li><Link to="/projetos/foco-no-debate">{t("footer.initiatives.debateFocus")}</Link></li>
                <li><Link to="/projetos/shapers-lab">{t("footer.initiatives.shaperLab")}</Link></li>
                <li><a href="https://languageexchange.globalshapersflorianopolis.com.br/" target="_blank" 
                  rel="noreferrer">{t("footer.initiatives.languageExchange")}</a></li>
              </ul>
            </div>
          </div>

          {/* CENTRO: LOGO E REDES SOCIAIS */}
          <div className="footer-center">
            <div className="footer-logo-wrapper">
              <img src={LogoBranca} alt={t("footer.logo.alt")} className="footer-logo" />
            </div>
            
            <h2>{t("footer.brand.name")}<br />{t("footer.brand.city")}</h2>
            
            <div className="footer-socials">
              <a href="https://www.instagram.com/globalshapersfloripa/" target="_blank" rel="noreferrer">
                <img src={InstaIcon} alt={t("footer.socials.instagramAlt")} />
              </a>
              <a href="https://www.linkedin.com/company/global-shapers-florianopolis/posts/?feedView=all" target="_blank" rel="noreferrer">
                <img src={LinkedinIcon} alt={t("footer.socials.linkedinAlt")} />
              </a>
              <a href="https://www.facebook.com/globalshapersflorianopolis/" target="_blank" rel="noreferrer">
                <img src={FaceIcon} alt={t("footer.socials.facebookAlt")} />
              </a>
              <a href="https://www.youtube.com/@globalshapersflorianopolis2357" target="_blank" rel="noreferrer">
                <img src={YoutubeIcon} alt="Youtube" />
              </a>
            </div>
          </div>

          {/* GRUPO DIREITO DE LINKS */}
          <div className="footer-nav-group right-nav">
            <div className="footer-col">
              <h4>{t("footer.events.title")}</h4>
              <ul>
                <li><Link to="/#events">{t("footer.events.regionalSouth")}</Link></li>
                <li><Link to="/#events">{t("footer.events.national")}</Link></li>
                <li><Link to="/#events">{t("footer.events.summit")}</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t("footer.engage.title")}</h4>
              <ul>
                <li><Link to="/#join-us">{t("footer.engage.join")}</Link></li>
                <li><Link to="/#support">{t("footer.engage.support")}</Link></li>
                <li><a href="https://www.instagram.com/breshapersfloripa">{t("footer.engage.breshapers")}</a></li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="footer-bottom">
        <p>{t("footer.copyright")}</p>
      </div>
    </footer>
  );
}