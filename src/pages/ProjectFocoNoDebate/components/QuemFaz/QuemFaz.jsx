import { Trans, useTranslation } from "react-i18next";
import { Users } from "lucide-react";
import { FND_EQUIPE } from "../../../../data/focoNoDebate";
import { useEntrada, ordem } from "../../entrada";
import "./QuemFaz.css";

// Nomes próprios (não traduzidos). id: chave do papel em focoNoDebate.quemFaz.parceiros.
// tom: cor do destaque do nome.
const PARCEIROS = [
  { id: "jci", nome: "JCI Florianópolis", tom: "marinho" },
  { id: "politicaEmFatos", nome: "Política em Fatos", tom: "marinho" },
  { id: "sociedadeDeDebates", nome: "Sociedade de Debates da UFSC", tom: "petroleo" },
  { id: "ufsc", nome: "UFSC", tom: "petroleo" },
];

function iniciais(nome) {
  const partes = nome.split(" ").filter(Boolean);
  const letras = partes.length > 1 ? [partes[0], partes.at(-1)] : partes;
  return letras.map((p) => p[0].toUpperCase()).join("");
}

function Pessoa({ nome, foto, linkedin, funcoes, indice }) {
  const { t } = useTranslation();

  const avatar = foto ? (
    <img className="fnd-quemfaz__avatar" src={foto} alt="" width="96" height="96" loading="lazy" />
  ) : (
    <span className="fnd-quemfaz__avatar fnd-quemfaz__avatar--iniciais" aria-hidden="true">
      {iniciais(nome)}
    </span>
  );

  const identidade = (
    <>
      {avatar}
      <span className="fnd-quemfaz__nome">{nome}</span>
    </>
  );

  return (
    <li className="fnd-quemfaz__pessoa fnd-entra fnd-entra--zoom" style={ordem(indice + 1)}>
      {linkedin ? (
        <a
          className="fnd-quemfaz__identidade fnd-quemfaz__identidade--link"
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t("focoNoDebate.quemFaz.linkedinAria", { nome })}
        >
          {identidade}
        </a>
      ) : (
        <span className="fnd-quemfaz__identidade">{identidade}</span>
      )}
      <span className="fnd-quemfaz__funcoes">
        {funcoes.map((f) => t(`focoNoDebate.quemFaz.funcoes.${f}`)).join(" · ")}
      </span>
    </li>
  );
}

export default function QuemFaz() {
  const { t } = useTranslation();
  const entrada = useEntrada();

  return (
    <section id="quem-faz" className="fnd-quemfaz" aria-labelledby="fnd-quemfaz-titulo">
      <div className="fnd-container fnd-quemfaz__grade">
        <div className="fnd-quemfaz__texto" ref={entrada}>
          <h2 id="fnd-quemfaz-titulo" className="fnd-selo fnd-selo--petroleo fnd-entra" style={ordem(0)}>
            <Users size={18} aria-hidden="true" />
            {t("focoNoDebate.quemFaz.titulo")}
          </h2>
          <p className="fnd-quemfaz__descricao fnd-entra" style={ordem(1)}>
            <Trans i18nKey="focoNoDebate.quemFaz.texto" components={{ strong: <strong /> }} />
          </p>
          <ul className="fnd-quemfaz__parceiros" aria-label={t("focoNoDebate.quemFaz.parceirosAria")}>
            {PARCEIROS.map(({ id, nome, tom }, i) => (
              <li
                key={id}
                className={`fnd-quemfaz__parceiro fnd-quemfaz__parceiro--${tom} fnd-entra`}
                style={ordem(i + 2)}
              >
                <strong className="fnd-quemfaz__parceiro-nome">{nome}</strong>
                <span>{t(`focoNoDebate.quemFaz.parceiros.${id}`)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="fnd-quemfaz__equipe" ref={entrada}>
          <h3 className="fnd-quemfaz__equipe-titulo fnd-entra" style={ordem(0)}>{t("focoNoDebate.quemFaz.equipeTitulo")}</h3>
          <ul className="fnd-quemfaz__pessoas">
            {FND_EQUIPE.map((pessoa, i) => (
              <Pessoa key={pessoa.nome} {...pessoa} indice={i} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
