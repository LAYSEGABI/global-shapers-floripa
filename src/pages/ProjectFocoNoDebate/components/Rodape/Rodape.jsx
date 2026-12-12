import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowLeft, ArrowUp } from "lucide-react";
import { FND_PARCEIROS } from "../../../../data/focoNoDebate";
import LogoGsfBranca from "../../../../assets/Logos/GSF-branca.svg";
import "./Rodape.css";

// Mesmas âncoras e chaves de texto do <Cabecalho /> (focoNoDebate.header.*).
const SECOES = [
  { id: "o-que-e", chave: "oQueE" },
  { id: "episodios", chave: "episodios" },
  { id: "ponto-em-comum", chave: "pontoEmComum" },
  { id: "quem-faz", chave: "quemFaz" },
  { id: "acompanhe", chave: "acompanhe" },
];

// Mesmos destinos que o Footer geral usa para cada projeto (Footer.jsx).
const OUTROS_PROJETOS = [
  { chave: "ecotrails", href: "https://ecotrilhas.globalshapersflorianopolis.com.br/" },
  { chave: "shaperLab", to: "/projetos/shapers-lab" },
  { chave: "languageExchange", href: "https://languageexchange.globalshapersflorianopolis.com.br/", novaAba: true },
];

function voltarAoTopo() {
  const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // "instant" vence o scroll-behavior: smooth do <html> (global.css).
  window.scrollTo({ top: 0, behavior: reduzir ? "instant" : "smooth" });
}

// Rodapé próprio do Foco no Debate (no lugar do Footer do site, ver App.jsx).
// Sem animação de entrada.
export default function Rodape() {
  const { t } = useTranslation();

  return (
    <footer className="fnd-rodape">
      <div className="fnd-container">
        <div className="fnd-rodape__grade">
          <div className="fnd-rodape__coluna">
            <p className="fnd-rodape__rotulo">{t("focoNoDebate.rodape.rotuloProjeto")}</p>
            <Link to="/" className="fnd-rodape__logo" aria-label={t("focoNoDebate.rodape.logoAria")}>
              <img src={LogoGsfBranca} alt="" width="150" />
            </Link>
            <p className="fnd-rodape__sobre">{t("focoNoDebate.rodape.sobreHub")}</p>
            <Link to="/" className="fnd-rodape__voltar">
              <ArrowLeft size={18} aria-hidden="true" />
              {t("focoNoDebate.rodape.voltarSite")}
            </Link>
          </div>

          <nav className="fnd-rodape__coluna" aria-label={t("focoNoDebate.rodape.nestaPagina")}>
            <p className="fnd-rodape__rotulo">{t("focoNoDebate.rodape.nestaPagina")}</p>
            <ul className="fnd-rodape__lista">
              {SECOES.map(({ id, chave }) => (
                <li key={id}>
                  <Link to={`#${id}`} className="fnd-rodape__link">
                    {t(`focoNoDebate.header.${chave}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="fnd-rodape__coluna">
            <p className="fnd-rodape__rotulo">{t("focoNoDebate.rodape.parceria")}</p>
            <ul className="fnd-rodape__lista">
              {FND_PARCEIROS.map(({ id, nome }) => (
                <li key={id} className="fnd-rodape__item">{nome}</li>
              ))}
            </ul>
          </div>

          <nav className="fnd-rodape__coluna" aria-label={t("focoNoDebate.rodape.outrosProjetos")}>
            <p className="fnd-rodape__rotulo">{t("focoNoDebate.rodape.outrosProjetos")}</p>
            <ul className="fnd-rodape__lista">
              {OUTROS_PROJETOS.map(({ chave, to, href, novaAba }) => (
                <li key={chave}>
                  {to ? (
                    <Link to={to} className="fnd-rodape__link">
                      {t(`footer.initiatives.${chave}`)}
                    </Link>
                  ) : (
                    <a
                      href={href}
                      className="fnd-rodape__link"
                      {...(novaAba && { target: "_blank", rel: "noopener noreferrer" })}
                    >
                      {t(`footer.initiatives.${chave}`)}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="fnd-rodape__base">
          <p>{t("focoNoDebate.rodape.copyright", { ano: new Date().getFullYear() })}</p>
          <button type="button" className="fnd-rodape__topo" onClick={voltarAoTopo}>
            <ArrowUp size={18} aria-hidden="true" />
            {t("focoNoDebate.rodape.voltarTopo")}
          </button>
        </div>
      </div>
    </footer>
  );
}
