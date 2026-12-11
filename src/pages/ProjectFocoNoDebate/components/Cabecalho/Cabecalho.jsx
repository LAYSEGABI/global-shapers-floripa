import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logoGsf from "../../../../assets/Logos/GSF-azul.svg";
import LanguageSwitcher from "../../../../components/shared/LanguageSwitcher";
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
        <Link to="/" className="fnd-cabecalho__logo" aria-label={t("focoNoDebate.header.homeAria")}>
          <img src={logoGsf} alt="" width="140" height="70" />
        </Link>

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
