import { useTranslation } from "react-i18next";
import { primeiraEdicao } from "../../../../data/shapersLab";
import useRevelar from "../../../../hooks/useRevelar";
import "./PrimeiraEdicao.css";

// Dois cards por linha: [futuroTrabalho, comunicacao] e [lideranca, criatividade].
const LINHAS = [primeiraEdicao.slice(0, 2), primeiraEdicao.slice(2, 4)];

export default function PrimeiraEdicao() {
  const { t } = useTranslation();
  const revelar = useRevelar({ prefixo: "sl" });

  return (
    <section id="sl-primeira" className="sl-primeira" aria-labelledby="sl-primeira-titulo">
      <div className="sl-estrela sl-estrela--girando sl-primeira__estrela" aria-hidden="true" />

      <div className="sl-primeira__conteudo">
        <div className="sl-primeira__cabecalho sl-subir" ref={revelar}>
          <div className="sl-primeira__titulo-grupo">
            <p className="sl-primeira__selo">{t("shapersLab.primeiraEdicao.selo")}</p>
            <h2 id="sl-primeira-titulo" className="sl-primeira__titulo">
              <span className="sl-primeira__titulo-linha">{t("shapersLab.primeiraEdicao.tituloLinha1")}</span>{" "}
              <span className="sl-primeira__titulo-linha">{t("shapersLab.primeiraEdicao.tituloLinha2")}</span>
            </h2>
          </div>
          <p className="sl-primeira__descricao">{t("shapersLab.primeiraEdicao.descricao")}</p>
        </div>

        <div className="sl-primeira__linhas">
          {LINHAS.map((linha, l) => (
            <div className="sl-primeira__linha" key={l}>
              {linha.map(({ id, imagem, largura, altura }) => {
                const numero = String(primeiraEdicao.findIndex((item) => item.id === id) + 1).padStart(2, "0");
                return (
                  // flex-grow = proporção da foto: na mesma linha, as fotos ficam com a mesma altura sem corte.
                  <article
                    className="sl-primeira__card"
                    key={id}
                    style={{ "--sl-proporcao": largura / altura }}
                    aria-labelledby={`sl-primeira-${id}`}
                  >
                    <img
                      className="sl-primeira__foto"
                      src={imagem}
                      alt={t(`shapersLab.primeiraEdicao.itens.${id}.alt`)}
                      width={largura}
                      height={altura}
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="sl-primeira__texto">
                      <div className="sl-primeira__topo">
                        <span className="sl-primeira__numero" aria-hidden="true">
                          {numero}
                        </span>
                        <div className="sl-primeira__identificacao">
                          <h3 id={`sl-primeira-${id}`} className="sl-primeira__card-titulo">
                            {t(`shapersLab.primeiraEdicao.itens.${id}.titulo`)}
                          </h3>
                          <p className="sl-primeira__quem">{t(`shapersLab.primeiraEdicao.itens.${id}.quem`)}</p>
                        </div>
                      </div>
                      <p className="sl-primeira__card-descricao">
                        {t(`shapersLab.primeiraEdicao.itens.${id}.descricao`)}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
