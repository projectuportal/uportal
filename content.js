/* Semana começa sempre num domingo. Altera esta data e os sete conteúdos abaixo. */
const UPORTAL_WEEK_START = "2026-12-27";
/* Domingo = 0, segunda = 1, ..., sábado = 6.
   learnTitle = título da curiosidade; learnTopic = tema (aparece por baixo);
   learnDetail = explicação (cerca de 15 segundos).
   historyTitles = 3 efemérides por ordem cronológica; historyDetail = 3
   explicações, pela mesma ordem (o título é repetido a negrito no início).
   taleTitle = frase de impacto; taleText = conto (até cerca de 90 segundos).
   Para manter o editor legível, cada linha de código tem menos de 80
   caracteres. Em cada linha, o espaço antes das aspas finais é necessário. */
const UPORTAL_DAYS = [
  { // DOMINGO 27
    learnTitle: "A Lua afasta-se da Terra ao ritmo a que crescem as unhas.",
    learnTopic: "Ciência",
    learnDetail:
      "Medições feitas com lasers, apontados a refletores deixados na Lua " +
      "pelas missões Apollo, mostram que o nosso satélite se afasta cerca " +
      "de 3,8 centímetros por ano. É pouco, mas, ao longo de milhões de " +
      "anos, os dias na Terra vão ficando mais longos.",
    historyTitles: [
      "No dia 27 de dezembro de 1571 (nasce o astrónomo Johannes Kepler)",
      "No dia 27 de dezembro de 1831 (o HMS Beagle parte com Charles " +
      "Darwin a bordo)",
      "No dia 27 de dezembro de 1904 (estreia «Peter Pan», em Londres)"
    ],
    historyDetail: [
      "Em Weil der Stadt, no sul da Alemanha, nasceu o homem que " +
      "descobriria as leis do movimento dos planetas. Kepler provou que " +
      "as órbitas são elipses e não círculos perfeitos, e as suas leis " +
      "abriram caminho a Newton. Foi um sonhador rigoroso, que fez da " +
      "harmonia do cosmos uma ciência exata.",
      "Depois de vários adiamentos por mau tempo, o navio largou de " +
      "Plymouth, em Inglaterra, para uma viagem de cinco anos à volta do " +
      "mundo. O jovem naturalista Charles Darwin tinha 22 anos e levava " +
      "a curiosidade que lhe daria, mais tarde, a teoria da evolução. " +
      "Há viagens que mudam a maneira como vemos a vida.",
      "A peça de J. M. Barrie, sobre o rapaz que não queria crescer, " +
      "estreou-se no Duke of York’s Theatre e conquistou o público. A " +
      "certa altura, Peter Pan pede à plateia que bata palmas para " +
      "salvar a fada Sininho. Há mais de cem anos que muita gente " +
      "continua a acreditar em fadas."
    ],
    taleTitle:
      "Até os deuses precisaram de uma esponja para corrigir o que " +
      "escreveram.",
    taleText:
      "Nas margens do Nilo, em Mênfis, o jovem escriba Neferu copiava um " +
      "decreto do faraó quando, a meio da última linha, escreveu o nome " +
      "de uma cidade com os símbolos errados. Gelou. Ao lado, o velho " +
      "mestre Ptahmose fingia dormir.\n\n" +
      "— Está estragado! — sussurrou Neferu. — O decreto é do faraó. " +
      "Vão cortar-me as mãos!\n\n" +
      "— Ninguém corta mãos por um erro — disse o mestre, abrindo um " +
      "olho. — Corta-se, quando muito, a paciência dos outros escribas, " +
      "que querem almoçar.\n\n" +
      "Pegou numa esponja molhada e apagou com cuidado o símbolo da tinta " +
      "fresca. Depois entregou o cálamo a Neferu.\n\n" +
      "— Escreve outra vez.\n\n" +
      "— O senhor nunca se engana?\n\n" +
      "— Eu? — riu-se o velho, a mostrar o saiote de linho coberto de " +
      "manchas. — Tenho o saiote mais corrigido de Mênfis. Até Thot, " +
      "que inventou a escrita, deve ter uma esponja escondida algures. " +
      "Quem escreve sem nunca apagar, ou não escreve, ou mente.\n\n" +
      "Neferu escreveu de novo, e o decreto seguiu para o palácio, limpo " +
      "e perfeito.\n\n" +
      "Anos mais tarde, já mestre, tinha uma esponja pendurada junto ao " +
      "tinteiro. Quando os alunos perguntavam para que servia, " +
      "respondia sempre:\n\n" +
      "— Para me lembrar de que errar também faz parte de saber escrever."
  },
  { // SEGUNDA 28
    learnTitle: "Quando dizemos «oxalá», estamos a pedir a Deus em árabe.",
    learnTopic: "Língua portuguesa",
    learnDetail:
      "«Oxalá» vem de uma expressão árabe que significa «se Deus quiser». " +
      "Chegou ao português durante os séculos de convivência com o mundo " +
      "árabe na Península Ibérica, tal como «azeite», «almofada» e " +
      "«alface».",
    historyTitles: [
      "No dia 28 de dezembro de 1612 (Galileu observa Neptuno sem saber)",
      "No dia 28 de dezembro de 1895 (os irmãos Lumière realizam a " +
      "primeira sessão pública de cinema)",
      "No dia 28 de dezembro de 1973 (assinada a lei de proteção das " +
      "espécies ameaçadas, nos Estados Unidos)"
    ],
    historyDetail: [
      "Ao apontar o telescópio a Júpiter, Galileu registou nos seus " +
      "cadernos uma «estrela» fraca nas proximidades. Era Neptuno, que " +
      "só seria descoberto como planeta mais de dois séculos depois, em " +
      "1846. Por vezes, o extraordinário passa mesmo diante dos nossos " +
      "olhos.",
      "No Grand Café, em Paris, um pequeno público pagou para ver as " +
      "primeiras imagens em movimento projetadas num ecrã, entre elas a " +
      "saída dos operários de uma fábrica. Os irmãos Auguste e Louis " +
      "Lumière tinham inventado o cinematógrafo. Nascia uma arte que " +
      "ainda hoje nos faz rir e chorar em conjunto, às escuras.",
      "O Presidente Richard Nixon promulgou o Endangered Species Act, " +
      "que protege espécies em risco de extinção e os seus habitats. A " +
      "lei teve apoio dos dois grandes partidos e ajudou a salvar " +
      "animais como a águia-careca, símbolo do país."
    ],
    taleTitle: "O segredo do kimchi da avó Park era não o fazer sozinha.",
    taleText:
      "Numa aldeia da Coreia, no tempo da dinastia Joseon, toda a gente " +
      "falava do kimchi da avó Park. Dizia-se que era o mais saboroso de " +
      "três vales, e, quando chegava o inverno, os vizinhos passavam " +
      "por casa dela só para o cheirar.\n\n" +
      "Naquele ano, o jovem Min-jun decidiu descobrir o segredo. " +
      "Escondeu-se atrás do muro, na manhã em que a avó começou a " +
      "preparar as couves, com um caderno, à espera de ver que " +
      "ingrediente misterioso ela deitava.\n\n" +
      "— Já podes sair — disse a avó, sem levantar os olhos. — Estás aí " +
      "desde o nascer do sol e já espantaste duas galinhas.\n\n" +
      "Min-jun saiu, vermelho.\n\n" +
      "— O segredo, avó... qual é?\n\n" +
      "— Passa-me aquela cesta.\n\n" +
      "Ele passou. Depois passou o sal, depois as pimentas vermelhas, " +
      "depois ajudou a carregar as couves para os potes de barro que se " +
      "enterram no chão. Ao fim da tarde, estava lá metade da aldeia, " +
      "de mãos vermelhas e a rir, cada um com a sua tarefa.\n\n" +
      "— Então? — perguntou a avó. — Descobriste?\n\n" +
      "— Acho que sim — disse Min-jun. — O segredo não está nas couves.\n\n" +
      "— Está nas mãos. Mas não digas a ninguém, senão deixam de vir " +
      "ajudar.\n\n" +
      "Min-jun guardou o caderno e nunca mais o abriu."
  },
  { // TERÇA 29
    learnTitle:
      "Os flamingos nascem cinzentos e só ficam cor-de-rosa pelo que " +
      "comem.",
    learnTopic: "Natureza",
    learnDetail:
      "As crias nascem com penugem cinzenta ou esbranquiçada. A cor rosada " +
      "vem dos pigmentos, chamados carotenoides, presentes nas algas e " +
      "nos pequenos crustáceos de que se alimentam. Sem essa dieta, as " +
      "penas vão perdendo a cor.",
    historyTitles: [
      "No dia 29 de dezembro de 1851 (abre em Boston a primeira YMCA dos " +
      "Estados Unidos)",
      "No dia 29 de dezembro de 1959 (Richard Feynman imagina um mundo " +
      "à escala dos átomos)",
      "No dia 29 de dezembro de 1989 (Václav Havel é eleito presidente " +
      "da Checoslováquia)"
    ],
    historyDetail: [
      "Em Boston, o capitão Thomas Sullivan e um grupo de voluntários " +
      "fundaram a primeira YMCA (Associação Cristã de Moços) americana, " +
      "inspirada na original de Londres. Queriam dar aos jovens que " +
      "chegavam às cidades um lugar seguro para estudar, conviver e " +
      "crescer. Hoje, a organização está presente em muitos países.",
      "Numa conferência no Caltech, o físico Richard Feynman perguntou " +
      "porque não escrever a Enciclopédia Britânica inteira na cabeça de " +
      "um alfinete e imaginou manipular átomos um a um. A palestra, " +
      "«There’s Plenty of Room at the Bottom», é muitas vezes apontada " +
      "como o ponto de partida da nanotecnologia.",
      "Poucas semanas depois da Revolução de Veludo, o dramaturgo e " +
      "antigo preso político foi eleito presidente pelo Parlamento. A " +
      "transição fez-se sem violência, e Havel defendia que a verdade e " +
      "a decência podem vencer o medo. Foi uma lição de que as palavras " +
      "também derrubam muros."
    ],
    taleTitle: "A página mais bela do livro tinha uma pegada de gato.",
    taleText:
      "No scriptorium de um mosteiro da Irlanda, no século IX, o irmão " +
      "Eoghan passava os dias a copiar os Evangelhos em pergaminho, com " +
      "uma pena de ganso e a tinta preta que fazia com galhas de " +
      "carvalho. Tinha uma só companhia: Pangur, um gato branco, que " +
      "olhava para a pena como quem olha para um rato.\n\n" +
      "Certa manhã, depois de três semanas de trabalho numa página " +
      "perfeita, Eoghan virou-se para molhar a pena. Pangur aproveitou, " +
      "saltou para a mesa e pisou o pergaminho, deixando uma pegada " +
      "negra mesmo no meio da letra inicial.\n\n" +
      "— Pangur! — gritou o monge, que raramente gritava. — Três " +
      "semanas!\n\n" +
      "O gato, imperturbável, lambeu uma pata. Eoghan pensou em raspar " +
      "o pergaminho, mas já o tinha raspado demasiadas vezes. Suspirou " +
      "e, em vez de apagar, pegou nas tintas coloridas e transformou a " +
      "mancha numa pequena flor, depois noutra, e noutra, até a letra " +
      "inteira ficar rodeada de espirais e folhas.\n\n" +
      "Quando o abade viu a página, ficou calado muito tempo.\n\n" +
      "— Quem fez esta letra?\n\n" +
      "— Eu — disse Eoghan. — E o gato, mas é uma colaboração que não " +
      "tenciono repetir.\n\n" +
      "Diz a história que o abade mandou guardar a página com todo o " +
      "cuidado. Do gato nada ficou escrito, mas conta-se que passou o " +
      "resto da vida a dormir em cima do livro, convencido de que era " +
      "ele o autor."
  },
  { // QUARTA 30
    learnTitle:
      "A «Noite Estrelada» não foi pintada ao ar livre, mas de memória.",
    learnTopic: "Arte",
    learnDetail:
      "Van Gogh pintou-a em junho de 1889, no asilo de Saint-Rémy, em " +
      "França, onde se tinha internado por vontade própria. O céu partiu " +
      "do que via da janela, mas a aldeia foi imaginada. Uma das imagens " +
      "mais amadas do mundo nasceu do atelier e da memória.",
    historyTitles: [
      "No dia 30 de dezembro de 1865 (nasce, em Bombaim, o escritor " +
      "Rudyard Kipling)",
      "No dia 30 de dezembro de 1927 (abre em Tóquio a primeira linha " +
      "de metropolitano da Ásia)",
      "No dia 30 de dezembro de 1993 (Israel e a Santa Sé assinam o " +
      "Acordo Fundamental)"
    ],
    historyDetail: [
      "O escritor britânico, autor de «O Livro da Selva», nasceu na " +
      "Índia e foi o mais jovem laureado de sempre com o Nobel da " +
      "Literatura, em 1907, aos 41 anos. Escreveu sobre animais que " +
      "falam, soldados e impérios, e deixou algumas das histórias de " +
      "infância mais queridas do mundo.",
      "A linha ligava Ueno a Asakusa, com pouco mais de dois " +
      "quilómetros, e foi apresentada como o primeiro caminho-de-ferro " +
      "subterrâneo do Oriente. Na abertura, o sucesso foi tal que muitos " +
      "passageiros esperaram horas por um lugar. A Linha Ginza continua " +
      "em serviço quase um século depois.",
      "Em Jerusalém, os dois Estados assinaram o acordo que abriu " +
      "caminho a relações diplomáticas plenas, estabelecidas no ano " +
      "seguinte. Foi um passo de reconciliação após séculos de " +
      "desconfiança e um sinal de que o diálogo entre credos é possível."
    ],
    taleTitle: "Tinha 2 % de bateria e uma chamada que adiava há três anos.",
    taleText:
      "Nos últimos dias do ano, Nuno olhou para o telemóvel: 2 % de bateria e um nome que não tocava " +
      "há três anos, o do irmão, Martim. Tinham discutido por causa de uma herança que, no fim, valia " +
      "menos do que o jantar que a discussão estragou. Desde então, o silêncio pesava-lhe no peito " +
      "como uma pedra, e Nuno queria despedir-se do ano sem ela, antes de o novo começar.\n\n" +
      "Estava numa estação de comboios, sem carregador, com o comboio " +
      "atrasado vinte minutos e a coragem ainda mais. Escreveu «Feliz " +
      "ano» e apagou. Escreveu «Desculpa» e apagou. Escreveu «Estás " +
      "bem?» e deixou ficar, com o dedo a tremer sobre o botão.\n\n" +
      "Carregou em ligar.\n\n" +
      "— Estou? — disse a voz, surpreendida.\n\n" +
      "— Martim... sou eu.\n\n" +
      "— Eu sei. Ainda tenho o teu número gravado, parvo.\n\n" +
      "Nuno ia dizer qualquer coisa inteligente. Disse:\n\n" +
      "— Tenho 2 % de bateria.\n\n" +
      "— Então despacha-te.\n\n" +
      "— Desculpa — disse Nuno, depressa. — Fui um idiota.\n\n" +
      "— Fui eu — respondeu Martim. — Eu fui...\n\n" +
      "O ecrã ficou preto.\n\n" +
      "Nuno ficou a olhar para o telemóvel, com o coração a bater como " +
      "se tivesse corrido. Depois virou-se para uma senhora sentada no " +
      "banco ao lado.\n\n" +
      "— Desculpe, não terá um carregador?\n\n" +
      "— Tenho sempre — respondeu ela, a tirar um da mala. — Tenho " +
      "filhos adolescentes.\n\n" +
      "Meio minuto depois, o telemóvel vibrou: «Martim». Nuno atendeu.\n\n" +
      "— Cortaste-nos na melhor parte!\n\n" +
      "— Estou à espera do comboio — disse Martim — e de que me contes o " +
      "resto da frase."
  },
  { // QUINTA 31
    learnTitle:
      "Quando baralhas as cartas, crias provavelmente uma ordem que " +
      "nunca existiu.",
    learnTopic: "Matemática",
    learnDetail:
      "Um baralho de 52 cartas pode ficar ordenado de cerca de 8 seguido " +
      "de 67 zeros maneiras diferentes. É muito mais do que os átomos " +
      "que compõem a Terra, estimados em cerca de 1 seguido de 50 zeros. " +
      "Por isso, uma mão bem baralhada é quase de certeza inédita.",
    historyTitles: [
      "No dia 31 de dezembro de 1879 (Edison mostra a luz elétrica ao " +
      "público)",
      "No dia 31 de dezembro de 1923 (as badaladas do Big Ben ouvem-se " +
      "pela primeira vez na rádio)",
      "No dia 31 de dezembro de 1999 (o Canal do Panamá passa para " +
      "controlo do Panamá)"
    ],
    historyDetail: [
      "Na noite de passagem de ano, uma multidão foi a Menlo Park, em " +
      "Nova Jérsia, ver o laboratório de Thomas Edison e os arredores " +
      "iluminados por dezenas de lâmpadas incandescentes. Muitos " +
      "chegaram de comboio para ver aquele brilho sem chama. Pouco " +
      "depois, as cidades começaram a trocar o gás pela eletricidade.",
      "À meia-noite, a BBC transmitiu pela primeira vez as doze " +
      "badaladas do Big Ben, captadas por um microfone colocado num " +
      "telhado em frente ao Parlamento. Quem estava longe de Londres " +
      "pôde ouvir a passagem do ano como se estivesse lá. A tradição " +
      "mantém-se há mais de um século.",
      "Depois de décadas de gestão dos Estados Unidos, o canal que liga " +
      "o Atlântico ao Pacífico ficou inteiramente sob administração " +
      "panamiana, em cumprimento dos tratados de 1977. A transferência " +
      "fez-se de forma pacífica e o canal continuou a funcionar sem " +
      "interrupções."
    ],
    taleTitle:
      "No Hogmanay, o primeiro a cruzar a porta decide a sorte do ano.",
    taleText:
      "Numa aldeia das Terras Altas da Escócia, na noite de Hogmanay, a " +
      "velha Morag deixou a porta entreaberta e o fogo aceso. Todos " +
      "sabiam a regra: o primeiro a pisar a casa depois da meia-noite " +
      "traz a sorte do ano, e o ideal era um homem de cabelo escuro, " +
      "com um pedaço de carvão na mão, para que a casa nunca tivesse " +
      "frio.\n\n" +
      "Morag esperava Angus, o vizinho moreno, pontual como as marés. " +
      "Mas o relógio bateu as doze, passou um minuto, passaram cinco, e " +
      "nada de Angus. Morag ia a fechar a porta quando alguém bateu, a " +
      "rir e a tropeçar.\n\n" +
      "Era Callum, o filho do ferreiro, ruivo como uma fogueira, com uma " +
      "garrafa de uísque e meio bolo de frutas.\n\n" +
      "— Callum! — disse Morag, com horror. — Tu és ruivo!\n\n" +
      "— Feliz ano, Morag! Trago o que havia.\n\n" +
      "Antes que ela pudesse fechar a porta, apareceu Angus, atrás dele, " +
      "com o carvão na mão e ar de quem tinha caído numa vala.\n\n" +
      "— O caminho estava gelado — explicou, a sacudir a neve. — Perdi " +
      "uma bota, mas salvei o carvão.\n\n" +
      "Morag olhou para os dois, o ruivo e o moreno, e riu-se pela " +
      "primeira vez no ano.\n\n" +
      "— Entrem os dois. Se a sorte vem aos pares, não sou eu que vou " +
      "discutir com ela.\n\n" +
      "Naquele ano, a casa de Morag nunca teve frio, nem silêncio."
  },
  { // SEXTA 1
    learnTitle: "A Grande Muralha da China não se vê do espaço a olho nu.",
    learnTopic: "História",
    learnDetail:
      "Ao contrário do que muitos pensam, a muralha é demasiado estreita " +
      "para ser distinguida a olho nu a partir da órbita da Terra, " +
      "segundo a NASA e vários astronautas. É um mito simpático, mas a " +
      "obra impressiona mais de perto, ao longo de milhares de " +
      "quilómetros.",
    historyTitles: [
      "No dia 1 de janeiro de 1801 (Giuseppe Piazzi descobre Ceres)",
      "No dia 1 de janeiro de 1925 (revelado que Andrómeda é uma galáxia " +
      "fora da nossa)",
      "No dia 1 de janeiro de 1986 (Portugal e Espanha aderem às " +
      "Comunidades Europeias)"
    ],
    historyDetail: [
      "Em Palermo, o astrónomo italiano Giuseppe Piazzi viu um pequeno " +
      "ponto de luz que se deslocava entre as estrelas. Era Ceres, hoje " +
      "classificado como planeta anão e o maior objeto da cintura de " +
      "asteroides. O ano nascia com uma descoberta.",
      "Num encontro da Sociedade Astronómica Americana, em Washington, " +
      "foi lido, em nome de Edwin Hubble, o trabalho que mostrava que a " +
      "«nebulosa» de Andrómeda estava muito para lá da Via Láctea. " +
      "Percebeu-se que o universo era imensamente maior e cheio de " +
      "galáxias. Um ponto de luz passou a ser um mundo inteiro.",
      "Depois de anos de negociações, Portugal e Espanha tornaram-se " +
      "membros de pleno direito da Comunidade Económica Europeia, que " +
      "passou a ter doze Estados. Para Portugal, foi o início de uma " +
      "nova etapa de abertura ao exterior e de desenvolvimento."
    ],
    taleTitle: "O estanho derreteu, caiu na água e desenhou o ano inteiro.",
    taleText:
      "Na Finlândia, numa noite de passagem de ano nos anos sessenta, a " +
      "família Virtanen reuniu-se na cozinha com um balde de água fria, " +
      "uma colher de metal e uns pedaços de estanho. Era a tradição: " +
      "derretia-se o estanho sobre o fogão, deitava-se na água, e a " +
      "forma que tomava ao arrefecer dizia o que o novo ano traria.\n\n" +
      "O avô foi o primeiro. O estanho caiu, chiou e transformou-se numa " +
      "coisa comprida, com patas.\n\n" +
      "— Um cavalo! — decidiu. — Ano de viagens!\n\n" +
      "A avó ficou com um círculo.\n\n" +
      "— Uma moeda. Prosperidade.\n\n" +
      "A pequena Aino, de seis anos, agarrou na colher com as duas mãos, " +
      "o estanho espirrou para fora, e saiu da água uma massa torta, " +
      "cheia de bicos.\n\n" +
      "— O que é isto? — perguntou o pai, a inclinar a cabeça.\n\n" +
      "— Um ouriço — disse a avó, muito séria.\n\n" +
      "— Uma estrela — corrigiu o avô.\n\n" +
      "— É um coelho de chapéu — afirmou Aino.\n\n" +
      "Discutiram, riram, voltaram a olhar. Ninguém concordou, mas " +
      "todos concordaram que aquela era a melhor figura da noite.\n\n" +
      "— Então o que quer dizer? — perguntou Aino.\n\n" +
      "O avô pôs a figura contra a luz da vela, e a sombra dançou na " +
      "parede.\n\n" +
      "— Quer dizer que, este ano, vamos passar muito tempo a discutir o " +
      "que as coisas significam. À mesa, em família.\n\n" +
      "— Isso é bom?\n\n" +
      "— É o melhor presságio que conheço."
  },
  { // SÁBADO 2
    learnTitle:
      "O menor osso do corpo humano mede uns três milímetros e vive no " +
      "ouvido.",
    learnTopic: "Corpo humano",
    learnDetail:
      "O estribo é um dos três ossículos do ouvido médio e é o mais " +
      "pequeno osso do corpo. Transmite as vibrações do tímpano ao " +
      "ouvido interno, e é graças a ele que ouvimos desde um sussurro " +
      "até uma sinfonia.",
    historyTitles: [
      "No dia 2 de janeiro de 1870 (começa a construção da Ponte de " +
      "Brooklyn)",
      "No dia 2 de janeiro de 1959 (a sonda soviética Luna 1 parte rumo " +
      "à Lua)",
      "No dia 2 de janeiro de 2004 (a sonda Stardust atravessa a nuvem " +
      "do cometa Wild 2)"
    ],
    historyDetail: [
      "Em Nova Iorque, começaram os trabalhos de uma ponte que seria, " +
      "na inauguração, a maior ponte suspensa do mundo. O engenheiro " +
      "John Roebling morreu antes de a obra arrancar, e o filho, " +
      "Washington, e a mulher deste, Emily, levaram o projeto até ao " +
      "fim. A ponte foi inaugurada em 1883.",
      "O lançamento da Luna 1, a partir de Baikonur, levou o primeiro " +
      "engenho feito pelo ser humano a atingir a velocidade de escape " +
      "da Terra. Falhou o alvo e passou a cerca de seis mil quilómetros " +
      "da Lua, mas tornou-se o primeiro objeto a orbitar o Sol. Às " +
      "vezes, falhar o alvo também abre caminhos.",
      "A sonda da NASA atravessou a nuvem de gás e poeira que rodeia o " +
      "cometa Wild 2 e recolheu partículas em gel especial. As amostras " +
      "regressaram à Terra em 2006 e ajudaram a compreender de que é " +
      "feito o material que deu origem ao sistema solar."
    ],
    taleTitle: "O guia recusou-se a partir antes do terceiro copo de chá.",
    taleText:
      "No deserto do Saara, o guia tuaregue Moussa preparava o chá junto " +
      "às tendas quando o viajante estrangeiro, de relógio no pulso e " +
      "mapa na mão, apareceu a bufar.\n\n" +
      "— Temos de partir já! São dez horas, e o oásis fica a dois " +
      "dias!\n\n" +
      "— Primeiro o chá — disse Moussa, sem levantar a cabeça.\n\n" +
      "— O chá? Estamos atrasados!\n\n" +
      "— Três copos — respondeu o guia, a verter o chá de uma altura que " +
      "fazia espuma. — Um forte, um doce, um suave. Quem parte antes do " +
      "terceiro parte incompleto.\n\n" +
      "O viajante sentou-se, a resmungar. Bebeu o primeiro copo, depois " +
      "o segundo, a olhar para o relógio como quem olha para um " +
      "inimigo. Ao terceiro, o céu a sul começou a escurecer e o vento " +
      "levantou uma cortina de areia que cobriu o horizonte em " +
      "minutos.\n\n" +
      "— Tempestade! — gritou o viajante. — Se tivéssemos partido...\n\n" +
      "— Estaríamos agora a meio das dunas — completou Moussa, " +
      "tranquilo, a puxar a lona sobre a tenda.\n\n" +
      "— Tu sabias!\n\n" +
      "— Sou guia, não adivinho. Mas o nariz nunca me mentiu.\n\n" +
      "Passaram três horas a ouvir o vento. Quando acalmou, o viajante " +
      "pousou o relógio no chão e estendeu o copo, que ninguém lhe " +
      "oferecera.\n\n" +
      "— Esse não conta — avisou Moussa, a servi-lo. — É de " +
      "agradecimento."
  }
];
