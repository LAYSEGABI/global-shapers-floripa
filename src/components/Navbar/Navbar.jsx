import { useState, useEffect, useRef } from "react";
// LanguageSwitcher antes do Navbar.css: as regras daqui (ex.: .mobile-langs) precisam vir depois.
import LanguageSwitcher from "../shared/LanguageSwitcher";
import "./Navbar.css";
import logo from "../../assets/Logos/GSF-azul.svg";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navbarRef = useRef(null); // Referência para a navbar inteira

  const { t } = useTranslation();

  const closeMenu = () => setMenuOpen(false);

  // Efeito para detectar clique fora da navbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Se o clique for fora do elemento que tem a navbarRef, fecha o menu
      if (navbarRef.current && !navbarRef.current.contains(event.target)) {
        closeMenu();
      }
    };

    // Só adiciona o listener de clique se o menu estiver aberto
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      // Limpa o listener quando o componente desmonta ou menu fecha
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="navbar" ref={navbarRef}>
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <img src={logo} alt="Global Shapers Florianópolis" />
        </Link>

        <nav className={`navbar-links ${menuOpen ? "active" : ""}`}>
          <Link to="/#about" onClick={closeMenu}>{t('navbar.links.about')}</Link>
          <Link to="/#community" onClick={closeMenu}>{t('navbar.links.community')}</Link>
          <Link to="/#projects" onClick={closeMenu}>{t('navbar.links.projects')}</Link>
          <Link to="/#events" onClick={closeMenu}>{t('navbar.links.events')}</Link>
          <Link to="/#support" onClick={closeMenu}>{t('navbar.links.support')}</Link>
          <Link to="/#actions" onClick={closeMenu}>{t('navbar.links.actions')}</Link>

          {/* Botão Faça Parte no mobile */}
          <Link to="/#join-us" className="mobile-cta" onClick={closeMenu}>
            {t('navbar.cta.join')}
          </Link>

          {/* Botões de Idioma aparecem dentro do menu no celular */}
          <LanguageSwitcher className="mobile-langs" onChange={closeMenu} />
        </nav>

        {/* Grupo da direita (Botões de Idioma + Faça Parte no Desktop) */}
        <div className="navbar-right-actions">
          <LanguageSwitcher className="desktop-langs" />

          <Link to="/#join-us" className="navbar-cta">
            {t('navbar.cta.join')}
          </Link>
        </div>

        <button
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export default Navbar;