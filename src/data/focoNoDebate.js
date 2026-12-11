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

// Ordem de exibição das trilhas. O nome de cada uma vem de
// focoNoDebate.episodios.trilhas.<id>.nome no i18n.
export const FND_TRILHAS = ["fundamentos", "eleicoes", "depois-das-urnas"];

// n: número sequencial do episódio (1 a 26). As capas no Instagram pulam o 11:
// a capa "Ep. 12" é o episódio 11, e daí em diante cada capa está um número à frente.
export const FND_EPISODIOS = [
  { n: 1, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/DaoGQACBa7N/" },
  { n: 2, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/Da0_vXlTH6v/" },
  { n: 3, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/DbHAZjCBEGA/" },
  { n: 4, trilha: "fundamentos", url: "https://www.instagram.com/politica.emfatos/reel/DbT3iTjJKV1/" },
  { n: 5, trilha: "fundamentos", url: "https://www.instagram.com/globalshapersfloripa/reel/Dbl5X_YBp18/" },
  { n: 6, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/Db8bXBwhbL4/" },
  { n: 7, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcJT6PthuAw/" },
  { n: 8, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcRCSVJBiz3/" },
  { n: 9, trilha: "eleicoes", url: "https://www.instagram.com/politica.emfatos/reel/DcesGhBqGjl/" },
  { n: 10, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcjsbYvh_rv/" },
  { n: 11, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DcwkXaShVtR/" },
  { n: 12, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdAEhdizh24/" },
  { n: 13, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdT-K_CzCvO/" },
  { n: 14, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdZxuXrB-q3/" },
  { n: 15, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/DdpNTcihmbL/" },
  { n: 16, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/Dd2F1ErO1IY/" },
  { n: 17, trilha: "eleicoes", url: "https://www.instagram.com/globalshapersfloripa/reel/Dd98aPnzVNw/" },
  { n: 18, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DeMoXT3O462/" },
  { n: 19, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DecFInQOzy1/" },
  { n: 20, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/Deuv_iyusQd/" },
  { n: 21, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/De-Mt1OuReY/" },
  { n: 22, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DfX8tweuaid/" },
  { n: 23, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/Dfp-LiduUKd/" },
  { n: 24, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DgGS71kubdE/" },
  { n: 25, trilha: "depois-das-urnas", url: "https://www.instagram.com/globalshapersfloripa/reel/DgP8_FvOCRH/" },
  { n: 26, trilha: "depois-das-urnas", url: "https://www.instagram.com/p/DgvfpjuuyGp/" },
];

// Perguntas que flutuam no hero, na ordem do protótipo.
// lado: de que lado a pergunta encosta; tom: cor da faixa atrás do texto.
export const FND_HERO_PERGUNTAS = [
  { n: 1, lado: "inicio", rotacao: -2, tom: "marinho" },
  { n: 11, lado: "fim", rotacao: 1.5, tom: "branco" },
  { n: 18, lado: "inicio", rotacao: -1, tom: "petroleo" },
  { n: 23, lado: "fim", rotacao: 2, tom: "marinho" },
  { n: 25, lado: "inicio", rotacao: -1.5, tom: "branco" },
];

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
  // "Dani" não tem registro com esse nome (há uma "Daniela"): sem foto até confirmar.
  { nome: "Dani", funcoes: ["postagem"], noHub: false },
  { nome: "Ana Julia", funcoes: ["edicao", "postagem"], noHub: false },
  { nome: "Ana Leonetti", funcoes: ["gravacao", "edicao"], noHub: false },
  { nome: "Alícia", funcoes: ["gravacao"], noHub: false },
  { nome: "Kenia", funcoes: ["gravacao"], noHub: false },
  // Há registros "Milla" e "Sophia" em members.js, mas não foi confirmado que são as mesmas pessoas.
  { nome: "Milla", funcoes: ["gravacao"], noHub: false },
  { nome: "Sophia", funcoes: ["gravacao"], noHub: false },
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
