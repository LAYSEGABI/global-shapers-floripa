import { Trans, useTranslation } from "react-i18next";
import { Users } from "lucide-react";
import { MOSTRAR_PENDENTES } from "../../pendentes";
import Pendente from "../Pendente/Pendente";
import "./QuemFaz.css";

// Nomes próprios (não traduzidos). tom define o estilo do chip.
const ORGANIZACOES = [
  { nome: "Global Shapers Florianópolis", tom: "cheio" },
  { nome: "JCI Florianópolis", tom: "marinho" },
  { nome: "Política em Fatos", tom: "marinho" },
  { nome: "Sociedade de Debates da UFSC", tom: "petroleo" },
  { nome: "UFSC", tom: "petroleo" },
];

const VAGAS_DE_FOTO = 3;

export default function QuemFaz() {
  const { t } = useTranslation();

  return (
    <section id="quem-faz" className="fnd-quemfaz" aria-labelledby="fnd-quemfaz-titulo">
      <div className="fnd-container fnd-quemfaz__grade">
        <div className="fnd-quemfaz__texto">
          <h2 id="fnd-quemfaz-titulo" className="fnd-selo fnd-selo--petroleo">
            <Users size={18} aria-hidden="true" />
            {t("focoNoDebate.quemFaz.titulo")}
          </h2>
          <p className="fnd-quemfaz__descricao">
            <Trans i18nKey="focoNoDebate.quemFaz.texto" components={{ strong: <strong /> }} />
          </p>
          <ul className="fnd-quemfaz__chips" aria-label={t("focoNoDebate.quemFaz.parceirosAria")}>
            {ORGANIZACOES.map(({ nome, tom }) => (
              <li key={nome} className={`fnd-quemfaz__chip fnd-quemfaz__chip--${tom}`}>
                {nome}
              </li>
            ))}
          </ul>
          <Pendente tom="claro" rotulo={t("focoNoDebate.pendente.rotulo")}>
            {t("focoNoDebate.pendente.parceiros")}
          </Pendente>
        </div>

        {/* Equipe ainda não confirmada: a coluna inteira (título e fotos) segue MOSTRAR_PENDENTES */}
        {MOSTRAR_PENDENTES && (
          <div className="fnd-quemfaz__equipe">
            <h3 className="fnd-quemfaz__equipe-titulo">{t("focoNoDebate.quemFaz.equipeTitulo")}</h3>
            <ul className="fnd-quemfaz__fotos">
              {Array.from({ length: VAGAS_DE_FOTO }, (_, i) => (
                <Pendente key={i} as="li" tom="claro" className="fnd-quemfaz__foto">
                  {t("focoNoDebate.quemFaz.foto")}
                </Pendente>
              ))}
            </ul>
            <Pendente tom="claro" rotulo={`${t("focoNoDebate.pendente.rotulo")}:`} className="fnd-quemfaz__equipe-pendente">
              {t("focoNoDebate.pendente.equipe")}
            </Pendente>
          </div>
        )}
      </div>
    </section>
  );
}
