/* Semana começa sempre num domingo. Altera esta data e os sete conteúdos abaixo. */
const UPORTAL_WEEK_START = "2026-12-20";
/* Domingo = 0, segunda = 1, ..., sábado = 6.
   learnTitle = título da curiosidade; learnTopic = tema (aparece por baixo);
   learnDetail = explicação (cerca de 15 segundos).
   historyTitles = 3 efemérides por ordem cronológica; historyDetail = 3
   explicações, pela mesma ordem (o título é repetido a negrito no início).
   taleTitle = frase de impacto; taleText = conto (até cerca de 90 segundos).
   Para manter o editor legível, cada linha de código tem menos de 80
   caracteres. Em cada linha, o espaço antes das aspas finais é necessário. */
const UPORTAL_DAYS = [
  { // DOMINGO 20
    learnTitle: "Há animais que dormem de mãos dadas para não se perderem.",
    learnTopic: "Natureza",
    learnDetail:
      "As lontras-marinhas descansam por vezes em grupo, de patas dadas, " +
      "para não se afastarem umas das outras enquanto dormem. Também se " +
      "enrolam em algas para não serem levadas pela corrente.",
    historyTitles: [
      "No dia 20 de dezembro de 1946 (estreia, em Nova Iorque, o filme " +
      "«It’s a Wonderful Life»)",
      "No dia 20 de dezembro de 1951 (um reator nuclear gera eletricidade " +
      "utilizável pela primeira vez)",
      "No dia 20 de dezembro de 1999 (Macau regressa à soberania da China)"
    ],
    historyDetail: [
      "O filme de Frank Capra, com James Stewart no papel de George Bailey, " +
      "mostra como a vida de uma só pessoa toca a de uma cidade inteira. " +
      "Teve uma receção modesta na altura, mas com o tempo tornou-se um " +
      "clássico de Natal, amado em todo o mundo.",
      "No Idaho, nos Estados Unidos, o reator experimental EBR-I produziu " +
      "eletricidade suficiente para acender quatro lâmpadas. Foi a primeira " +
      "vez que a energia nuclear gerou eletricidade utilizável, e quatro " +
      "pequenas luzes abriram caminho a uma nova fonte de energia.",
      "Após mais de quatro séculos de presença portuguesa, Macau passou " +
      "para a soberania da República Popular da China numa cerimónia " +
      "pacífica, com um regime especial próprio. O português continua a " +
      "ser uma das línguas oficiais do território."
    ],
    taleTitle: "A minha balança está avariada, e nunca a mandei arranjar.",
    taleText:
      "No souk de Marraquexe, o velho Hassan vendia açafrão, canela e " +
      "cominhos, e toda a gente jurava que a sua balança era a mais justa " +
      "da cidade.\n\n" +
      "Certa manhã, uma menina estendeu-lhe uma moeda e pediu açafrão. A " +
      "moeda pagava metade. Hassan encheu o saquinho até cima e despediu-se " +
      "dela com um sorriso.\n\n" +
      "— Hassan, perdeste dinheiro! — troçou o vizinho dos tapetes. — A " +
      "tua balança está avariada!\n\n" +
      "— Está — confirmou o velho. — Caiu-me há muitos anos e pesa sempre " +
      "um pouco a favor de quem compra. Nunca a mandei arranjar.\n\n" +
      "— E isso não te empobrece?\n\n" +
      "— Empobrece-me de manhã e enriquece-me à tarde.\n\n" +
      "Ao fim do dia, a menina voltou com a mãe, a avó e três tias, e " +
      "compraram tudo o que era preciso para um casamento. O vizinho dos " +
      "tapetes foi ver a sua própria balança, que estava perfeitíssima, e " +
      "achou que isso não era motivo de orgulho nenhum.\n\n" +
      "Hassan ainda hoje jura que a balança caiu por acidente. A mulher " +
      "jura que foi de propósito."
  },
  { // SEGUNDA 21
    learnTitle: "Em Marte, o pôr do sol é azul.",
    learnTopic: "Ciência",
    learnDetail:
      "As imagens captadas por sondas da NASA mostram que, ao entardecer, " +
      "o céu marciano em redor do Sol ganha um tom azulado, ao contrário " +
      "do que acontece na Terra. A culpa é da poeira fina da atmosfera, " +
      "que dispersa a luz azul de forma diferente.",
    historyTitles: [
      "No dia 21 de dezembro de 1891 (James Naismith apresenta o primeiro " +
      "jogo de basquetebol)",
      "No dia 21 de dezembro de 1913 (publicado o primeiro puzzle de " +
      "palavras cruzadas)",
      "No dia 21 de dezembro de 1937 (estreia «Branca de Neve e os Sete " +
      "Anões»)"
    ],
    historyDetail: [
      "Em Springfield, no Massachusetts, o professor James Naismith " +
      "pendurou dois cestos de pêssegos no ginásio e deu aos alunos treze " +
      "regras. Precisava de uma atividade para o inverno e acabou por " +
      "inventar um desporto que hoje se joga em todo o mundo.",
      "O jornal New York World publicou, no suplemento de domingo, um " +
      "quadro de palavras para preencher, criado por Arthur Wynne. " +
      "Chamava-se «word-cross» e só depois ficou conhecido por palavras " +
      "cruzadas, o passatempo silencioso de milhões de pessoas.",
      "No Carthay Circle Theatre, em Los Angeles, estreou-se o filme " +
      "considerado o primeiro longa-metragem de animação tradicional, " +
      "com cor e som. Muitos duvidavam de que o público aguentasse hora e " +
      "meia de desenhos. Enganaram-se, e o cinema nunca mais foi o mesmo."
    ],
    taleTitle: "Quem conta os peixes antes de os pescar, ceia só de conversa.",
    taleText:
      "Numa aldeia de pescadores do Japão antigo, o jovem Takeshi " +
      "perguntou ao mais velho dos pescadores, o velho Genzo, qual era o " +
      "segredo para trazer a rede cheia.\n\n" +
      "— Levantar cedo, remar com calma e nunca contar os peixes antes de " +
      "os ter em terra.\n\n" +
      "Takeshi achou aquilo pouco misterioso. Na manhã seguinte, quando a " +
      "primeira rede subiu pesada, não resistiu.\n\n" +
      "— Dez! Aposto que são dez! Se forem doze, vendo metade, compro uma " +
      "rede nova e depois...\n\n" +
      "A rede estremeceu e ficou vazia. Genzo, que remava de costas, nem " +
      "se virou.\n\n" +
      "— Eram onze — disse. — Agora são zero.\n\n" +
      "Takeshi ficou tão vermelho que a madrugada pareceu mais clara. " +
      "Genzo, sem perder o ritmo, acrescentou:\n\n" +
      "— Não te zangues. Eu também já contei. Foi assim que aprendi a " +
      "regra.\n\n" +
      "À tarde, com a segunda rede, Takeshi remou em silêncio absoluto. " +
      "Quando chegaram a terra, Genzo espreitou o fundo do barco e " +
      "murmurou apenas:\n\n" +
      "— Hoje, vais jantar."
  },
  { // TERÇA 22
    learnTitle: "Quando gritamos «xeque!», estamos a falar persa.",
    learnTopic: "Língua portuguesa",
    learnDetail:
      "«Xeque», do xadrez, vem do persa shah, que significa «rei». Já " +
      "«xadrez» vem do persa antigo chatrang, ligado ao sânscrito " +
      "chaturanga. As duas palavras chegaram ao português pela via do " +
      "árabe.",
    historyTitles: [
      "No dia 22 de dezembro de 1882 (acende-se a primeira árvore de " +
      "Natal com luz elétrica)",
      "No dia 22 de dezembro de 1938 (um peixe dado como extinto " +
      "reaparece vivo)",
      "No dia 22 de dezembro de 1964 (o SR-71 «Blackbird» faz o primeiro " +
      "voo)"
    ],
    historyDetail: [
      "Em Nova Iorque, Edward Johnson, colaborador de Thomas Edison, " +
      "enfeitou a árvore da sua sala com dezenas de pequenas lâmpadas " +
      "coloridas, ligadas à mão. Até então, as árvores iluminavam-se com " +
      "velas, e os incêndios não eram raros. A ideia pegou, e o brilho " +
      "que hoje enfeita as ruas começou naquela sala.",
      "Na África do Sul, a curadora Marjorie Courtenay-Latimer reparou " +
      "num peixe azulado, de barbatanas invulgares, entre a captura de " +
      "uns pescadores. Era um celacanto, que se julgava extinto há cerca " +
      "de 66 milhões de anos. Foi um dos regressos mais bonitos da " +
      "ciência.",
      "O piloto de testes Bob Gilliland levantou voo em Palmdale, na " +
      "Califórnia, no primeiro SR-71, um avião de reconhecimento " +
      "concebido para voar a mais de três vezes a velocidade do som. " +
      "Durante décadas, foi a aeronave a jato mais veloz e a voar mais " +
      "alto em serviço, um feito de engenharia que ainda impressiona."
    ],
    taleTitle: "O melhor forno da rua era o do concorrente.",
    taleText:
      "Faltavam três dias para o Natal e, às quatro da manhã, o forno do " +
      "Jaime decidiu que já tinha trabalhado o suficiente. Parou. Nem um " +
      "estalido. Jaime, padeiro há trinta anos, ficou a olhar para a " +
      "massa levedada, onde cabia o pão de mais de cem famílias.\n\n" +
      "Do outro lado da rua, a luz da padaria do Rui já estava acesa. " +
      "Jaime não lhe falava desde uma discussão sobre a quantidade certa " +
      "de sal. Respirou fundo, atravessou a rua e bateu à porta, a " +
      "tentar parecer digno.\n\n" +
      "— O meu forno avariou — disse. — Não é um pedido. É uma " +
      "informação.\n\n" +
      "— Entra — respondeu Rui. — Traz a massa. Já esvaziei o forno " +
      "grande.\n\n" +
      "Trabalharam lado a lado, ao ritmo das pás. Jaime provou o pão do " +
      "Rui e achou-o ligeiramente salgado. Rui provou o do Jaime e " +
      "achou-o ligeiramente sem sal. Ambos tiveram a elegância de não " +
      "dizer nada.\n\n" +
      "Ao amanhecer, havia fila nas duas padarias. E, desde esse dia, " +
      "nas vésperas de Natal fazem juntos um pão torto, a quatro mãos, " +
      "a que os clientes chamam, sem saber bem porquê, o «pão da paz»."
  },
  { // QUARTA 23
    learnTitle: "A Roma antiga deixou-nos uma cúpula que ninguém superou em betão.",
    learnTopic: "História e arquitetura",
    learnDetail:
      "Erguido no tempo do imperador Adriano, o Panteão de Roma mantém " +
      "a maior cúpula do mundo em betão não armado, com mais de 43 " +
      "metros de diâmetro. Está de pé há cerca de 1900 anos e ainda " +
      "recebe a luz do dia por um círculo aberto no topo.",
    historyTitles: [
      "No dia 23 de dezembro de 1823 (publicado o poema «A Visit from " +
      "St. Nicholas»)",
      "No dia 23 de dezembro de 1947 (apresentado o primeiro transístor)",
      "No dia 23 de dezembro de 1954 (primeiro transplante de rim " +
      "bem-sucedido)"
    ],
    historyDetail: [
      "O poema, conhecido pelos primeiros versos «’Twas the night before " +
      "Christmas», apareceu sem assinatura num jornal de Troy, no estado " +
      "de Nova Iorque. Ajudou a moldar a imagem moderna do Pai Natal, " +
      "com o trenó e as renas. Há mais de dois séculos que as crianças " +
      "o ouvem na véspera de Natal.",
      "Nos Laboratórios Bell, em Nova Jérsia, John Bardeen e Walter " +
      "Brattain mostraram a responsáveis da empresa um pequeno " +
      "dispositivo de germânio capaz de amplificar sinais elétricos. " +
      "Era o transístor, que substituiria as grandes válvulas. Sem ele, " +
      "não haveria computadores, telemóveis nem a eletrónica de hoje.",
      "Em Boston, uma equipa liderada por Joseph Murray transplantou um " +
      "rim de Ronald Herrick para o irmão gémeo, Richard, que sofria de " +
      "doença renal grave. Sendo gémeos idênticos, o organismo aceitou o " +
      "órgão. Richard viveu mais oito anos, e a cirurgia abriu o " +
      "caminho que salvaria inúmeras vidas."
    ],
    taleTitle: "O melhor golpe do mestre foi o que nunca chegou a dar.",
    taleText:
      "Numa aldeia de montanha, na China antiga, o mestre Lin ensinava " +
      "kung fu a doze alunos e a uma cabra, que ninguém sabia ao certo " +
      "a quem pertencia.\n\n" +
      "Um dia chegou à aldeia um lutador famoso, de ombros largos e voz " +
      "ainda mais larga, a exigir um combate com o melhor mestre da " +
      "região. O jovem Wei, o aluno mais orgulhoso, preparou-se logo " +
      "para defender a honra da escola. O mestre Lin segurou-o pela " +
      "manga.\n\n" +
      "— Não ganhas nada em lhe ganhar.\n\n" +
      "Depois foi ter com o forasteiro, serviu-lhe uma tigela de chá e " +
      "disse:\n\n" +
      "— Vieste de longe. Se me venceres, ficas com a fama. Se eu te " +
      "vencer, ficas com a vergonha. Se beberes o chá, ficas com o chá. " +
      "É a única das três opções que não custa nada.\n\n" +
      "O lutador, que não estava preparado para tanta lógica, hesitou e " +
      "bebeu. Estava delicioso. Bebeu outra. À saída, o mestre tropeçou " +
      "na própria túnica e quase caiu, e foi o lutador, a rir, quem o " +
      "agarrou pelo braço. Foi o único contacto físico entre os dois.\n\n" +
      "À noite, Wei perguntou por que não tinha lutado.\n\n" +
      "— Lutei — respondeu Lin. — E ganhei sem despentear ninguém.\n\n" +
      "A cabra, entretanto, tinha comido o chapéu do forasteiro. Foi o " +
      "único golpe daquele dia."
  },
  { // QUINTA 24
    learnTitle: "Existe um animal que faz cocó em forma de cubo.",
    learnTopic: "Natureza",
    learnDetail:
      "Os vombates, marsupiais da Austrália, são os únicos animais " +
      "conhecidos a produzir excrementos cúbicos. Os cientistas " +
      "relacionam o fenómeno com a elasticidade irregular dos seus " +
      "intestinos. Os cubos não rolam, e isso ajuda-os a marcar " +
      "território.",
    historyTitles: [
      "No dia 24 de dezembro de 1814 (assinado o Tratado de Gante)",
      "No dia 24 de dezembro de 1818 (canta-se pela primeira vez «Noite " +
      "Feliz»)",
      "No dia 24 de dezembro de 1968 (a Terra nasce sobre o horizonte " +
      "da Lua)"
    ],
    historyDetail: [
      "Na cidade belga de Gante, enviados dos Estados Unidos e do Reino " +
      "Unido assinaram o tratado que pôs fim à guerra de 1812. Foi uma " +
      "paz de véspera de Natal, selada a tinta e papel, mas a notícia " +
      "demorou semanas a atravessar o Atlântico.",
      "Na aldeia austríaca de Oberndorf, o padre Joseph Mohr e o músico " +
      "Franz Xaver Gruber apresentaram, na igreja de São Nicolau, a " +
      "canção que hoje conhecemos como «Noite Feliz». Foi cantada com " +
      "acompanhamento de guitarra e acabou por ser traduzida para " +
      "muitas línguas.",
      "Em órbita da Lua, o astronauta Bill Anders fotografou a Terra a " +
      "surgir por cima do horizonte lunar, numa imagem que ficou " +
      "conhecida como «Earthrise». A tripulação da Apollo 8 foi a " +
      "primeira a ver o nosso planeta assim. Muitos dizem que ali " +
      "aprendemos a vê-lo como uma casa frágil e partilhada."
    ],
    taleTitle: "Na mesa da consoada havia sempre um lugar a mais, e naquela noite serviu.",
    taleText:
      "Numa aldeia de Trás-os-Montes, nos anos cinquenta, a avó " +
      "Ermelinda punha sempre um lugar a mais na mesa da consoada. " +
      "Ninguém sabia bem para quem. «Por via das dúvidas», dizia ela, " +
      "e ninguém se atrevia a discutir com a avó.\n\n" +
      "Naquele ano nevou desde a manhã. O bacalhau cozia na panela, a " +
      "couve estava no ponto e a avó, distraída a contar os netos, " +
      "deixou o azeite aquecer demais. Cheirou a queimado em toda a " +
      "casa.\n\n" +
      "Foi então que bateram à porta. Era um amolador, de roda às " +
      "costas e barba coberta de neve, perdido entre duas aldeias.\n\n" +
      "— Não quero incomodar — disse ele.\n\n" +
      "— Não incomoda nada — respondeu a avó. — Tem aqui um lugar à " +
      "sua espera desde o ano passado.\n\n" +
      "O amolador sentou-se, provou o bacalhau e disse que nunca comera " +
      "nada assim. Como era boa pessoa, o azeite chamuscado passou a " +
      "parecer um toque de mestre. Depois afiou todas as facas da casa, " +
      "que nunca tinham cortado tão bem.\n\n" +
      "Já tarde, a avó sussurrou ao neto mais novo:\n\n" +
      "— Vês? Por via das dúvidas."
  },
  { // SEXTA 25
    learnTitle: "Beethoven compôs a «Ode à Alegria» quase sem a ouvir.",
    learnTopic: "Música",
    learnDetail:
      "Quando a Nona Sinfonia se estreou em Viena, em 1824, Beethoven " +
      "estava quase completamente surdo. O tema da «Ode à Alegria», no " +
      "final da obra, tornou-se mais tarde o hino da Europa.",
    historyTitles: [
      "No dia 25 de dezembro de 800 (Carlos Magno é coroado imperador)",
      "No dia 25 de dezembro de 1914 (soldados inimigos fazem uma " +
      "trégua de Natal)",
      "No dia 25 de dezembro de 2021 (lançado o Telescópio Espacial " +
      "James Webb)"
    ],
    historyDetail: [
      "Na basílica de São Pedro, em Roma, o papa Leão III coroou Carlos " +
      "Magno como imperador. O rei dos francos reunira grande parte da " +
      "Europa Ocidental e promoveu a escrita, as escolas e o estudo. A " +
      "cerimónia marcou o início de uma nova ideia de Europa.",
      "Em vários pontos da Frente Ocidental, soldados britânicos e " +
      "alemães deixaram de combater no Natal. Segundo vários relatos, " +
      "cantaram canções, trocaram pequenas ofertas e até jogaram à bola " +
      "na terra de ninguém. A trégua, informal e passageira, mostrou " +
      "que a humanidade resiste mesmo à guerra.",
      "Um foguetão Ariane 5, a partir da Guiana Francesa, levou ao " +
      "espaço o maior e mais poderoso telescópio espacial já construído, " +
      "fruto da cooperação entre a NASA, a Agência Espacial Europeia e " +
      "a Agência Espacial Canadiana. As suas imagens mostram galáxias " +
      "formadas há mais de treze mil milhões de anos."
    ],
    taleTitle: "O contador esqueceu-se do fim da história, e foi aí que ela ficou melhor.",
    taleText:
      "Numa aldeia da África Ocidental, ao cair da noite, as crianças " +
      "sentaram-se em roda da fogueira e o velho Seydou, contador de " +
      "histórias, começou a falar do leão que queria ser rei da " +
      "savana.\n\n" +
      "Contou o rugido, contou a corrida, contou o rio. E, quando " +
      "chegou ao momento mais importante, parou. Coçou a cabeça. Bateu " +
      "no joelho.\n\n" +
      "— Ora bem — disse. — Isto aconteceu há tanto tempo que me " +
      "esqueci do fim.\n\n" +
      "As crianças ficaram caladas, até que a pequena Awa levantou a " +
      "mão.\n\n" +
      "— Eu acho que o leão tinha medo do rio.\n\n" +
      "— E eu acho que o rio tinha medo do leão — disse o irmão, muito " +
      "sério.\n\n" +
      "Em poucos minutos, a roda estava cheia de finais, uns com " +
      "formigas gigantes, outros com um leão que acabava a vender " +
      "mangas. Seydou ouvia e acenava, ora com ar solene, ora a " +
      "esconder o riso.\n\n" +
      "Quando o fogo já era brasa, fez sinal de silêncio.\n\n" +
      "— A história que é só de um morre com ele. A que é de todos " +
      "acorda com o sol.\n\n" +
      "E, mais baixo, para as brasas:\n\n" +
      "— Esqueci-me de propósito. Mas isso fica entre nós."
  },
  { // SÁBADO 26
    learnTitle: "Alguém teve de escrever as regras para o nada.",
    learnTopic: "Matemática",
    learnDetail:
      "No ano 628, o matemático indiano Brahmagupta descreveu, na obra " +
      "Brahmasphutasiddhanta, regras para somar, subtrair e multiplicar " +
      "com o zero, tratando-o como um número. A divisão por zero, essa, " +
      "continuou a dar dores de cabeça durante séculos.",
    historyTitles: [
      "No dia 26 de dezembro de 1898 (Marie e Pierre Curie anunciam a " +
      "descoberta do rádio)",
      "No dia 26 de dezembro de 1963 (lançado nos Estados Unidos «I Want " +
      "to Hold Your Hand»)",
      "No dia 26 de dezembro de 1966 (celebra-se o primeiro Kwanzaa)"
    ],
    historyDetail: [
      "Perante a Academia das Ciências de Paris, Marie e Pierre Curie, " +
      "com a colaboração de Gustave Bémont, anunciaram um novo elemento " +
      "fortemente radioativo, o rádio. Marie, nascida em Varsóvia, viria " +
      "a ser a primeira pessoa a ganhar dois prémios Nobel. Trabalhava " +
      "com tenacidade, num barracão que servia de laboratório.",
      "A editora Capitol antecipou o lançamento do single dos Beatles, " +
      "perante o entusiasmo que a canção já despertava nas rádios. Em " +
      "poucas semanas chegou ao primeiro lugar das tabelas americanas e " +
      "abriu a porta à chamada «invasão britânica» da música popular.",
      "O professor Maulana Karenga criou o Kwanzaa, uma celebração de " +
      "sete dias da herança africana, assente em sete princípios como a " +
      "unidade, a criatividade e a fé. Nasceu nos Estados Unidos e é " +
      "hoje celebrada por comunidades de várias partes do mundo."
    ],
    taleTitle: "Em dez anos, ou morre o sultão, ou morro eu, ou fala o burro.",
    taleText:
      "No tempo dos sultões, na Anatólia, o sultão ouviu dizer que o " +
      "Hodja Nasreddin era o homem mais esperto do reino e mandou " +
      "chamá-lo.\n\n" +
      "— Ensina o meu burro a falar e dou-te cem moedas de ouro — " +
      "disse. — Se falhares, perdes a cabeça.\n\n" +
      "O Hodja coçou a barba.\n\n" +
      "— Dez anos. É o tempo de que preciso.\n\n" +
      "O sultão aceitou. Em casa, a mulher do Hodja juntou as mãos, " +
      "aflita.\n\n" +
      "— Perdeste o juízo! O burro não fala!\n\n" +
      "— Não fala — admitiu Nasreddin, a servir a sopa. — Mas em dez " +
      "anos muita coisa acontece. Ou morre o sultão, ou morro eu, ou o " +
      "burro aprende a falar. Qualquer destas hipóteses me serve.\n\n" +
      "— A segunda não te serve!\n\n" +
      "— Serve-me menos — concedeu ele, depois de pensar bem. — Mas as " +
      "outras duas compensam.\n\n" +
      "Durante anos, o Hodja foi ao palácio conversar com o burro, que " +
      "ouvia com grande seriedade. No décimo ano, o sultão mandou " +
      "chamá-lo e perguntou pelos progressos.\n\n" +
      "— O burro já sabe falar — garantiu Nasreddin. — Mas só quando " +
      "ninguém o ouve.\n\n" +
      "O sultão riu até chorar e perdoou-lhe a dívida. O burro manteve " +
      "o silêncio de quem ouviu tudo e preferiu não opinar."
  }
];
