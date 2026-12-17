/* Semana começa sempre num domingo. Altera esta data e os sete conteúdos abaixo. */
const UPORTAL_WEEK_START = "2026-12-13";
/* Domingo = 0, segunda = 1, ..., sábado = 6.
   Cada campo *Title é um teaser; *Detail e taleText são explicações de duas frases.
   Para manter o editor legível, cada frase está numa linha de código. */
const UPORTAL_DAYS = [
  { // DOMINGO 13
    learnTitle: "O coração trabalha sem pedir férias.",
    learnDetail:
      "O coração bate perto de 100 mil vezes num dia. " +
      "Esse ritmo ajuda a transportar sangue por todo o corpo.",
    historyTitles: ["Em 1545, começou o Concílio de Trento."],
    historyDetail:
      "A reunião marcou profundamente a história da Igreja Católica. " +
      "Os trabalhos prolongaram-se, com interrupções, até 1563.",
    taleTitle: "E se o azar não fosse o fim da história?",
    taleText:
      "Um agricultor perdeu o cavalo e respondeu aos vizinhos: talvez. " +
      "Quando o animal regressou com companhia, respondeu exatamente o mesmo."
  },
  { // SEGUNDA 14
    learnTitle: "Os polvos têm três corações.",
    learnDetail:
      "Dois enviam sangue para as brânquias. " +
      "O terceiro bombeia sangue para o resto do corpo.",
    historyTitles: ["Em 1911, Roald Amundsen chegou ao Polo Sul."],
    historyDetail:
      "A expedição norueguesa alcançou o objetivo a 14 de dezembro. " +
      "O feito tornou-se um marco da exploração polar.",
    taleTitle: "O mestre tinha uma resposta escondida nos sapatos.",
    taleText:
      "Um viajante pediu ao mestre que lhe ensinasse a encontrar paz. " +
      "O mestre mandou-o procurar os sapatos e reparar onde já estava."
  },
  { // TERÇA 15
    learnTitle: "Um vulcão ajudou a inspirar Frankenstein.",
    learnDetail:
      "A erupção do Tambora contribuiu para o frio e a chuva de 1816. " +
      "Nesse verão, Mary Shelley começou a imaginar a sua célebre história.",
    historyTitles: ["Em 1970, a Vénéra 7 transmitiu dados da superfície de Vénus."],
    historyDetail:
      "A sonda soviética alcançou a superfície do planeta. " +
      "Foi uma estreia na transmissão de dados a partir de outro planeta.",
    taleTitle: "O mestre perdeu o burro, mas não perdeu a calma.",
    taleText:
      "O burro fugiu e os vizinhos falaram de azar. " +
      "Quando regressou com mais três animais, o mestre apenas sorriu: talvez."
  },
  { // QUARTA 16
    learnTitle: "A girafa e o ser humano têm sete vértebras no pescoço.",
    learnDetail:
      "A diferença está sobretudo no comprimento das vértebras. " +
      "O pescoço da girafa parece ter muito mais peças, mas não tem.",
    historyTitles: [
       "No dia 16 de Dezembro de 1497 (Vasco da Gama " +
       "navega para lá do limite conhecido pelos " +
       "europeus)\n\n"],
    historyDetail:
       "No dia 16 de Dezembro de 1497 (Vasco da Gama " +
       "navega para lá do limite conhecido pelos " +
       "europeus).\n\n" +
       "Nove anos antes, Bartolomeu Dias chegara a esta " +
       "costa de África e tivera de voltar atrás, com os " +
       "navios danificados e os mantimentos a acabar.\n\n" +
       "Em 1497, Vasco da Gama parte de Lisboa com quatro " +
       "navios e cerca de 170 homens. A 16 de Dezembro, " +
       "passa o rio do Grande Peixe, até onde Dias tinha " +
       "chegado, e entra em águas que os europeus ainda " +
       "não conheciam.\n\n" +
       "Era o início de uma viagem que abriria o caminho " +
       "marítimo para a Índia.",
    taleTitle: "O pescador que já tinha aquilo que procurava.",
    taleText:
      "Um homem aconselhou o pescador a trabalhar mais para um dia descansar. " +
      "O pescador sorriu e perguntou: e o que estou eu a fazer agora?"
  },
  { // QUINTA 17
    learnTitle: "O mel bem conservado pode durar muito tempo.",
    learnDetail:
      "O seu baixo teor de água dificulta o crescimento de microrganismos. " +
      "A conservação depende também das condições de armazenamento.",
    historyTitles: ["Em 1903, os irmãos Wright realizaram um voo motorizado controlado."],
    historyDetail:
      "O voo ocorreu perto de Kitty Hawk, nos Estados Unidos. " +
      "O acontecimento tornou-se um marco na história da aviação.",
    taleTitle: "O jovem pediu um atalho e recebeu uma pá.",
    taleText:
      "O mestre entregou uma pá ao aluno que procurava uma solução fácil. " +
      "O aluno percebeu que alguns caminhos só aparecem enquanto trabalhamos."
  },
  { // SEXTA 18
    learnTitle: "Algumas espécies de bambu crescem muito depressa.",
    learnDetail:
      "Em condições favoráveis, certas espécies crescem dezenas de centímetros num dia. " +
      "Nem todas as espécies crescem ao mesmo ritmo.",
    historyTitles: ["Em 1892, estreou-se o bailado O Quebra-Nozes."],
    historyDetail:
      "A estreia aconteceu em São Petersburgo. " +
      "A música de Tchaikovsky tornou-se conhecida em todo o mundo.",
    taleTitle: "Dois monges atravessaram o rio, mas só um deixou o peso para trás.",
    taleText:
      "Um monge continuou a queixar-se de uma ajuda dada horas antes. " +
      "O outro respondeu: eu deixei aquele assunto no rio, tu ainda o carregas."
  },
  { // SÁBADO 19
    learnTitle: "Os tubarões são mais antigos do que as primeiras árvores.",
    learnDetail:
      "A linhagem dos tubarões surgiu há centenas de milhões de anos. " +
      "As primeiras árvores apareceram depois desse passado aquático.",
    historyTitles: ["Em 1843, foi publicado Um Conto de Natal, de Charles Dickens."],
    historyDetail:
      "A história de Ebenezer Scrooge chegou às livrarias em dezembro. " +
      "O livro tornou-se uma das narrativas natalícias mais conhecidas.",
    taleTitle: "A chávena estava cheia, mas o mestre continuou a servir.",
    taleText:
      "O visitante protestou quando o chá começou a transbordar. " +
      "O mestre respondeu: numa mente demasiado cheia, também não entra nada novo."
  }
];
