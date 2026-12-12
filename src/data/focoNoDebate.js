import { alumnis } from "./alumnis";
import { curators } from "./curators";
import { members } from "./members";

// Dados do Foco no Debate (/projetos/foco-no-debate).
// Os TEXTOS (perguntas, nomes das trilhas etc.) ficam no i18n, no bloco
// "focoNoDebate" de src/locales/*.json. Aqui só ficam números, ids e links.

export const FND_LINKS = {
  instagram: "https://www.instagram.com/globalshapersfloripa/",
  tiktok: "https://www.tiktok.com/@global.shapers.fln",
  email: "globalshapersflorianopolis@gmail.com",
  lancamento: "https://www.instagram.com/globalshapersfloripa/p/DaiUDhegAjW/",
  pontoEmComumApresentacao: "https://www.instagram.com/globalshapersfloripa/p/DcoGkC2gAa6/",
};

// Parceiros (usados no Quem faz e no Rodape). Nomes próprios, não traduzidos.
// id: chave do papel em focoNoDebate.quemFaz.parceiros. tom: cor do destaque do nome no Quem faz.
export const FND_PARCEIROS = [
  { id: "jci", nome: "JCI Florianópolis", tom: "marinho" },
  { id: "politicaEmFatos", nome: "Política em Fatos", tom: "marinho" },
  { id: "sociedadeDeDebates", nome: "Sociedade de Debates da UFSC", tom: "petroleo" },
  { id: "ufsc", nome: "UFSC", tom: "petroleo" },
];

// Ordem de exibição das trilhas. O nome de cada uma vem de
// focoNoDebate.episodios.trilhas.<id>.nome no i18n.
export const FND_TRILHAS = ["fundamentos", "eleicoes", "depois-das-urnas"];

// n: número impresso na capa do episódio (não existe ep. 11).
// A capa de cada card vem de assets/Images/FocoNoDebate/capas/ep-NN.webp.
// hero: se a pergunta flutua no hero (lado: de que lado encosta; tom: cor da faixa).
export const FND_EPISODIOS = [
  { n: 1, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/DaoGQACBa7N/", hero: { lado: "inicio", rotacao: -2, tom: "marinho" } },
  { n: 2, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/Da0_vXlTH6v/" },
  { n: 3, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/DbHAZjCBEGA/" },
  { n: 4, trilha: "fundamentos", url: "https://www.instagram.com/politica.emfatos/reel/DbT3iTjJKV1/" },
  { n: 5, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/Dbl5X_YBp18/" },
  { n: 6, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/Db8bXBwhbL4/" },
  { n: 7, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcJT6PthuAw/" },
  { n: 8, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcRCSVJBiz3/" },
  { n: 9, trilha: "eleicoes", url: "https://www.instagram.com/politica.emfatos/reel/DcesGhBqGjl/" },
  { n: 10, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcjsbYvh_rv/" },
  { n: 12, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcwkXaShVtR/", hero: { lado: "fim", rotacao: 1.5, tom: "branco" } },
  { n: 13, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdAEhdizh24/" },
  { n: 14, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdT-K_CzCvO/" },
  { n: 15, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdZxuXrB-q3/" },
  { n: 16, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdpNTcihmbL/" },
  { n: 17, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/Dd2F1ErO1IY/" },
  { n: 18, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/Dd98aPnzVNw/" },
  { n: 19, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DeMoXT3O462/", hero: { lado: "inicio", rotacao: -1, tom: "petroleo" } },
  { n: 20, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DecFInQOzy1/" },
  { n: 21, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/Deuv_iyusQd/" },
  { n: 22, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/De-Mt1OuReY/" },
  { n: 23, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DfX8tweuaid/" },
  { n: 24, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/Dfp-LiduUKd/", hero: { lado: "fim", rotacao: 2, tom: "marinho" } },
  { n: 25, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DgGS71kubdE/" },
  { n: 26, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DgP8_FvOCRH/", hero: { lado: "inicio", rotacao: -1.5, tom: "branco" } },
  { n: 27, trilha: "depois-das-urnas", url: "https://www.instagram.com/p/DgvfpjuuyGp/" },
];

// Perguntas que flutuam no hero, na ordem dos episódios (marcadas com "hero" acima).
export const FND_HERO_PERGUNTAS = FND_EPISODIOS.filter((ep) => ep.hero).map(({ n, hero }) => ({ n, ...hero }));

export function urlDoEpisodio(n) {
  return FND_EPISODIOS.find((ep) => ep.n === n)?.url ?? null;
}

// ---------------------------------------------------------------------------
// Equipe (seção "Quem faz")
// nome: exatamente como aparece em members.js, curators.js ou alumnis.js.
// noHub: false = pessoa que ainda não está no site (sem foto, só o primeiro nome).
// funcoes: chaves de focoNoDebate.quemFaz.funcoes no i18n.
const EQUIPE = [
  { nome: "Catherine", funcoes: ["roteiro", "gravacao"] },
  { nome: "Luiza Montanheri", funcoes: ["roteiro", "artes"] },
  { nome: "Luiza Rosa", funcoes: ["roteiro"] },
  { nome: "Maria Clara", funcoes: ["roteiro", "gravacao"] },
  { nome: "Isadora", funcoes: ["identidadeVisual", "gravacao", "edicao"] },
  { nome: "Gabrielle Schneider", funcoes: ["gravacao", "edicao", "postagem"] },
  { nome: "Layse Gabrielly", funcoes: ["gravacao", "edicao"] },
  { nome: "Bruna Rosa", funcoes: ["gravacao", "edicao"] },
  { nome: "Ana Clara", funcoes: ["gravacao"] },
  { nome: "Luis F. Martins", funcoes: ["gravacao"] },
  { nome: "Luis F. Serigheli", funcoes: ["gravacao"] },
  { nome: "Leonardo", funcoes: ["gravacao"] },
  { nome: "Daniela", funcoes: ["postagem"] },
  { nome: "Milla", funcoes: ["gravacao"] },
  { nome: "Sophia", funcoes: ["gravacao"] },
  { nome: "Ana Julia", funcoes: ["edicao", "postagem"], noHub: false },
  { nome: "Ana Leonetti", funcoes: ["gravacao", "edicao"], noHub: false },
  { nome: "Alícia", funcoes: ["gravacao"], noHub: false },
  { nome: "Kenia", funcoes: ["gravacao"], noHub: false },
];

const CARGO_COORDENACAO = "Co-liderança • Foco no Debate";
const PESSOAS_DO_HUB = [...members, ...curators, ...alumnis];

// Só aceita registro único com o nome exato; sem registro ou ambíguo = sem foto.
function registroDoHub(nome) {
  const achados = PESSOAS_DO_HUB.filter((p) => p.name === nome);
  return achados.length === 1 ? achados[0] : null;
}

function linkCompleto(url) {
  if (!url) return null;
  return /^https?:\/\//.test(url) ? url : `https://${url}`;
}

const porNome = (a, b) => a.nome.localeCompare(b.nome, "pt-BR");

// Ordem: coordenação, depois quem tem foto, depois quem não tem; alfabética em cada grupo.
export const FND_EQUIPE = (() => {
  const pessoas = EQUIPE.map(({ nome, funcoes, noHub = true }) => {
    const registro = noHub ? registroDoHub(nome) : null;
    const coordena = registro?.role === CARGO_COORDENACAO;
    return {
      nome: registro?.name ?? nome,
      foto: registro?.image ?? null,
      linkedin: linkCompleto(registro?.linkedin),
      funcoes: coordena ? ["coordenacao", ...funcoes] : funcoes,
      coordena,
    };
  });

  const coordenacao = pessoas.filter((p) => p.coordena).sort(porNome);
  const comFoto = pessoas.filter((p) => !p.coordena && p.foto).sort(porNome);
  const semFoto = pessoas.filter((p) => !p.coordena && !p.foto).sort(porNome);
  return [...coordenacao, ...comFoto, ...semFoto];
})();
