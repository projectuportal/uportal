/*
 * UPORTAL | MANUTENÇÃO SEMANAL
 * 1. Altera APENAS UPORTAL_WEEK_START para o domingo da nova semana (AAAA-MM-DD).
 * 2. Preenche os 7 objetos por ordem: domingo (0) até sábado (6).
 * 3. Em cada dia escreve:
 *      learnTitle    = teaser de "Aprendo ou Recordo?"
 *      learnDetail   = explicação de "Aprendo ou Recordo?"
 *      historyTitles = lista de 2 ou 3 teasers de "Foi assim em..."
 *      historyDetail = explicações das efemérides, na mesma ordem
 *      taleTitle     = teaser de "Contos e Lendas"
 *      taleText      = conto completo
 * 4. Campos vazios deixam o dia "em preparação" (sem apresentar itens incompletos).
 * 5. Usa "texto" + "continuação" e \n para mudanças de linha no site.
 *    Escapa aspas internas com \". Evita linhas de código superiores a 100 caracteres.
 * 6. Não precisas de alterar index.html nem style.css nas semanas seguintes.
 */
const UPORTAL_WEEK_START = "2026-12-13"; // DOMINGO: trocar esta data semanalmente.

const UPORTAL_DAYS = [
  { // DIA 0: DOMINGO | 2026-12-13
    learnTitle: "", // TEASER: Aprendo ou Recordo?
    learnDetail: "", // EXPLICAÇÃO: Aprendo ou Recordo?
    historyTitles: [
      // TEASERS: colocar aqui 2 ou 3 títulos de efemérides, cada um entre aspas.
    ],
    historyDetail: "", // EXPLICAÇÕES: Foi assim em... (usar \n\n entre efemérides)
    taleTitle: "", // TEASER: Contos e Lendas
    taleText: "" // CONTO COMPLETO: Contos e Lendas
  },
  { // DIA 1: SEGUNDA-FEIRA | 2026-12-14
    learnTitle: "", // TEASER: Aprendo ou Recordo?
    learnDetail: "", // EXPLICAÇÃO: Aprendo ou Recordo?
    historyTitles: [
      // TEASERS: colocar aqui 2 ou 3 títulos de efemérides, cada um entre aspas.
    ],
    historyDetail: "", // EXPLICAÇÕES: Foi assim em...
    taleTitle: "", // TEASER: Contos e Lendas
    taleText: "" // CONTO COMPLETO: Contos e Lendas
  },
  { // DIA 2: TERÇA-FEIRA | 2026-12-15 | CONTEÚDO EXISTENTE PRESERVADO
    learnTitle:
      "Quando um vulcão escreveu um romance\n" +
      "Ciência, história e literatura",
    learnDetail:
      "Em abril de 1815, o vulcão Tambora, na ilha indonésia de Sumbawa, " +
      "entrou em erupção com uma violência sem paralelo na história " +
      "registada. Cinzas e gases de enxofre subiram à estratosfera e " +
      "arrefeceram o planeta, e 1816 ficou conhecido como o «ano sem " +
      "verão», com colheitas perdidas na Europa e na América do Norte.\n\n" +
      "Em junho desse ano, junto ao lago de Genebra, o frio e a chuva " +
      "prenderam em casa um grupo de amigos: Lord Byron, Percy Shelley, " +
      "Mary Shelley e o médico John Polidori. Para vencer o tédio, Byron " +
      "propôs que cada um escrevesse uma história de fantasmas. Dessa " +
      "competição nasceu a semente de Frankenstein, de Mary Shelley, " +
      "publicado em 1818, e O Vampiro, de Polidori, considerado um dos " +
      "antepassados da literatura de vampiros.\n\n" +
      "Há ainda uma hipótese popular, tratada com cautela pelos " +
      "historiadores: a escassez de aveia, e portanto de cavalos, terá " +
      "estimulado o alemão Karl Drais a inventar, em 1817, a «máquina de " +
      "correr», antepassada da bicicleta.\n\n" +
      "Um vulcão do outro lado do mundo, e dois géneros literários que " +
      "ainda hoje nos assombram.",
    historyTitles: [
      "15 DE DEZEMBRO DE 1791: NASCE A DECLARAÇÃO DE DIREITOS DOS EUA",
      "15 DE DEZEMBRO DE 1970: A VÉNERA 7 TRANSMITE DADOS DE VÉNUS",
      "15 DE DEZEMBRO DE 2001: A TORRE DE PISA REABRE AO PÚBLICO"
    ],
    historyDetail:
      "15 DE DEZEMBRO DE 1791: NASCE A DECLARAÇÃO DE DIREITOS DOS EUA\n" +
      "Neste dia entraram oficialmente em vigor as dez primeiras " +
      "emendas à Constituição dos Estados Unidos, conhecidas como " +
      "Bill of Rights. Estas garantias fundamentais incluem a " +
      "liberdade de expressão, de religião e de imprensa, servindo " +
      "ainda hoje de referência para muitas democracias modernas.\n\n" +
      "15 DE DEZEMBRO DE 1970: A VÉNERA 7 TRANSMITE DADOS DE VÉNUS\n" +
      "A sonda soviética Vénéra 7 conseguiu pousar em Vénus e enviar " +
      "dados durante alguns minutos a partir da superfície do planeta. " +
      "Foi a primeira vez que um engenho construído pelo ser humano " +
      "transmitiu informação depois de aterrar noutro planeta, marco " +
      "histórico da exploração espacial que abriu caminho a muitas " +
      "missões posteriores.\n\n" +
      "15 DE DEZEMBRO DE 2001: A TORRE DE PISA REABRE AO PÚBLICO\n" +
      "Após mais de uma década de trabalhos destinados a estabilizar " +
      "a sua inclinação característica, a Torre de Pisa voltou a " +
      "receber visitantes. O monumento permaneceu encerrado durante " +
      "anos para garantir a sua preservação e segurança futuras.",
    taleTitle: "QUANDO O MESTRE PERDEU O BURRO",
    taleText:
      "Um discípulo correu apressadamente até ao mestre.\n" +
      "\"Mestre! Mestre! O seu burro fugiu!\"\n" +
      "O mestre respondeu:\n" +
      "\"Que interessante.\"\n" +
      "Passados dois dias voltou a correr.\n" +
      "\"Mestre! O burro voltou e trouxe três burros selvagens!\"\n" +
      "O mestre respondeu:\n" +
      "\"Que interessante.\"\n" +
      "Mais tarde, o filho do mestre tentou domar um dos burros " +
      "selvagens, caiu e partiu uma perna.\n" +
      "Os vizinhos lamentaram:\n" +
      "\"Que infelicidade!\"\n" +
      "O mestre respondeu:\n" +
      "\"Que interessante.\"\n" +
      "Na semana seguinte chegaram soldados para recrutar todos " +
      "os jovens da aldeia para a guerra.\n" +
      "Ao verem a perna partida deixaram o rapaz ficar.\n" +
      "Os vizinhos exclamaram:\n" +
      "\"Que sorte!\"\n" +
      "O mestre respondeu novamente:\n" +
      "\"Que interessante.\"\n" +
      "O discípulo perguntou:\n" +
      "\"Mestre, porque responde sempre da mesma maneira?\"\n" +
      "O mestre sorriu.\n" +
      "\"Porque as pessoas decidem cedo demais se algo é bom ou " +
      "mau. Eu prefiro esperar para ver o resto da história.\"\n" +
      "Talvez algumas das nossas maiores sortes tenham começado " +
      "por parecer azar.\n" +
      "E alguns dos nossos maiores azares tenham começado por " +
      "parecer sorte."
  },
  { // DIA 3: QUARTA-FEIRA | 2026-12-16 | CONTEÚDO EXISTENTE PRESERVADO
    learnTitle: "As girafas têm o mesmo número de vértebras cervicais que os humanos.",
    learnDetail:
      "Apesar do pescoço muito mais longo, as girafas possuem apenas sete " +
      "vértebras cervicais, exatamente como os seres humanos. A diferença " +
      "está no tamanho de cada vértebra, que pode ultrapassar os 25 " +
      "centímetros de comprimento.",
    historyTitles: [
      "16 DE DEZEMBRO DE 1773: BOSTON TEA PARTY",
      "16 DE DEZEMBRO DE 1944: INÍCIO DA BATALHA DAS ARDENAS",
      "16 DE DEZEMBRO DE 1991: INDEPENDÊNCIA DO CAZAQUISTÃO"
    ],
    historyDetail:
      "16 DE DEZEMBRO DE 1773: BOSTON TEA PARTY\n" +
      "Colonos norte-americanos lançaram ao mar carregamentos de chá " +
      "britânico em protesto contra a tributação imposta por Londres. " +
      "O episódio tornou-se um dos símbolos da futura independência dos " +
      "Estados Unidos.\n\n" +
      "16 DE DEZEMBRO DE 1944: INÍCIO DA BATALHA DAS ARDENAS\n" +
      "A Alemanha lançou a sua última grande ofensiva na Frente Ocidental " +
      "durante a Segunda Guerra Mundial. A batalha decorreu em condições " +
      "de inverno rigoroso e tornou-se um dos confrontos mais conhecidos " +
      "do conflito.\n\n" +
      "16 DE DEZEMBRO DE 1991: INDEPENDÊNCIA DO CAZAQUISTÃO\n" +
      "O Cazaquistão declarou a sua independência da União Soviética, " +
      "tornando-se a última das repúblicas soviéticas a fazê-lo.",
    taleTitle: "O PESCADOR SATISFEITO",
    taleText:
      "Alguém perguntou a um pescador:\n" +
      "\"Porque não pescas mais peixes?\"\n" +
      "O pescador respondeu:\n" +
      "\"Porque já tenho o suficiente para hoje.\"\n" +
      "\"Mas se pescasses mais, poderias ganhar mais dinheiro.\"\n" +
      "\"E depois?\" perguntou o pescador.\n" +
      "\"Poderias comprar barcos, contratar pessoas e um dia descansar.\"\n" +
      "O pescador sorriu.\n" +
      "\"E o que pensa que estou a fazer agora?\"\n" +
      "Existe uma diferença entre crescer e esquecer-se de viver."
  },
  { // DIA 4: QUINTA-FEIRA | 2026-12-17
    learnTitle: "", // TEASER: Aprendo ou Recordo?
    learnDetail: "", // EXPLICAÇÃO: Aprendo ou Recordo?
    historyTitles: [
      // TEASERS: colocar aqui 2 ou 3 títulos de efemérides, cada um entre aspas.
    ],
    historyDetail: "", // EXPLICAÇÕES: Foi assim em...
    taleTitle: "", // TEASER: Contos e Lendas
    taleText: "" // CONTO COMPLETO: Contos e Lendas
  },
  { // DIA 5: SEXTA-FEIRA | 2026-12-18
    learnTitle: "", // TEASER: Aprendo ou Recordo?
    learnDetail: "", // EXPLICAÇÃO: Aprendo ou Recordo?
    historyTitles: [
      // TEASERS: colocar aqui 2 ou 3 títulos de efemérides, cada um entre aspas.
    ],
    historyDetail: "", // EXPLICAÇÕES: Foi assim em...
    taleTitle: "", // TEASER: Contos e Lendas
    taleText: "" // CONTO COMPLETO: Contos e Lendas
  },
  { // DIA 6: SÁBADO | 2026-12-19
    learnTitle: "", // TEASER: Aprendo ou Recordo?
    learnDetail: "", // EXPLICAÇÃO: Aprendo ou Recordo?
    historyTitles: [
      // TEASERS: colocar aqui 2 ou 3 títulos de efemérides, cada um entre aspas.
    ],
    historyDetail: "", // EXPLICAÇÕES: Foi assim em...
    taleTitle: "", // TEASER: Contos e Lendas
    taleText: "" // CONTO COMPLETO: Contos e Lendas
  }
];
