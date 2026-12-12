import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "../../../../components/shared/LanguageSwitcher";
import VoltarSite from "../../../../components/shared/VoltarSite";
import LogoFoco from "../LogoFoco/LogoFoco";
import "./Cabecalho.css";

// Links para as seções da página (o id de cada seção e a chave do texto no i18n).
const SECOES = [
  { id: "o-que-e", chave: "oQueE" },
  { id: "episodios", chave: "episodios" },
  { id: "ponto-em-comum", chave: "pontoEmComum" },
  { id: "quem-faz", chave: "quemFaz" },
  { id: "acompanhe", chave: "acompanhe" },
];

// Header próprio do Foco no Debate (no lugar da Navbar do site).
// Não é fixo: fica no topo e sai de vista quando a pessoa rola.
export default function Cabecalho() {
  const { t } = useTranslation();

  return (
    <header className="fnd-cabecalho">
      <div className="fnd-container fnd-cabecalho__grade">
        {/* Seta de volta ao site | logo do Foco (leva ao topo desta página, como o do Shapers Lab).
            Clicar no logo estando aqui gera uma navegação nova e o ScrollManager sobe a página. */}
        <div className="fnd-cabecalho__marca">
          <VoltarSite tema="claro" />
          <span className="fnd-cabecalho__divisor" aria-hidden="true" />
          <Link to="/projetos/foco-no-debate" className="fnd-cabecalho__logo">
            <LogoFoco alt={t("focoNoDebate.logoAlt")} />
          </Link>
        </div>

        <nav className="fnd-cabecalho__nav" aria-label={t("focoNoDebate.header.navAria")}>
          <ul className="fnd-cabecalho__links">
            {SECOES.map(({ id, chave }) => (
              <li key={id}>
                <Link to={`#${id}`} className="fnd-cabecalho__link">
                  {t(`focoNoDebate.header.${chave}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitcher className="fnd-cabecalho__idiomas" />
      </div>
    </header>
  );
}
