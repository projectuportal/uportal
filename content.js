/*
 * UPortal: demonstração de uma semana completa.
 * Muda UPORTAL_WEEK_START para o domingo da nova semana.
 * Os blocos seguintes seguem a ordem: domingo, segunda, ..., sábado.
 * Em cada secção há um teaser (uma frase) e uma explicação (duas frases).
 * Para editar, substitui apenas o texto entre aspas; mantém vírgulas e +.
 * Os acontecimentos históricos são exemplos com datas correspondentes à semana inicial.
 */
const UPORTAL_WEEK_START = "2026-12-13";

const UPORTAL_DAYS = [
  { // Domingo, 13 de dezembro
    learnTitle: "O coração trabalha sem pedir férias.",
    learnDetail:
      "O coração bate perto de 100 mil vezes num dia. " +
      "Esse ritmo ajuda a transportar sangue por todo o corpo.",
    historyTitles: [
      "Em 1545, começou o Concílio de Trento."
    ],
    historyDetail:
      "A reunião marcou profundamente a história da Igreja Católica. " +
      "Os trabalhos prolongaram-se, com interrupções, até 1563.",
    taleTitle: "E se o azar ainda não tivesse acabado a história?",
    taleText:
      "Um agricultor perdeu o cavalo e respondeu aos vizinhos: talvez. " +
      "Quando o animal regressou com companhia, respondeu exatamente o mesmo."
  },
  { // Segunda-feira, 14 de dezembro
    learnTitle: "Os polvos têm três corações.",
    learnDetail:
      "Dois enviam sangue para as brânquias. " +
      "O terceiro bombeia sangue para o resto do corpo.",
    historyTitles: [
      "Em 1911, Roald Amundsen chegou ao Polo Sul."
    ],
    historyDetail:
      "A expedição norueguesa alcançou o objetivo a 14 de dezembro. " +
      "O feito tornou-se um marco da exploração polar.",
    taleTitle: "O mestre tinha uma resposta escondida nos sapatos.",
    taleText:
      "Um viajante pediu ao mestre que lhe ensinasse a encontrar paz. " +
      "O mestre mandou-o procurar os sapatos e reparar onde já estava."
  },
  { // Terça-feira, 15 de dezembro
    learnTitle: "Um vulcão ajudou a inspirar Frankenstein.",
    learnDetail:
      "A erupção do Tambora contribuiu para o frio e a chuva de 1816. " +
      "Nesse verão, Mary Shelley começou a imaginar a sua célebre história.",
    historyTitles: [
      "Em 1970, a Vénéra 7 transmitiu dados da superfície de Vénus."
    ],
    historyDetail:
      "A sonda soviética alcançou a superfície do planeta. " +
      "Foi uma estreia na transmissão de dados a partir de outro planeta.",
    taleTitle: "O mestre perdeu o burro, mas não perdeu a calma.",
    taleText:
      "O burro fugiu e os vizinhos falaram de azar. " +
      "Quando regressou com mais três animais, o mestre apenas sorriu: talvez."
  },
  { // Quarta-feira, 16 de dezembro
    learnTitle: "A girafa e o ser humano têm sete vértebras no pescoço.",
    learnDetail:
      "A diferença está sobretudo no comprimento das vértebras. " +
      "O pescoço da girafa parece ter muito mais peças, mas não tem.",
    historyTitles: [
      "Em 1773, aconteceu o protesto conhecido como Boston Tea Party."
    ],
    historyDetail:
      "Colonos lançaram chá britânico ao porto de Boston. " +
      "O protesto tornou-se um símbolo da resistência ao poder britânico.",
    taleTitle: "O pescador que já tinha aquilo que procurava.",
    taleText:
      "Um homem aconselhou o pescador a trabalhar mais para um dia descansar. " +
      "O pescador sorriu e perguntou: e o que estou eu a fazer agora?"
  },
  { // Quinta-feira, 17 de dezembro
    learnTitle: "O mel bem conservado pode durar muito tempo.",
    learnDetail:
      "O seu baixo teor de água dificulta o crescimento de muitos microrganismos. " +
      "A conservação depende também do recipiente e das condições de armazenamento.",
    historyTitles: [
      "Em 1903, os irmãos Wright realizaram um voo motorizado controlado."
    ],
    historyDetail:
      "O voo ocorreu perto de Kitty Hawk, nos Estados Unidos. " +
      "O acontecimento tornou-se um marco na história da aviação.",
    taleTitle: "O jovem pediu um atalho e recebeu uma pá.",
    taleText:
      "O mestre entregou uma pá ao aluno que procurava uma solução fácil. " +
      "O aluno percebeu que alguns caminhos só aparecem enquanto trabalhamos."
  },
  { // Sexta-feira, 18 de dezembro
    learnTitle: "Algumas espécies de bambu crescem muito depressa.",
    learnDetail:
      "Em condições favoráveis, certas espécies podem crescer dezenas de centímetros num dia. " +
      "Nem todas as espécies crescem ao mesmo ritmo.",
    historyTitles: [
      "Em 1892, estreou-se o bailado O Quebra-Nozes."
    ],
    historyDetail:
      "A estreia aconteceu em São Petersburgo. " +
      "A música de Tchaikovsky viria a tornar-se conhecida em todo o mundo.",
    taleTitle: "Dois monges atravessaram o rio, mas só um deixou o peso para trás.",
    taleText:
      "Um monge continuou a queixar-se de uma ajuda dada horas antes. " +
      "O outro respondeu: eu deixei aquele assunto no rio, tu ainda o carregas."
  },
  { // Sábado, 19 de dezembro
    learnTitle: "Os tubarões são mais antigos do que as primeiras árvores.",
    learnDetail:
      "A linhagem dos tubarões surgiu há centenas de milhões de anos. " +
      "As primeiras árvores apareceram depois desse passado aquático.",
    historyTitles: [
      "Em 1843, foi publicado Um Conto de Natal, de Charles Dickens."
    ],
    historyDetail:
      "A história de Ebenezer Scrooge chegou às livrarias em dezembro. " +
      "O livro tornou-se uma das narrativas natalícias mais conhecidas.",
    taleTitle: "A chávena estava cheia, mas o mestre continuou a servir.",
    taleText:
      "O visitante protestou quando o chá começou a transbordar. " +
      "O mestre respondeu: numa mente demasiado cheia, também não entra nada novo."
  }
];
