import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../../../components/shared/LanguageSwitcher";
import VoltarSite from "../../../../components/shared/VoltarSite";
import "./Header.css";

// Links para as seções da página (o id de cada seção e a chave do texto no i18n).
const SECOES = [
  { id: "sl-jornada", chave: "jornada" },
  { id: "sl-aprendizados", chave: "aprendemos" },
  { id: "sl-primeira", chave: "primeira" },
  { id: "sl-pesquisa", chave: "temas" },
];

// Header próprio do Shapers Lab (no lugar da Navbar do site), na estrutura do Cabecalho do Foco no Debate.
// Não é fixo: fica no topo e sai de vista quando a pessoa rola.
export default function Header() {
  const { t } = useTranslation();

  return (
    <header className="sl-header">
      <div className="sl-header__grade">
        {/* Seta de volta ao site | nome do projeto (leva ao topo desta página). */}
        <div className="sl-header__marca">
          <VoltarSite tema="escuro" />
          <span className="sl-header__divisor" aria-hidden="true" />
          <Link to="/projetos/shapers-lab" className="sl-header__logo">
            Shapers Lab
          </Link>
        </div>

        <nav className="sl-header__nav" aria-label={t("shapersLab.header.navLabel")}>
          <ul className="sl-header__links">
            {SECOES.map(({ id, chave }) => (
              <li key={id}>
                <Link to={`#${id}`} className="sl-header__link">
                  {t(`shapersLab.header.links.${chave}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sl-header__acoes">
          <LanguageSwitcher className="sl-header__idiomas" />
          <Link to="#sl-participar" className="sl-header__botao">
            {t("shapersLab.header.botao")}
          </Link>
        </div>
      </div>
    </header>
  );
}
