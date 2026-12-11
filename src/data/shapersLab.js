// Dados do Shapers Lab (sem texto traduzível: os textos ficam em locales/*.json, bloco shapersLab).

import miguel from "../assets/Images/ShapersLab/sl-encontro-miguel.webp";
import talita from "../assets/Images/ShapersLab/sl-encontro-talita.webp";
import fernanda from "../assets/Images/ShapersLab/sl-encontro-fernanda.webp";
import mutirao from "../assets/Images/ShapersLab/sl-mutirao-lagoa-do-peri.webp";

// Encontros da jornada 2026, na ordem. O id é a chave em shapersLab.jornada.itens.<id>.
export const jornada2026 = [
  { id: "organizar", dia: 10, mes: 9 },
  { id: "planejar", dia: 5, mes: 10 },
  { id: "comunicar", dia: 19, mes: 10 },
  { id: "potencializar", dia: 5, mes: 11 },
  { id: "protagonizar", dia: 9, mes: 11 },
];

export const ANO_JORNADA = 2026;

// Balões da seção "O que a gente aprendeu", na ordem.
// O id é a chave em shapersLab.aprendizados.itens.<id>; o tema é a cor do balão (azul, lilas ou branco).
export const aprendizados = [
  { id: "networking", tema: "azul" },
  { id: "humano", tema: "lilas" },
  { id: "dados", tema: "branco" },
  { id: "ia", tema: "branco" },
  { id: "comunicar", tema: "azul" },
  { id: "liderar", tema: "lilas" },
];

// Encontros da 1ª edição (2025), na ordem dos cards: dois por linha.
// O id é a chave em shapersLab.primeiraEdicao.itens.<id>; largura/altura são as dimensões reais do arquivo.
export const primeiraEdicao = [
  { id: "futuroTrabalho", imagem: miguel, largura: 1200, altura: 552 },
  { id: "comunicacao", imagem: talita, largura: 1200, altura: 481 },
  { id: "lideranca", imagem: fernanda, largura: 1200, altura: 516 },
  { id: "criatividade", imagem: mutirao, largura: 1000, altura: 750 },
];

// Pesquisa interna de 2026: votos por tema. O nome de cada tema reutiliza
// shapersLab.jornada.itens.<id>.tema. A barra é votos / TOTAL_RESPOSTAS.
export const pesquisaTemas = [
  { id: "organizar", votos: 12 },
  { id: "comunicar", votos: 11 },
  { id: "planejar", votos: 8 },
  { id: "potencializar", votos: 8 },
  { id: "protagonizar", votos: 3 },
];

export const TOTAL_RESPOSTAS = 14;

// Quantas pessoas podem em cada dia (linhas) e horário (colunas, na ordem de "horarios").
// O id do dia é a chave em shapersLab.pesquisa.horarios.dias.<id>.
export const disponibilidade = {
  horarios: [18, 19, 20, 21],
  dias: [
    { id: "seg", valores: [6, 9, 9, 2] },
    { id: "ter", valores: [4, 7, 8, 1] },
    { id: "qua", valores: [4, 5, 6, 1] },
    { id: "qui", valores: [4, 6, 9, 2] },
    { id: "sex", valores: [3, 3, 2, 0] },
  ],
};

// Botões do CTA final (seção Participar).
// "Quero ser Shaper": o mesmo destino do botão "Faça Parte" da Navbar (seção JoinUs da Home).
export const linkQueroSerShaper = "/#join-us";

// "Quero facilitar um encontro": o Footer não tem e-mail, WhatsApp nem formulário (só redes sociais).
// O e-mail do hub é o mesmo usado na página do Foco no Debate (src/data/focoNoDebate.js).
const EMAIL_HUB = "globalshapersflorianopolis@gmail.com";
export const linkQueroFacilitar = `mailto:${EMAIL_HUB}?subject=${encodeURIComponent(
  "Quero facilitar um encontro do Shapers Lab",
)}`;
