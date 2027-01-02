/* Semana começa sempre num domingo. Altera esta data e os sete conteúdos abaixo. */
const UPORTAL_WEEK_START = "2027-01-03";
/* Domingo = 0, segunda = 1, ..., sábado = 6.
   quoteText / quoteAuthor = máxima do início (a parte mais importante).
   learnTitle = título da curiosidade; learnTopic = tema (aparece por baixo);
   learnDetail = explicação (cerca de 15 segundos).
   historyTitle / historyDetail = a efeméride mais impactante do dia.
   taleTitle = frase de impacto; taleText = conto (até cerca de 90 segundos).
   Para manter o editor legível, cada linha de código tem menos de 80
   caracteres. Em cada linha, o espaço antes das aspas finais é necessário. */
const UPORTAL_DAYS = [
  { // DOMINGO 3
    quoteText: "A paciência e o tempo fazem mais do que a força ou a raiva.",
    quoteAuthor: "Jean de La Fontaine",
    learnTitle: "Quando olhas para o Sol, estás a ver o passado.",
    learnTopic: "Ciência",
    learnDetail:
      "A luz do Sol demora cerca de 8 minutos e 20 segundos a chegar à " +
      "Terra. Por isso, vemo-lo sempre como era há pouco mais de oito " +
      "minutos. Quanto mais longe olhamos no espaço, mais recuamos no " +
      "tempo.",
    historyTitle:
      "No dia 3 de janeiro de 1938 (Roosevelt cria a fundação que daria " +
      "origem à March of Dimes)",
    historyDetail:
      "O Presidente Franklin D. Roosevelt criou a Fundação Nacional para a " +
      "Paralisia Infantil e convidou os americanos a enviar moedas de dez " +
      "cêntimos para a Casa Branca. A campanha, conhecida como «March of " +
      "Dimes», recebeu milhões de moedas e de cartas de gente comum. O " +
      "dinheiro financiou a investigação que levou às vacinas de Jonas " +
      "Salk e de Albert Sabin, e a poliomielite, que paralisava milhares " +
      "de crianças, ficou quase erradicada. Muitos pequenos gestos podem " +
      "vencer uma grande doença.",
    taleTitle: "O iaque só andava quando deixávamos de lhe dar ordens.",
    taleText:
      "Numa aldeia dos Himalaias, o jovem Tenzin tinha uma missão simples: " +
      "levar o iaque Norbu, carregado de sal, até ao vale do outro lado da " +
      "montanha, antes de a neve fechar o desfiladeiro.\n\n" +
      "O problema era que Norbu não queria andar.\n\n" +
      "Tenzin puxou-o pela corda. Norbu ficou. Empurrou-o por trás. Norbu " +
      "ficou. Gritou, cantou, prometeu-lhe a melhor erva do vale e " +
      "ameaçou-o com o pior dos destinos, que era a panela da avó. Norbu " +
      "mastigou o ar, de olhos meio fechados, como quem ouve um sermão que " +
      "já conhece de cor.\n\n" +
      "Desesperado, Tenzin sentou-se numa pedra e largou a corda. Olhou " +
      "para as bandeiras de oração a tremer ao vento e suspirou tão fundo " +
      "que a respiração virou nuvem.\n\n" +
      "— Está bem — disse. — Tu é que sabes.\n\n" +
      "Passaram alguns minutos de silêncio. Depois, ouviu um passo pesado. " +
      "Norbu, sem pressa nenhuma, começou a subir o caminho. Tenzin correu " +
      "atrás dele e reparou que o iaque escolhia sempre o lado onde a neve " +
      "estava mais dura e o gelo não cedia.\n\n" +
      "Chegaram ao desfiladeiro ao pôr do sol, minutos antes de a neve " +
      "começar a cair.\n\n" +
      "À noite, junto ao fogo, a avó perguntou como correra a viagem.\n\n" +
      "— Aprendi uma coisa — disse Tenzin. — O Norbu não anda quando lhe " +
      "mandam. Anda quando percebe que vamos juntos.\n\n" +
      "— Isso não vale só para iaques — respondeu a avó, e serviu-lhe mais " +
      "chá e roti com manteiga."
  },
  { // SEGUNDA 4
    quoteText: "O universal é o local sem paredes.",
    quoteAuthor: "Miguel Torga",
    learnTitle:
      "«Quarentena» quer dizer quarenta, e nasceu em navios parados ao " +
      "largo.",
    learnTopic: "Língua portuguesa",
    learnDetail:
      "A palavra vem do italiano quaranta giorni, «quarenta dias», o tempo " +
      "que os navios suspeitos de trazer a peste tinham de esperar antes " +
      "de desembarcar nos portos italianos, como Veneza, entre os séculos " +
      "XIV e XV.",
    historyTitle: "No dia 4 de janeiro de 1809 (nasce Louis Braille)",
    historyDetail:
      "Em Coupvray, perto de Paris, nasceu Louis Braille, que ficou cego " +
      "ainda criança, depois de um acidente. Aos 15 anos, aperfeiçoou um " +
      "sistema de pontos em relevo, baseado num método de comunicação " +
      "militar, que se lê com a ponta dos dedos. A invenção deu a milhões " +
      "de pessoas cegas a possibilidade de ler, escrever e estudar com " +
      "autonomia. O seu aniversário é hoje o Dia Mundial do Braille, e o " +
      "sistema continua em uso em todo o mundo.",
    taleTitle:
      "O pintor deixou um canto em branco, e o imperador passou meses a " +
      "olhar para ele.",
    taleText:
      "No tempo da dinastia Song, o imperador encomendou ao pintor Xu Ming " +
      "uma paisagem para a parede do seu salão. Pediu montanhas, névoa e " +
      "um rio, e avisou que queria tudo perfeito.\n\n" +
      "Xu Ming trabalhou três meses. Quando revelou a obra, a corte " +
      "suspirou: as montanhas subiam como fumo, a névoa parecia respirar e " +
      "o rio corria tão bem que alguém jurou ouvi-lo. Mas, no canto " +
      "inferior direito, havia um grande espaço vazio.\n\n" +
      "— Está inacabado — disse o ministro, a ajeitar as mangas.\n\n" +
      "— Está esquecido — disse outro.\n\n" +
      "— Falta ali uma ponte — sugeriu um terceiro. — Ou um pavilhão. Ou, " +
      "pelo menos, uma garça.\n\n" +
      "O imperador franziu o sobrolho.\n\n" +
      "— Xu Ming, explica-te.\n\n" +
      "O pintor fez uma vénia.\n\n" +
      "— Majestade, pintei tudo o que sei. Aquele canto é o que não sei, e " +
      "reservei-o para o senhor.\n\n" +
      "O imperador, que não gostava de enigmas, ordenou que a pintura " +
      "ficasse onde estava e que ninguém lhe tocasse. Durante semanas, " +
      "passou por ela a resmungar. Depois, passou a parar. Depois, passou " +
      "a sentar-se em frente, com o chá a arrefecer, a olhar para o canto " +
      "em branco e a perceber que ali cabiam todas as suas preocupações, " +
      "uma a uma, sem fazerem barulho.\n\n" +
      "Um dia, o ministro encontrou-o a sorrir.\n\n" +
      "— Majestade, quer que chame o pintor para acabar a obra?\n\n" +
      "— Não — disse o imperador. — É a única parte da parede onde me " +
      "deixam sossegado."
  },
  { // TERÇA 5
    quoteText: "O que importa não é aquilo que olhas, mas aquilo que vês.",
    quoteAuthor: "Henry David Thoreau",
    learnTitle: "Os corvos nunca esquecem um rosto, nem quem lhes fez mal.",
    learnTopic: "Natureza",
    learnDetail:
      "Numa experiência da Universidade de Washington, investigadores com " +
      "uma máscara capturaram corvos. Anos depois, as aves continuavam a " +
      "reconhecer e a repreender quem usava essa máscara, e até corvos que " +
      "nunca tinham sido capturados se juntaram aos protestos.",
    historyTitle:
      "No dia 5 de janeiro de 1896 (um jornal de Viena revela a descoberta " +
      "dos raios X)",
    historyDetail:
      "O jornal austríaco Die Presse noticiou, na primeira página, que o " +
      "físico alemão Wilhelm Röntgen tinha descoberto raios capazes de " +
      "fotografar o interior do corpo humano. Röntgen fizera a descoberta " +
      "em novembro de 1895 e, semanas depois, mostrara a primeira imagem, " +
      "a mão da sua mulher, com o anel bem visível. A notícia correu o " +
      "mundo em dias, e os hospitais começaram a usar os raios X para ver " +
      "ossos partidos e balas alojadas no corpo. Röntgen não patenteou a " +
      "descoberta, para que beneficiasse toda a gente, e recebeu o " +
      "primeiro Nobel da Física, em 1901.",
    taleTitle:
      "Perdeu um debate para uma vendedora de figos, e foi o dia em que " +
      "mais aprendeu.",
    taleText:
      "Em Atenas, no tempo dos grandes debates da ágora, o filósofo " +
      "Aristides tinha fama de nunca perder uma discussão. Discutia com " +
      "mestres, com soldados e, nos dias maus, com os pombos.\n\n" +
      "Certa manhã, parou numa banca de figos e perguntou o preço à " +
      "vendedora, Melina.\n\n" +
      "— Uma moeda por cinco.\n\n" +
      "— Uma moeda! — exclamou Aristides, a erguer o dedo. — Mas o que é o " +
      "preço, Melina? Uma propriedade do figo ou uma ilusão do desejo? Se " +
      "eu não os desejasse, valeriam alguma coisa? E, se valem só porque " +
      "os desejo, quem é o verdadeiro dono do valor?\n\n" +
      "Melina continuou a arrumar os figos.\n\n" +
      "— Se não desejasse figos — disse, por fim —, não tinha parado na " +
      "minha banca. E, se parou, é porque quer figos. Cinco por uma " +
      "moeda.\n\n" +
      "Aristides abriu a boca e fechou-a. Tentou uma segunda pergunta, " +
      "depois uma terceira, e a multidão à volta começou a rir e a pedir " +
      "mais. Melina, que não tinha tempo para filosofias, acabou por lhe " +
      "pôr um figo na mão.\n\n" +
      "— Prove. É a melhor resposta que conheço.\n\n" +
      "O filósofo provou. Era, de facto, o melhor figo de Atenas.\n\n" +
      "— Bem... — murmurou. — Este argumento é irrefutável.\n\n" +
      "Comprou figos para todos os discípulos.\n\n" +
      "— Perdi um debate — anunciou, a repartir o saco — e ganhei uma " +
      "lição.\n\n" +
      "— Qual? — perguntaram eles, de boca cheia.\n\n" +
      "— Que nem todas as perguntas precisam de resposta. Por vezes " +
      "basta... uma prova."
  },
  { // QUARTA 6
    quoteText: "Nada de grande se conseguiu sem entusiasmo.",
    quoteAuthor: "Ralph Waldo Emerson",
    learnTitle: "O bolo-rei nasceu em França e só chegou a Portugal em 1869.",
    learnTopic: "História e tradições",
    learnDetail:
      "Foi o pasteleiro Baltazar Castanheiro, da Confeitaria Nacional, em " +
      "Lisboa, que trouxe a receita de França e a apresentou aos " +
      "portugueses em 1869. A fava escondida na massa, que obriga quem a " +
      "encontra a pagar o bolo do ano seguinte, era tradição do Dia de Reis.",
    historyTitle:
      "No dia 6 de janeiro de 1838 (Samuel Morse faz a primeira " +
      "demonstração pública do telégrafo)",
    historyDetail:
      "Em Morristown, no estado de Nova Jérsia, Samuel Morse e Alfred Vail " +
      "mostraram ao público um aparelho capaz de enviar mensagens por fio, " +
      "em pontos e traços. Nascia o código Morse e, com ele, as " +
      "comunicações à distância quase instantâneas: até então, uma notícia " +
      "viajava à velocidade de um cavalo ou de um navio. Em poucas " +
      "décadas, os cabos atravessaram continentes e oceanos, e o mundo " +
      "ficou mais pequeno.",
    taleTitle:
      "Quem encontrar a fava paga o bolo-rei, e ninguém queria pagar.",
    taleText:
      "No Dia de Reis, há muito anos, em casa da avó Amélia, estava sobre a mesa o tradicional bolo-rei " +
      "enorme, cheio de frutas cristalizadas, e uma regra que toda a " +
      "família conhecia de cor: quem encontrasse a fava pagava o bolo do " +
      "ano seguinte.\n\n" +
      "Por isso, cada fatia era mordida com a desconfiança de um detetive. " +
      "O tio Rui cortava a sua em pedacinhos, a cunhada Ana passava " +
      "os dentes pela massa como quem faz uma revista alfandegária, e o " +
      "pequeno Vasco mastigava devagar, com ar de quem ia a tribunal.\n\n" +
      "— Isto nunca foi tão tenso — murmurou o primo Nuno.\n\n" +
      "Foi então que o avô Armando, com uma fatia enorme no prato, parou " +
      "de mastigar. Fez uma cara estranha. Tirou qualquer coisa da boca, " +
      "escondeu-a depressa no guardanapo e sorriu para a sala.\n\n" +
      "— Delicioso, Amélia!\n\n" +
      "A avó, que o conhecia há cinquenta anos, levantou uma " +
      "sobrancelha.\n\n" +
      "— Armando. Tens uma fava no guardanapo.\n\n" +
      "— Não tenho.\n\n" +
      "— Tens. Vejo-a daqui.\n\n" +
      "O avô abriu o guardanapo, derrotado, e a sala inteira explodiu em " +
      "palmas e gargalhadas.\n\n" +
      "— Pago eu o bolo do ano que vem — disse ele, a rir. — Mas só com " +
      "uma condição: que venham todos comê-lo cá a casa.\n\n" +
      "Ninguém discutiu. No fim de contas, quem encontra a fava ganha " +
      "sempre o mesmo prémio: um lugar à mesa no ano seguinte."
  },
  { // QUINTA 7
    quoteText: "A esperança é uma coisa com penas, que pousa na alma.",
    quoteAuthor: "Emily Dickinson",
    learnTitle: "Pessoa foi vários poetas, e até fez o horóscopo de cada um.",
    learnTopic: "Arte e literatura",
    learnDetail:
      "Alberto Caeiro, Ricardo Reis e Álvaro de Campos são heterónimos de " +
      "Fernando Pessoa, com biografia, estilo e visão do mundo próprios. " +
      "Pessoa, que se interessava por astrologia, chegou a elaborar mapas " +
      "astrais para vários deles.",
    historyTitle:
      "No dia 7 de janeiro de 1610 (Galileu vê três «estrelas» junto a " +
      "Júpiter)",
    historyDetail:
      "Na noite de 7 de janeiro, Galileu apontou o telescópio a Júpiter e " +
      "viu três pequenos pontos de luz alinhados junto ao planeta. Nas " +
      "noites seguintes, percebeu que mudavam de posição e que havia um " +
      "quarto: eram luas a girar em torno de Júpiter. Era a prova de que " +
      "nem tudo girava à volta da Terra, e um forte apoio à visão de " +
      "Copérnico. Galileu publicou a descoberta ainda nesse ano, e a " +
      "astronomia nunca mais foi a mesma.",
    taleTitle:
      "A estrada fez uma curva para não incomodar os elfos, e saiu mais " +
      "barata.",
    taleText:
      "Na Islândia, Gunnar, engenheiro de estradas acabado de chegar de " +
      "Reiquiavique, olhava para o mapa e depois para a enorme rocha de " +
      "basalto que bloqueava o traçado da nova estrada.\n\n" +
      "— Bastam umas cargas de explosivo e a pedra desaparece — disse ao " +
      "capataz.\n\n" +
      "— Não me parece boa ideia — respondeu o capataz, Einar, a coçar a " +
      "barba. — Essa pedra é casa dos elfos.\n\n" +
      "Gunnar riu-se.\n\n" +
      "— Elfos? Einar, estamos em pleno século XXI.\n\n" +
      "— Não disse que os vi. Disse que a pedra é deles. Da última vez que " +
      "alguém lhe mexeu, as máquinas avariaram todas na mesma semana.\n\n" +
      "— Coincidência.\n\n" +
      "— Certamente. Mas a coincidência tem o mau hábito de se repetir.\n\n" +
      "Gunnar pensou em discutir, mas reparou que os operários tinham " +
      "parado de trabalhar e o olhavam com uma mistura de educação e " +
      "firmeza. Suspirou e, por brincadeira, desenhou no mapa uma curva " +
      "suave à volta da rocha.\n\n" +
      "A curva, para surpresa de todos, evitava um declive perigoso e " +
      "poupava meio dia de obra.\n\n" +
      "— Vês? — disse Einar. — Os elfos percebem de estradas.\n\n" +
      "— Percebem de economia — resmungou Gunnar, mas sorria.\n\n" +
      "Quando a estrada ficou pronta, alguém deixou ao pé da pedra uma " +
      "pequena tigela de leite. Gunnar disse que era para o gato. Nunca se " +
      "viu gato nenhum por ali, mas, de manhã, a tigela estava sempre " +
      "vazia."
  },
  { // SEXTA 8
    quoteText: "Cair sete vezes, levantar-se oito.",
    quoteAuthor: "Provérbio japonês",
    learnTitle:
      "O cérebro pesa 2 % do corpo e gasta cerca de 20 % da energia.",
    learnTopic: "Ciência",
    learnDetail:
      "Pesa, em média, pouco mais de um quilo, mas consome cerca de um " +
      "quinto da energia que o corpo gasta em repouso. Ou seja, pensar " +
      "cansa, e não é só impressão.",
    historyTitle: "No dia 8 de janeiro de 1942 (nasce Stephen Hawking)",
    historyDetail:
      "Em Oxford, nasceu Stephen Hawking, exatamente 300 anos depois da " +
      "morte de Galileu. Aos 21 anos, foi-lhe diagnosticada uma doença " +
      "motoneuronal, e os médicos previram-lhe poucos anos de vida. Viveu " +
      "mais de cinco décadas, tornou-se um dos físicos mais conhecidos do " +
      "mundo, com trabalhos sobre os buracos negros e a origem do " +
      "universo, e escreveu «Uma Breve História do Tempo», que levou a " +
      "cosmologia a milhões de leitores. Mostrou que a mente pode viajar " +
      "muito mais longe do que o corpo.",
    taleTitle:
      "Regatearam durante uma hora, e os dois foram para casa convencidos " +
      "de que tinham ganho.",
    taleText:
      "No delta do Mekong, ao nascer do sol, o mercado flutuante enchia-se " +
      "de barcos carregados de ananases, melancias e mangas. Cada vendedor " +
      "pendurava no topo do mastro um exemplar do que vendia, para que os " +
      "compradores soubessem ao longe o que havia em cada barco.\n\n" +
      "A senhora Lan tinha o barco mais pequeno e o mastro mais torto, com " +
      "uma manga que nunca ficava direita. Mas tinha as melhores mangas do " +
      "mercado.\n\n" +
      "Naquela manhã, um viajante estrangeiro aproximou-se a remar e " +
      "apontou para a fruta.\n\n" +
      "— Quanto?\n\n" +
      "— Cinquenta mil dongs o quilo.\n\n" +
      "— Muito caro! Dou vinte.\n\n" +
      "— Trinta e cinco — disse Lan, a sorrir.\n\n" +
      "— Vinte e cinco.\n\n" +
      "— Trinta.\n\n" +
      "Durante uma hora, entre gargalhadas, suspiros e gestos dramáticos, " +
      "negociaram de um barco para o outro, enquanto os vizinhos apostavam " +
      "em quem cedia primeiro. Por fim, chegaram aos trinta e dois mil e " +
      "apertaram a mão com ar de quem terminou uma guerra.\n\n" +
      "O viajante foi-se embora convencido de que tinha feito o negócio do " +
      "ano. Lan ficou a acenar, convencida do mesmo.\n\n" +
      "— Mas, senhora Lan — disse o vizinho do barco ao lado —, ele pagou " +
      "menos do que pediste.\n\n" +
      "— Pagou — respondeu ela, a endireitar a manga torta do mastro. — " +
      "Mas ficou a conversar comigo mais tempo do que qualquer freguês da " +
      "semana. E isso não se vende ao quilo."
  },
  { // SÁBADO 9
    quoteText: "Devagar se vai ao longe.",
    quoteAuthor: "Provérbio português",
    learnTitle:
      "As tartarugas-marinhas voltam à praia onde nasceram, guiadas pela " +
      "Terra.",
    learnTopic: "Natureza",
    learnDetail:
      "Décadas depois de saírem do ovo, as fêmeas regressam à região onde " +
      "nasceram para desovar. Os cientistas acreditam que se orientam pelo " +
      "campo magnético da Terra, que funciona para elas como uma espécie " +
      "de mapa.",
    historyTitle:
      "No dia 9 de janeiro de 2007 (Steve Jobs apresenta o iPhone)",
    historyDetail:
      "No Macworld, em São Francisco, Steve Jobs apresentou um aparelho " +
      "que reunia um leitor de música, um telefone e um acesso à internet. " +
      "O iPhone chegou às lojas nesse verão e, com o ecrã tátil e as " +
      "aplicações que vieram depois, mudou a forma como comunicamos, " +
      "trabalhamos, aprendemos e nos orientamos. Em poucos anos, o " +
      "telemóvel deixou de ser um aparelho para telefonar e passou a ser " +
      "uma janela para o mundo.",
    taleTitle:
      "Tinha medo do nevoeiro até perceber que as cabras já sabiam o " +
      "caminho.",
    taleText:
      "Nos Alpes suíços, num verão de há muito tempo, o jovem pastor Lukas " +
      "levou pela primeira vez o rebanho de cabras, sozinho, para o pasto " +
      "alto. O pai dissera-lhe apenas: «Antes do anoitecer, estás de " +
      "volta.» E Lukas, que tinha medo de tudo, sobretudo de o desiludir, " +
      "partiu com o coração a fazer mais barulho do que os chocalhos.\n\n" +
      "A meio da tarde, o nevoeiro desceu sem aviso. Em minutos, Lukas já " +
      "não via as próprias botas. Gritou, e o grito voltou-lhe sem " +
      "resposta. Sentou-se no chão, com as mãos a tremer, convencido de " +
      "que iam passar a noite ali, perdidos.\n\n" +
      "Foi então que Berta, a cabra mais velha, de focinho branco de quem " +
      "já viu muitos invernos, encostou a cabeça ao seu ombro e começou a " +
      "andar.\n\n" +
      "— Berta, tu não sabes para onde...\n\n" +
      "A cabra continuou. Atrás dela, o rebanho inteiro, um chocalho a " +
      "seguir ao outro, formou uma fila que Lukas, sem outra ideia, seguiu " +
      "às apalpadelas. Os chocalhos desenhavam o caminho no ar, e as patas " +
      "das cabras, que nunca erram na pedra, conheciam cada curva.\n\n" +
      "Ao cair da noite, o nevoeiro abriu e ali estava o telhado do " +
      "curral, com uma luz acesa.\n\n" +
      "— Chegaste — disse o pai, à porta, sem fazer perguntas.\n\n" +
      "— Não fui eu — confessou Lukas. — Foi a Berta.\n\n" +
      "— Então aprendeste a primeira regra do pastor — sorriu o pai. — " +
      "Quando não vês o caminho, segue quem o conhece.\n\n" +
      "Berta, por seu lado, já estava a comer a couve da horta."
  }
];
