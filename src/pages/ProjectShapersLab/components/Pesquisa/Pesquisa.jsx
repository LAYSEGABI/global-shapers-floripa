import { useTranslation } from "react-i18next";
import { pesquisaTemas, TOTAL_RESPOSTAS, disponibilidade } from "../../../../data/shapersLab";
import useRevelar from "../../../../hooks/useRevelar";
import "./Pesquisa.css";

const ITENS_FICOU = ["i1", "i2", "i3", "i4", "i5"];

// Faixa de cor da célula da tabela, pelo número de pessoas disponíveis.
// n0: 0 · n1: 1–2 · n2: 3–4 · n3: 5–6 · n4: 7–8 · n5: 9 ou mais
function faixaDaCelula(valor) {
  if (valor <= 0) return 0;
  if (valor <= 2) return 1;
  if (valor <= 4) return 2;
  if (valor <= 6) return 3;
  if (valor <= 8) return 4;
  return 5;
}

export default function Pesquisa() {
  const { t } = useTranslation();
  const revelar = useRevelar({ prefixo: "sl" });

  return (
    // Sem aria-label: a seção tem três blocos, cada um com o próprio h2.
    <section id="sl-pesquisa" className="sl-pesquisa">
      <div className="sl-estrela sl-estrela--girando sl-pesquisa__estrela sl-pesquisa__estrela--esquerda" aria-hidden="true" />
      <div className="sl-estrela sl-pesquisa__estrela sl-pesquisa__estrela--direita" aria-hidden="true" />
      <div
        className="sl-estrela sl-estrela--pequena sl-pesquisa__estrela sl-pesquisa__estrela--centro"
        aria-hidden="true"
      />

      <div className="sl-pesquisa__conteudo">
        {/* ---------- A: Temas ---------- */}
        <div className="sl-pesquisa__coluna sl-pesquisa__coluna--temas">
          <h2 className="sl-pesquisa__titulo sl-subir" ref={revelar}>
            <span className="sl-pesquisa__titulo-linha sl-pesquisa__titulo-linha--1">
              {t("shapersLab.pesquisa.temas.tituloLinha1")}
            </span>{" "}
            <span className="sl-pesquisa__titulo-linha sl-pesquisa__titulo-linha--2">
              {t("shapersLab.pesquisa.temas.tituloLinha2")}
            </span>
          </h2>
          <p className="sl-pesquisa__descricao sl-subir" ref={revelar}>{t("shapersLab.pesquisa.temas.descricao")}</p>

          <ul className="sl-pesquisa__temas" ref={revelar}>
            {pesquisaTemas.map(({ id, votos }, i) => (
              // --sl-i: ordem da barra (atraso da animação no Pesquisa.css).
              <li className="sl-pesquisa__tema" key={id} style={{ "--sl-i": i }}>
                {/* O nome do tema reutiliza o texto da Jornada. */}
                <span className="sl-pesquisa__tema-nome">{t(`shapersLab.jornada.itens.${id}.tema`)}</span>
                <span className="sl-pesquisa__barra" aria-hidden="true">
                  <span
                    className="sl-pesquisa__barra-preenchimento"
                    style={{ width: `${(votos / TOTAL_RESPOSTAS) * 100}%` }}
                  />
                </span>
                <span className="sl-pesquisa__votos">
                  <span aria-hidden="true">{votos}</span>
                  <span className="sl-pesquisa__oculto">
                    {t("shapersLab.pesquisa.temas.votos", { count: votos })}
                  </span>
                </span>
              </li>
            ))}
          </ul>

          <p className="sl-pesquisa__nota">{t("shapersLab.pesquisa.temas.nota")}</p>
        </div>

        {/* ---------- B: Horários ---------- */}
        <div className="sl-pesquisa__coluna sl-pesquisa__coluna--horarios">
          <h2 className="sl-pesquisa__titulo sl-subir" ref={revelar}>
            <span className="sl-pesquisa__titulo-linha sl-pesquisa__titulo-linha--1">
              {t("shapersLab.pesquisa.horarios.tituloLinha1")}
            </span>{" "}
            <span className="sl-pesquisa__titulo-linha sl-pesquisa__titulo-linha--2">
              {t("shapersLab.pesquisa.horarios.tituloLinha2")}
            </span>
          </h2>
          <p className="sl-pesquisa__descricao sl-subir" ref={revelar}>{t("shapersLab.pesquisa.horarios.descricao")}</p>

          <table className="sl-pesquisa__tabela" ref={revelar}>
            <caption className="sl-pesquisa__oculto">{t("shapersLab.pesquisa.horarios.legenda")}</caption>
            <colgroup>
              <col className="sl-pesquisa__tabela-col-dia" />
              {disponibilidade.horarios.map((h) => (
                <col key={h} />
              ))}
            </colgroup>
            <thead>
              <tr>
                <td className="sl-pesquisa__tabela-canto" />
                {disponibilidade.horarios.map((h) => (
                  <th scope="col" className="sl-pesquisa__tabela-hora" key={h}>
                    {t("shapersLab.pesquisa.horarios.formatoHora", { h, h12: h - 12 })}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {disponibilidade.dias.map(({ id, valores }, linha) => (
                <tr key={id}>
                  <th scope="row" className="sl-pesquisa__tabela-dia">
                    {t(`shapersLab.pesquisa.horarios.dias.${id}`)}
                  </th>
                  {valores.map((valor, i) => (
                    <td
                      key={disponibilidade.horarios[i]}
                      className={`sl-pesquisa__celula sl-pesquisa__celula--n${faixaDaCelula(valor)}`}
                      // --sl-i: ordem da célula, linha por linha (atraso do fade no Pesquisa.css).
                      style={{ "--sl-i": linha * valores.length + i }}
                    >
                      {valor}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <p className="sl-pesquisa__nota">{t("shapersLab.pesquisa.horarios.nota")}</p>
        </div>

        {/* ---------- C: O que ficou no hub ---------- */}
        <div className="sl-pesquisa__coluna sl-pesquisa__coluna--ficou">
          <h2 className="sl-pesquisa__titulo sl-subir" ref={revelar}>
            <span className="sl-pesquisa__titulo-linha sl-pesquisa__titulo-linha--1">
              {t("shapersLab.pesquisa.ficou.tituloLinha1")}
            </span>{" "}
            <span className="sl-pesquisa__titulo-linha sl-pesquisa__titulo-linha--2">
              {t("shapersLab.pesquisa.ficou.tituloLinha2")}
            </span>
          </h2>
          <ul className="sl-pesquisa__ficou">
            {ITENS_FICOU.map((chave) => (
              <li className="sl-pesquisa__ficou-item" key={chave}>
                {t(`shapersLab.pesquisa.ficou.${chave}`)}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
