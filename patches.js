// Patch notes do pokeAFK, do mais novo ao mais antigo. Histórico de 06/11 em diante montado por ferramentas/montar-historico.js a partir de historico/ (no futuro, os novos chegam pelo n8n).
// 'dados' muda o cálculo (ver aplicar-patches.js); 'itens' alimenta a tela patches.html; 'impacto' é calculado por ferramentas/impacto.js.
self.PATCHES = [
 {
  "id": "2027-01-01-2",
  "data": "2027-01-01",
  "titulo": "Prêmios da Ranqueada, ELO zerado e ovos do álbum de Kanto",
  "fonte": "Discord oficial do pokeAFK, anúncios de 01/01",
  "resumo": "Saíram os prêmios de cada liga da 1ª temporada. Na próxima, todos começam com 1.000 de ELO e só os 200 primeiros ganham. O álbum de Kanto pede 146 espécies e dá ovo shiny Tier 1 garantido.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Prêmios da 1ª temporada da Ranqueada",
    "texto": "Pegue em PVP, Ranqueada, Pegar recompensa. Precisa de 10 lutas ou mais buscadas em dezembro. Entre contas vinculadas, só a mais alta recebe.",
    "mudancas": [
     {
      "o": "Mestre",
      "depois": "100 diamantes, Diamond Box e 100 AFK Balls"
     },
     {
      "o": "Diamante",
      "depois": "50 diamantes, Platinum Box e 50 AFK Balls"
     },
     {
      "o": "Ouro",
      "depois": "20 diamantes e Gold Box"
     },
     {
      "o": "Prata",
      "depois": "10 diamantes, ₽1.000.000 e Silver Box"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Nova temporada: ELO zerado",
    "texto": "Abre em 2 de janeiro, às 21h. Todas as contas começam com 1.000 de ELO, e as lutas da pré-temporada não contam.",
    "mudancas": [
     {
      "o": "Quem ganha prêmio",
      "antes": "todos de Prata para cima",
      "depois": "os 200 primeiros"
     },
     {
      "o": "Prêmio mensal",
      "depois": "em gemas"
     },
     {
      "o": "Prêmio semanal",
      "depois": "em diamantes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Álbum de Kanto: 146 espécies e o que nasce dos ovos",
    "texto": "Entregue um Pokémon de cada espécie. Shiny e lendário não entram, e os prêmios são vinculados.",
    "mudancas": [
     {
      "o": "Special Shiny Egg Kanto",
      "depois": "Pokémon de Kanto shiny, Tier 1 ou melhor"
     },
     {
      "o": "Special Rare Egg Kanto",
      "depois": "Pokémon de Kanto Tier 1 ou melhor, sem ser shiny"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Negociações por Pix entre jogadores",
    "texto": "Hoje não são proibidas, mas a equipe não cobre golpe nem prejuízo. Quando o Pix entrar no RMT do jogo, negociar por Pix fora dele passa a ser proibido."
   }
  ],
  "original": "Fim da 1ª temporada da Ranqueada: mais de R$ 41 mil em diamantes!\n\nA 1ª temporada acabou e a recompensa já está liberada. São 68.590 diamantes para 4.280 jogadores únicos, além de caixas, AFK Balls e dinheiro do jogo:\n- Mestre (30 jogadores únicos): 100 diamantes + Diamond Box + 100 AFK Balls\n- Diamante (263 jogadores únicos): 50 diamantes + Platinum Box + 50 AFK Balls\n- Ouro (1.257 jogadores únicos): 20 diamantes + Gold Box\n- Prata (2.730 jogadores únicos): 10 diamantes + ₽1.000.000 + Silver Box\nPara pegar, abra PVP › Ranqueada e clique em Pegar recompensa. Foi preciso buscar 10 lutas ou mais em dezembro. Contas vinculadas contam como uma pessoa: o prêmio fica na que terminou mais alto.\n\nA próxima temporada vai ser diferente\nEla abre em 2 de janeiro, às 21h (horário de Brasília), com muitas novidades além do que já anunciamos. O prêmio deixa de ser para todos de Prata para cima e passa a ser dos 200 primeiros:\n- Prêmio mensal em gemas\n- Prêmio semanal em diamantes\nA ideia é ser mais justo e dar chance também para quem está começando. Até lá, a Ranqueada fica parada.\nO ELO de todas as contas será resetado e todas começarão com 1.000 de ELO! As lutas que aconteceram na pré-season não contam para nada.\nEstamos fazendo mudanças e balanceamentos praticamente todo dia e precisamos desse tempo até o dia 2 de janeiro para lapidar algumas coisas antes de começarmos a nova season!\n\nÁlbum do Professor Oak: complete Kanto e ganhe shiny Tier 1 garantido\nEntregue um Pokémon de cada espécie de Kanto (146 no total) no laboratório de Pallet e complete três coleções.\nSpecial Shiny Egg Kanto: sempre nasce um Pokémon de Kanto shiny e Tier 1 ou melhor.\nSpecial Rare Egg Kanto: sempre nasce um Pokémon de Kanto Tier 1 ou melhor, sem ser shiny.\nShiny e lendário não entram, o Pokémon entregue não volta, e os prêmios são vinculados.\n\nSobre as negociações via Pix\nNo momento, as negociações via Pix não são proibidas. No entanto, são de inteira responsabilidade dos jogadores envolvidos. A administração não se responsabiliza por eventuais golpes ou prejuízos nessas negociações.\nVale lembrar que, assim que o Pix estiver disponível no RMT do jogo, as negociações externas via Pix passarão a ser proibidas.",
  "impacto": null
 },
 {
  "id": "2027-01-01-1",
  "data": "2027-01-01",
  "titulo": "Giro de IVs do shiny, álbum de Kanto e fim da 1ª temporada",
  "fonte": "Discord oficial do pokeAFK, notas da atualização de 01/01",
  "resumo": "Dá para subir os IVs de um shiny queimando outros, até virar Tier 1. O Professor Oak troca Pokémon de Kanto por XP de treinador e prêmios, e o novo PVP abre em 2 de janeiro, às 21h.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Altar Star Sign: giro de IVs e Despertar",
    "texto": "Queime shinies para ganhar energia e gire os IVs do seu shiny: o atributo escolhido sobe 1 e outro desce 1. No crítico, nada desce. Se falhar, o IV não cai e o próximo giro tem 10% a menos de chance de falhar. Quem desperta não acasala mais.",
    "mudancas": [
     {
      "o": "Despertar",
      "depois": "com IV 162, vira Tier 1 com IV 163"
     },
     {
      "o": "Chance do Despertar",
      "depois": "10%, mais 10% a cada falha"
     },
     {
      "o": "Energia, shiny da mesma linhagem",
      "depois": "8"
     },
     {
      "o": "Energia, shiny de outra linhagem",
      "depois": "4"
     },
     {
      "o": "Energia, 100% IV da mesma linhagem",
      "depois": "1"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Álbum de Kanto com o Professor Oak",
    "texto": "Entregue Pokémon de Kanto e complete três coleções. O Pokémon entregue sai da conta para sempre, e shiny não entra. Libera na missão O álbum de Kanto, em Pallet, no Nv. 50. Cada prêmio pede também um Pokémon de Kanto no Nv. 100 ou maior.",
    "mudancas": [
     {
      "o": "XP de treinador por entrega",
      "depois": "300 mil no Tier 2, 1,5 milhão no Tier 1 e 5 milhões no 100%"
     },
     {
      "o": "Prêmio do Tier 2",
      "depois": "1 Special Rare Egg Kanto, 1 TM Box, 2 Boss Token e 250 AFK Ball"
     },
     {
      "o": "Prêmio do Tier 1",
      "depois": "1 Special Shiny Egg Kanto, 2 TM Box, 5 Boss Token e 500 AFK Ball"
     },
     {
      "o": "Prêmio do 100%",
      "depois": "2 Special Shiny Egg Kanto, 3 TM Box, 10 Boss Token e 1.000 AFK Ball"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Star Sign 2 e 3 com shinies de qualquer espécie",
    "texto": "Um grupo de shinies sem Star Sign vale no lugar da cópia, em cada lado do altar. Cobra o ₽ e a Poeira Estelar que a cópia custaria. Dá para misturar cópia e grupo.",
    "mudancas": [
     {
      "o": "Tier 2 ou pior",
      "depois": "12 por lado no Star Sign 2 e 36 no 3"
     },
     {
      "o": "Tier 1",
      "depois": "15 por lado no Star Sign 2 e 45 no 3"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Colecionador Tadeu devolve a TM",
    "texto": "Ele tira o golpe ensinado por TM e devolve o disco. Em troca, fica com outro Pokémon: um shiny por qualquer disco, ou um 100% IV por Mini TM ou HM. Fica na Rota para Outland North, depois da missão O Colecionador, no Nv. 240."
   },
   {
    "cat": "ajuste",
    "titulo": "Ranqueada: fim da 1ª temporada",
    "texto": "Prêmio para quem ficou de Prata para cima com 10 lutas ou mais. Entre contas vinculadas, só a mais alta recebe. Da próxima em diante, só os 200 primeiros ganham. O novo PVP abre em 2 de janeiro, às 21h."
   },
   {
    "cat": "novo",
    "titulo": "Relatório da Guerra de Castelo",
    "texto": "Mostra abates, mortes, assistências e o dano de cada Pokémon. O líder vê o desempenho de cada membro. Fica por 7 dias na GUILDA, aba Castelo."
   }
  ],
  "original": "🛠️ Notas da atualização — 01/01/2027\n✨ Novidades\n• A temporada de dezembro acabou! Abra PVP › Ranqueada para ver a liga em que você terminou e pegar a sua recompensa: diamantes, caixas e mais, conforme a liga.\n• É um prêmio especial da 1ª temporada, para todo mundo de Prata para cima com 10 lutas ou mais buscadas no mês. A partir da próxima, só os 200 primeiros ganham.\n• Contas vinculadas contam como uma pessoa: só a que terminou mais alto recebe.\n• As bordas da 1ª temporada ficam para sempre em cada conta que as ganhou.\n• O novo PVP abre em 2 de janeiro, às 21h de Brasília. Até lá, a Ranqueada fica parada.\n• No Altar Star Sign, queime shinies para ganhar energia e gire os IVs do seu shiny. Quando ele chegar em IV 162, tente o Despertar: se der certo, ele vira Tier 1 com IV 163.\n• A cada giro, o atributo que você escolhe sobe 1 e outro desce 1. No crítico, nada desce.\n• Se o giro falhar, o IV não cai, e o próximo tem 10% a menos de chance de falhar.\n• O Despertar começa com 10% de chance e ganha mais 10% a cada falha.\n• Um shiny da mesma linhagem dá 8 de energia, e de outra dá 4. Um Pokémon 100% IV sem ser shiny dá 1, só da mesma linhagem.\n• Quem desperta não acasala mais, mas pode subir de Star Sign. O botão Como funciona, na aba, explica tudo.\n• Usou uma TM no Pokémon errado? O Colecionador Tadeu tira o golpe dele e devolve o disco inteiro, para você usar ou vender. Ele nunca falha.\n• Em troca, você entrega outro Pokémon, que não volta: um shiny por qualquer disco, ou um Pokémon 100% IV por um Mini TM ou HM.\n• Só volta o disco de golpe ensinado por TM. Golpe de nível, de ovo ou do Tutor não vira disco.\n• Ele mora ao lado do Chaveiro, na Rota para Outland North. Faça primeiro a missão O Colecionador, no Nv. 240.\n• Entregue Pokémon de Kanto ao Professor Oak e complete três coleções: Tier 2, Tier 1 e 100% de IV. Cada entrega dá XP de treinador, e cada coleção completa vale um prêmio e uma conquista.\n• Para liberar o álbum, faça a missão \"O álbum de Kanto\" com o Professor Oak, em Pallet, a partir do Nv. 50.\n• Atenção: o Pokémon entregue sai da sua conta para sempre. Shiny não entra no álbum.\n• Cada entrega dá 300 mil de XP de treinador no Tier 2, 1,5 milhão no Tier 1 e 5 milhões no 100%.\n• Prêmio do Tier 2: 1 Special Rare Egg Kanto, 1 TM Box, 2 Boss Token e 250 AFK Ball. Do Tier 1: 1 Special Shiny Egg Kanto, 2 TM Box, 5 Boss Token e 500 AFK Ball.\n• Prêmio do 100%: 2 Special Shiny Egg Kanto, 3 TM Box, 10 Boss Token e 1.000 AFK Ball. Todos os prêmios são vinculados.\n• Para receber cada prêmio, entregue também um Pokémon de Kanto no Nv. 100 ou maior.\n• Agora dá para subir ao Star Sign 2 e ao 3 com shinies de qualquer espécie. Em cada lado do altar, um grupo de shinies vale no lugar da cópia.\n• Se o seu Pokémon é Tier 2 ou pior, são 12 shinies por lado no Star Sign 2 e 36 por lado no 3.\n• Se ele é Tier 1, são 15 por lado no Star Sign 2 e 45 por lado no 3.\n• O grupo também cobra o ₽ e a Poeira Estelar que a cópia teria custado. Os shinies dele precisam estar sem Star Sign.\n• Usar cópias continua valendo, e dá para misturar: cópia de um lado e shinies do outro.\n• Depois de cada Guerra de Castelo, abra o relatório e veja seus abates, mortes, assistências e o dano de cada Pokémon. Na aba da guilda, compare o seu placar com o dos seus companheiros.\n• O relatório também mostra quem você derrubou e quem derrubou você.\n• O líder da guilda pode abrir o desempenho completo de cada membro.\n• O placar e o desempenho da sua guilda não aparecem para as outras guildas.\n• Abra pela GUILDA, na aba Castelo, ou pelo aviso de fim da guerra no chat. Ele fica por 7 dias.",
  "impacto": null
 },
 {
  "id": "2026-12-30-1",
  "data": "2026-12-30",
  "titulo": "Golpes de Gelo mais rápidos e aluno do Dojo com bônus de treinador experiente",
  "fonte": "Discord oficial do pokeAFK, notas da atualização de 30/12",
  "resumo": "Ice Beam, Blizzard e Avalanche recarregam mais rápido, e o Ice Shard acerta com os 5 cacos. O aluno do Mestre do Dojo passa a ganhar o bônus de treinador experiente, e o ANUNCIAR da Bolsa vende também por gemas.",
  "dados": [
   {
    "op": "golpe",
    "id": 58,
    "campos": {
     "cd": 4
    }
   },
   {
    "op": "golpe",
    "id": 59,
    "campos": {
     "cd": 8
    }
   },
   {
    "op": "golpe",
    "id": 419,
    "campos": {
     "cd": 5,
     "cast": 0.1
    }
   }
  ],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Ice Beam",
    "tierList": true,
    "texto": "A recarga ficou menor.",
    "mudancas": [
     {
      "o": "Recarga",
      "antes": "6 s",
      "depois": "4 s"
     }
    ],
    "golpe": 58
   },
   {
    "cat": "buff",
    "titulo": "Blizzard",
    "tierList": true,
    "texto": "A recarga ficou menor.",
    "mudancas": [
     {
      "o": "Recarga",
      "antes": "12 s",
      "depois": "8 s"
     }
    ],
    "golpe": 59
   },
   {
    "cat": "buff",
    "titulo": "Avalanche",
    "tierList": true,
    "texto": "Sai quase na hora e recarrega mais rápido.",
    "mudancas": [
     {
      "o": "Tempo para sair",
      "antes": "0,9 s",
      "depois": "0,1 s"
     },
     {
      "o": "Recarga",
      "antes": "6 s",
      "depois": "5 s"
     }
    ],
    "golpe": 419
   },
   {
    "cat": "buff",
    "titulo": "Ice Shard",
    "texto": "Os 5 cacos agora miram o alvo onde ele estiver. Antes, só o primeiro mirava.",
    "golpe": 420
   },
   {
    "cat": "buff",
    "titulo": "Mestre do Dojo: bônus de treinador experiente",
    "texto": "O aluno agora ganha esse bônus pelo nível dele, por cima da parte do Dojo (50% a 70%, ou 100% no Treino Intensivo). O principal não perde nada. O ritmo no analisador já mostra o valor com o bônus.",
    "mudancas": [
     {
      "o": "Bônus do aluno",
      "depois": "+10% a cada 10 níveis abaixo do treinador, até +200%"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Star Sign: Snorlax de Natal vale como Snorlax",
    "texto": "Um pode subir queimando o outro, nos dois sentidos. Shiny continua pedindo shiny. O Snorlax de Natal shiny também entra nos 4 shinies quaisquer do Star Sign 1 e no caldeirão. O mesmo Star Sign e o Tier de IV igual ou melhor continuam valendo."
   },
   {
    "cat": "ajuste",
    "titulo": "ANUNCIAR da Bolsa vende por gemas",
    "texto": "O botão abre o Mercado com o item já escolhido. Dá para vender só por gold, só por gemas ou pelos dois. Antes, era só por gold."
   },
   {
    "cat": "ajuste",
    "titulo": "Rota em lista: botão CONTINUAR",
    "texto": "Depois de usar o PARAR, o aviso deixa voltar com os treinadores que faltavam, sem cobrar os trechos de novo. Quem você já venceu no dia fica de fora. Vale até virar o dia dos treinadores."
   }
  ],
  "original": "🛠️ Notas da atualização — 30/12/2026\n🔧 Ajustes\n• O aluno do Mestre do Dojo agora também ganha o bônus de treinador experiente, pelo nível dele. O principal não perde nada.\n• O aluno continua ganhando a parte do Dojo (50% a 70%, ou 100% no Treino Intensivo) sobre o XP cheio da caça.\n• O bônus de treinador experiente vem em cima: +10% a cada 10 níveis que o aluno está abaixo do treinador, até +200%.\n• Conforme o aluno sobe de nível, o bônus diminui, como nos Pokémon da caça.\n• O ritmo do aluno no analisador e na janela do Dojo já mostra o valor com o bônus.\n• No altar do Star Sign, o Snorlax de Natal agora conta como um Snorlax comum, nos dois sentidos.\n• Um Snorlax pode subir queimando Snorlax de Natal, e um Snorlax de Natal pode subir queimando Snorlax comum.\n• Shiny continua pedindo shiny: Snorlax shiny com Snorlax de Natal shiny, e normal com normal.\n• O Snorlax de Natal shiny também entra nos 4 shinies quaisquer do Star Sign 1 e no caldeirão.\n• O mesmo Star Sign e o Tier de IV igual ou melhor continuam valendo.\n• O botão ANUNCIAR da Bolsa agora abre o Mercado com o item já escolhido. Lá você vende por gold, por gemas ou pelos dois.\n• Antes, o ANUNCIAR da Bolsa só deixava vender por gold.\n• Escolha entre Só gold, Só gemas e Gold e gemas, defina o preço e publique o anúncio.\n• Parou a rota em lista? O aviso agora tem o botão ▶ CONTINUAR, que volta com os treinadores que faltavam.\n• Não cobra de novo: os trechos já foram pagos no dia.\n• Quem você já venceu no dia fica de fora.\n• O botão aparece quando você usa o PARAR, e vale até virar o dia dos treinadores.\n• Ice Beam, Blizzard e Avalanche ficaram mais rápidos, e o Ice Shard agora acerta o alvo com os 5 cacos.\n• Ice Beam: a recarga caiu de 6 s para 4 s.\n• Blizzard: a recarga caiu de 12 s para 8 s.\n• Avalanche: sai em 0,1 s (antes 0,9 s) e a recarga caiu de 6 s para 5 s.\n• Ice Shard: cada caco mira o alvo onde ele estiver. Antes, só o primeiro mirava.",
  "impacto": {
   "estimado": false,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 87,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 365,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 8,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 333,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 254,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 435,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 111,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 88,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ]
  }
 },
 {
  "id": "2026-12-29-1",
  "data": "2026-12-29",
  "titulo": "Golpes de Planta melhores, Chave do Lar no Mercado e como serão as Megas",
  "fonte": "Discord oficial do pokeAFK, 29/12 (notas da atualização e anúncio das Megas)",
  "resumo": "Vine Whip, Energy Ball e Leaf Storm melhoram. O aluno do Mestre do Dojo aprende com o XP cheio, a Chave do Lar pode ser vendida e o tempo da Outland só anda na caça. A equipe também explicou as Megas, que ainda não chegaram: 2× os atributos e só 1 por time.",
  "dados": [
   {
    "op": "golpe",
    "id": 22,
    "campos": {
     "cd": 1.6
    }
   },
   {
    "op": "golpe",
    "id": 412,
    "campos": {
     "cd": 3.8
    }
   }
  ],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Vine Whip",
    "tierList": true,
    "texto": "A recarga caiu quase pela metade.",
    "mudancas": [
     {
      "o": "Recarga",
      "antes": "3 s",
      "depois": "1,6 s"
     }
    ],
    "golpe": 22
   },
   {
    "cat": "buff",
    "titulo": "Energy Ball",
    "tierList": true,
    "texto": "A recarga ficou um pouco menor.",
    "mudancas": [
     {
      "o": "Recarga",
      "antes": "4 s",
      "depois": "3,8 s"
     }
    ],
    "golpe": 412
   },
   {
    "cat": "buff",
    "titulo": "Leaf Storm",
    "texto": "A queda do Ataque Especial de quem usa passa mais rápido.",
    "mudancas": [
     {
      "o": "Duração da queda",
      "antes": "10 s",
      "depois": "6 s"
     }
    ],
    "golpe": 437,
    "obs": "A calculadora do site ainda usa 10 s neste golpe, até a próxima leitura da Poképédia."
   },
   {
    "cat": "buff",
    "titulo": "Mestre do Dojo: o aluno ganha o XP cheio",
    "texto": "O Exp. Share na equipe não corta mais pela metade o que o aluno aprende. A Análise da caça mostra o XP por hora dele e quanto falta para subir. Só a caça ensina: NPC, ginásio, Liga e boss não contam."
   },
   {
    "cat": "novo",
    "titulo": "Chave do Lar e Fragmento de Chave no Mercado",
    "texto": "Os dois podem ser vendidos e enviados para as suas contas vinculadas, inclusive os que vieram da Outland Box. Casa vazia também pode ir para uma conta vinculada."
   },
   {
    "cat": "buff",
    "titulo": "Tempo da Outland só anda na caça",
    "texto": "O Tempo de Ancoragem pausa quando você sai da caça. NPCs, missões, Elite 4, loja e chefe não gastam mais. Continuam 12 horas por dia, renovadas à meia-noite de Brasília."
   },
   {
    "cat": "buff",
    "titulo": "Semente de Arceus e Shiny Egg nos bosses",
    "texto": "As chances subiram conforme o nível do boss.",
    "mudancas": [
     {
      "o": "Semente, até o Nv. 299",
      "depois": "0,1%"
     },
     {
      "o": "Semente, Nv. 300",
      "depois": "1%"
     },
     {
      "o": "Semente, Nv. 400",
      "depois": "2%"
     },
     {
      "o": "Semente, Nv. 500",
      "depois": "3%"
     },
     {
      "o": "Semente, Nv. 750",
      "depois": "4%"
     },
     {
      "o": "Semente, Nv. 1000",
      "depois": "5%"
     },
     {
      "o": "Shiny Egg",
      "depois": "0,1% a partir do Nv. 500, até 0,2% no Nv. 1000"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Boss Token e prêmios nas Ligas",
    "texto": "A Cynthia agora dá os mesmos prêmios da Outland, mais a Evolution Box e a Sinnoh TM Box.",
    "mudancas": [
     {
      "o": "Boss Token em Kanto, Johto, Hoenn e Outland",
      "depois": "0,5% por vitória contra o Campeão"
     },
     {
      "o": "Boss Token contra a Cynthia",
      "depois": "1%"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Curas do AUTO em Sinnoh",
    "texto": "Nas caças, o AUTO usa Poção Sagrada, Poção da Névoa, Reviver Sagrado e as curas de status, como na Batalha da Fronteira. As poções antigas e o Reviver comum não são usados acima do nível das sagradas. A Calmaria continua só na Outland."
   },
   {
    "cat": "novo",
    "titulo": "Megas: como vão funcionar",
    "texto": "Anunciado, ainda não está no jogo. A Mega é a evolução de um Pokémon que já existe, comum ou shiny, feita com uma pedra equipável. No começo, vem de captura nas expedições, com chance bem baixa e sem sorte garantida. Orre terá outras formas de conseguir.",
    "mudancas": [
     {
      "o": "Força",
      "depois": "2× os atributos base (o shiny tem 1,5×)"
     },
     {
      "o": "Limite",
      "depois": "1 Mega por time"
     },
     {
      "o": "Expedições",
      "depois": "a partir do Nv. 300, com time completo e bom"
     },
     {
      "o": "Trocar a pedra de Pokémon",
      "depois": "dá, com uma mecânica de Orre"
     },
     {
      "o": "Mega de outro clã",
      "depois": "funciona, com pequena penalidade de força"
     },
     {
      "o": "Star Sign",
      "depois": "não tem; terá um upgrade próprio, menor"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Jogo em japonês",
    "texto": "É o oitavo idioma, com os nomes oficiais do Japão. O chat traduz as mensagens entre o japonês e os outros idiomas."
   },
   {
    "cat": "correcao",
    "titulo": "Cama do Descanso soma com o Boost de XP",
    "texto": "O bônus de 50% de XP de treinador agora entra por cima do Boost. Antes, com o Boost ligado, a cama só aumentava o tempo dele. O painel AUTO mostra o bônus e os minutos que faltam."
   },
   {
    "cat": "correcao",
    "titulo": "Rota VIP: espíritos e missões da Outland",
    "texto": "Vencer um espírito da Rota dos Espíritos agora conta. As vitórias antigas não ficaram guardadas: vença cada um mais uma vez, à mão. As pessoas das missões da Outland entram na Rota VIP depois de você falar e lutar uma vez com cada uma."
   }
  ],
  "original": "🛠️ Notas da atualização — 29/12/2026\n✨ Novidades\n• O pokeAFK ganhou o japonês como oitavo idioma. Escolha 日本語 na lista de idiomas e o jogo inteiro muda, com os nomes oficiais dos jogos japoneses.\n• Toda a interface, as falas dos personagens, os e-mails, os Termos e a página inicial estão em japonês.\n• Pokémon, golpes, itens e lugares usam os nomes oficiais do Japão, como ピカチュウ e モンスターボール.\n• O chat traduz automaticamente as mensagens entre o japonês e os outros idiomas.\n• Quem entra do Japão já vê o jogo em japonês na primeira vez.\n🔧 Ajustes\n• A Semente de Arceus e o Shiny Egg caem bem mais nos bosses, e o Boss Token ficou mais comum nas Ligas. A Liga de Sinnoh ganhou prêmios novos.\n• Semente de Arceus nos bosses: 0,1% até o Nv. 299, 1% no Nv. 300, 2% no Nv. 400, 3% no Nv. 500, 4% no Nv. 750 e 5% no Nv. 1000.\n• Shiny Egg nos bosses: 0,1% a partir do Nv. 500, chegando a 0,2% no Nv. 1000.\n• Boss Token a cada vitória contra um Campeão: 0,5% em Kanto, Johto, Hoenn e Outland, e 1% contra a Cynthia.\n• A Cynthia agora dá os mesmos prêmios da Outland (Escama Coração, Doce Dourado, Incubadora Rápida, 100× AFK Ball, TM Box, Semente de Arceus, Exp. Share e Faixa do Sensei), além da Evolution Box e da Sinnoh TM Box.\n• Os prêmios dos Campeões agora aparecem em ordem, do mais comum para o mais raro.\n• O Tempo de Ancoragem agora só anda enquanto você caça na Outland, online ou offline. Saiu da caça, o relógio pausa.\n• Falar com NPCs, fazer missões, lutar com a Elite 4, comprar na loja e enfrentar o chefe não gastam mais o seu tempo.\n• As 12 horas por dia continuam iguais e renovam à meia-noite (horário de Brasília). Quem já usou as 12 horas do dia continua sem entrar na Outland até a meia-noite.\n• Nas caças de Sinnoh, o AUTO agora usa as mesmas curas da Batalha da Fronteira: Poção Sagrada, Poção da Névoa, Reviver Sagrado e as curas de status.\n• As poções antigas (Poção, Super Poção, Hiperpoção, Max Potion e Full Restore) e o Reviver comum não são usados no AUTO em Sinnoh acima do nível das sagradas.\n• Antídoto, Antiparalisia, Antiqueimadura e Antigelo agora funcionam no AUTO em Sinnoh, num cartão próprio, \"Itens de Sinnoh\".\n• A Calmaria continua só na Outland.\n• Itens X e o PP da ordem dos golpes não mudaram.\n• O aluno do Mestre do Dojo agora aprende com o XP cheio da caça, mesmo com um Exp. Share na equipe. Antes, o Exp. Share cortava o que ele ganhava pela metade.\n• A Análise da caça mostra quanto XP por hora o aluno ganha e quanto falta para ele subir.\n• Só a caça ensina o aluno: luta com NPC, ginásio, Liga ou boss não conta.\n• Três golpes de Planta ficaram melhores na luta.\n• Vine Whip: a recarga caiu de 3 s para 1,6 s.\n• Energy Ball: a recarga caiu de 4 s para 3,8 s.\n• Leaf Storm: a queda do Ataque Especial de quem usa dura 6 s. Antes durava 10 s.\n• A Chave do Lar e o Fragmento de Chave agora podem ser vendidos no Mercado e enviados para as suas contas vinculadas.\n• Vale também para os que vieram da Outland Box.\n• Casa vazia também pode ir para uma conta vinculada. Desocupe a casa antes de enviar.\n✅ Correções\n• O bônus de 50% de XP de treinador da Cama do Descanso agora entra por cima do Boost de XP. Antes, com o Boost ligado, a cama só aumentava o tempo dele.\n• O painel AUTO mostra o bônus da cama e quantos minutos faltam.\n• Vencer um espírito da Rota dos Espíritos agora conta como treinador já vencido. Antes, a Rota VIP mostrava os espíritos como \"faltam a pé\" mesmo depois de você vencer todos.\n• As vitórias de antes desta atualização não ficaram guardadas. Vença cada espírito mais uma vez, à mão, e ele passa a entrar na sua Rota VIP.\n• As pessoas das missões da Outland (Ondina, Tome, Flora, Lis, Davi, Anselmo, Barqueiro e Eremita) não aparecem na rota a pé. Fale com cada uma e lute uma vez para ela entrar na Rota VIP.\n\nMegas: dúvidas rápidas\n\nComo será o Mega?\nSerá uma evolução de Pokémon que já existem (comum e shiny), feita através de uma pedra de evolução.\n\nComo consigo um Mega?\nNo começo, capturando nas expedições, a partir do Nv. 300. Entrar é fácil, vencer pede um time completo e bom. A chance de captura é bem baixa e não tem sorte garantida.\n\nDá para passar a pedra para outro Pokémon?\nSim! A pedra é um item equipável. A remoção da pedra pede uma mecanica que estará em Orre.\n\nQual a força dele?\n2x os atributos base (o shiny tem 1,5x sem a forma de star sign). Cada clã terá os seus Megas. Dá para usar um de outro clã, com uma pequena penalidade de força.\n\nMega tem Star Sign?\nNão. Ele vai ter um upgrade próprio, menor, porque já nasce forte.\n\nMeu shiny acabou?\nNão. Só cabe 1 Mega por time. As outras 5 vagas continuam sendo dos seus shinies.\n\nO que muda com Orre?\nOrre terá outras formas de conseguir Megas. Isso não vai facilitar nem desvalorizar o seu Mega: você apenas terá mais tentativas de captura e drop por dia.",
  "impacto": {
   "estimado": false,
   "modo": "natural",
   "mudancas": []
  }
 },
 {
  "id": "2026-12-27-1",
  "data": "2026-12-27",
  "titulo": "Casas novas, Star Sign Tier 1 mais forte e IV do shiny de ovo",
  "fonte": "Discord oficial do pokeAFK, 27/12 (notas da atualização e anúncio)",
  "resumo": "As casas ganham salas, quintal e recursos, como o Mestre do Dojo, que dá metade do XP da caça a um segundo Pokémon. O shiny de ovo passa a sortear o próprio IV. O shiny Tier 1 com Star Sign fica mais forte, e errar bolas num shiny aumenta a chance de o próximo vir Tier 1.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Mestre do Dojo na sua casa",
    "texto": "Um segundo Pokémon ganha parte do XP que o principal faz na caça, mesmo com o jogo fechado, e o principal não perde nada. Custa ₽30 mi, uma vez por conta, e cabe até na Casa Comum. As ampliações se pagam uma vez. O bônus de treinador experiente não vale para o aluno.",
    "mudancas": [
     {
      "o": "Casa Comum",
      "depois": "50% do XP"
     },
     {
      "o": "Incomum",
      "depois": "55%"
     },
     {
      "o": "Rara",
      "depois": "60%"
     },
     {
      "o": "Lendária",
      "depois": "70%"
     },
     {
      "o": "Treino Intensivo (6 h, uma vez por dia)",
      "depois": "100%, por 10 diamantes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Casas com salas, quintal e recursos",
    "texto": "São quatro estilos: Madeira, Azulejo, Granito e Tatame. Cada estilo a mais custa ₽5 mi. Os recursos se instalam uma vez por conta e pedem o seu móvel por perto. Sem pagar a taxa da semana, os recursos e a Cama do Descanso só pausam.",
    "mudancas": [
     {
      "o": "Comum",
      "depois": "1 recurso, 50 de conforto, ₽1 mi por semana"
     },
     {
      "o": "Incomum",
      "depois": "até 2 recursos, 100 de conforto, ₽2 mi"
     },
     {
      "o": "Rara",
      "depois": "até 3 recursos, 175 de conforto, ₽4 mi"
     },
     {
      "o": "Lendária",
      "depois": "os 6 recursos, 360 de conforto, ₽8 mi"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Os outros recursos da casa",
    "texto": "A Cama do Descanso existe em toda casa e dá de 20 a 60 minutos de mais XP por dia.",
    "mudancas": [
     {
      "o": "Criador",
      "depois": "1 casal a mais no Breeding, e aceita Ditto"
     },
     {
      "o": "Estufa de naturezas",
      "depois": "1 natureza a mais em cada menta"
     },
     {
      "o": "Laboratório",
      "depois": "+5% de chance no Boost, do +11 ao +20, com as missões feitas"
     },
     {
      "o": "Mercado de Celadon",
      "depois": "vende o das lojas de Celadon e compra seus itens e Pokémon"
     },
     {
      "o": "Tutor de Golpes",
      "depois": "dentro de casa; pede o Criador antes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Cuidador",
    "texto": "Guarda os Pokémon que você deixar com ele, fora do PC, do Mercado e das vendas. Custa ₽20 mi, uma vez por conta. Não conta como um dos recursos.",
    "mudancas": [
     {
      "o": "Comum",
      "depois": "30 Pokémon"
     },
     {
      "o": "Incomum",
      "depois": "60"
     },
     {
      "o": "Rara",
      "depois": "120"
     },
     {
      "o": "Lendária",
      "depois": "240"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Shiny Tier 1 com Star Sign mais forte",
    "texto": "Vale para todo shiny de IV Tier 1 com Star Sign, na hora. Os outros shinies e os comuns não mudam.",
    "mudancas": [
     {
      "o": "Star Sign 1",
      "antes": "×1,70",
      "depois": "×1,75"
     },
     {
      "o": "Star Sign 2",
      "antes": "×2,00",
      "depois": "×2,05"
     },
     {
      "o": "Star Sign 3",
      "antes": "×2,50",
      "depois": "×2,55"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Bolas perdidas ajudam o próximo shiny a vir Tier 1",
    "texto": "Com VIP, quanto mais bolas você joga nos shinies de uma espécie sem capturar, maior a chance de o próximo vir com IV Tier 1. Vale nas caças, também com o jogo fechado. O jogo diz que o aumento é pequeno."
   },
   {
    "cat": "nerf",
    "titulo": "Shiny de ovo não herda mais o IV dos pais",
    "texto": "Ele sorteia o próprio IV, como um shiny de caça. O pai de menor IV total define o mínimo do sorteio. Quem não é shiny continua herdando, e os ovos que você já tinha não mudam. O item Ovo Shiny também não muda.",
    "mudancas": [
     {
      "o": "Pai com 133",
      "depois": "mínimo 133, cerca de 1% de chance de Tier 1"
     },
     {
      "o": "Pai com 163",
      "depois": "mínimo 142, cerca de 3%"
     },
     {
      "o": "Dois pais 186",
      "depois": "mínimo 149, cerca de 8%"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Copas: prêmio em gemas e uma conta por copa",
    "texto": "A partir de 02/01, o campeão de cada Copa ganha 4.000 gemas, direto na conta, sem chave Pix. Só uma das suas contas vinculadas pode jogar cada Copa. Quem já tinha se inscrito para 02/01 recebeu a taxa de volta e precisa se inscrever de novo."
   },
   {
    "cat": "ajuste",
    "titulo": "Copa Roleta: Batata Quente",
    "texto": "A troca passa a ser a cada 15 segundos. Quando cada treinador tem só um Pokémon, não há mais troca."
   },
   {
    "cat": "ajuste",
    "titulo": "Altar aceita Pokémon com Boost do Laboratório",
    "texto": "O jogo avisa e pede confirmação. Se a subida der certo, o Boost some com o Pokémon sacrificado e não passa para o outro. O preenchimento automático nunca escolhe um Pokémon com Boost."
   },
   {
    "cat": "ajuste",
    "titulo": "Fragmentos de Chave e castelos",
    "texto": "O anúncio diz que os Fragmentos de Chave vão poder passar entre as suas contas vinculadas. Cada um dos 8 castelos de Johto ganhou desenho e bandeira próprios."
   }
  ],
  "original": "🛠️ Notas da atualização — 27/12/2026\n✨ Novidades\n• As casas ganharam salas, andar de cima e quintal com a arte das casas de Hoenn, em quatro estilos: Madeira, Azulejo, Granito e Tatame. Seus móveis já foram para as salas novas; o que não coube está no baú.\n• Toda casa tem quintal. A Rara e a Lendária têm dois andares, e a Lendária ainda tem terraço.\n• Cada estilo a mais custa ₽5 mi, uma vez por conta. Os móveis ficam onde estão.\n• Móveis diferentes rendem mais conforto que repetidos. A Cama do Descanso existe em toda casa: de 20 a 60 minutos de mais XP por dia.\n• Se você já tinha casa: móveis repetidos agora rendem menos, e algum serviço pode ter saído até o conforto subir. O Vendedor e a Creche viraram os recursos Mercado de Celadon e Criador: se eles já estavam na sua casa, são seus, de graça. A primeira semana é grátis; depois vale a taxa da casa.\n• O Mercado de Celadon, a Estufa de naturezas, o Criador, o Laboratório, o Mestre do Dojo e o Tutor de Golpes podem morar com você. Cada um ocupa uma parte do conforto e se instala uma vez por conta.\n• O Criador dá um casal a mais e aceita Ditto. A Estufa sorteia uma natureza a mais em cada menta.\n• O Laboratório de casa tem 5% a mais de chance no Boost, do +11 ao +20, para quem já fez as missões.\n• O Mercado de Celadon vende o que as lojas de lá vendem, pelo mesmo preço, e compra os seus itens e Pokémon.\n• Cabem 1 na Comum, até 2 na Incomum, até 3 na Rara e os 6 só na Lendária, com o Mestre do Dojo em até 55%. Cada um pede o seu móvel por perto.\n• A casa tem uma taxa fixa por semana: ₽1, 2, 4 ou 8 mi, pela raridade. Sem pagar, os recursos e a Cama do Descanso só pausam.\n• O Mestre do Dojo agora mora na sua casa. Deixe um Pokémon com ele: enquanto o seu principal caça, mesmo com o jogo fechado, o aluno ganha metade do mesmo XP, e o principal não perde nada.\n• Ele cabe até na Casa Comum e custa ₽30 mi para instalar, uma vez por conta.\n• Com mais espaço, ele ensina mais: 55% na Incomum, 60% na Rara e 70% na Lendária. Cada ampliação se paga uma vez, em ₽.\n• O Treino Intensivo leva a 100% por 6 horas, em qualquer casa, por 10 diamantes. Só dá para ativar uma vez por dia.\n• Troque ou tire o aluno quando quiser, pela janela CASA, de qualquer lugar. O bônus de treinador experiente não vale para ele.\n• O Cuidador mora na sua casa e cuida dos Pokémon que você deixar com ele. Quem está com ele sai da caixa do PC, do mercado e das vendas.\n• Custa ₽20 mi, uma vez por conta. Ocupa 10 de conforto: na Casa Comum cabem ele e o Mestre do Dojo juntos.\n• Cabem 30 Pokémon na Comum, 60 na Incomum, 120 na Rara e 240 na Lendária.\n• Com VIP ativo, quanto mais bolas você joga nos shinies de uma espécie sem capturar, maior a chance de o próximo que você pegar vir com IV Tier 1.\n• Vale para os shinies que você captura caçando, também com o jogo fechado.\n• Todo shiny de IV Tier 1 com Star Sign ficou mais forte e ganhou um cometa que gira em volta dele. Quem já tem um recebe na hora.\n• Star Sign 1: ×1,70 passa a ×1,75. Star Sign 2: ×2,00 passa a ×2,05. Star Sign 3: ×2,50 passa a ×2,55.\n• Os outros shinies e os Pokémon comuns continuam como eram.\n• Cada um dos 8 castelos de Johto agora tem o seu desenho e a sua bandeira, com o tema da cidade.\n• Agora você pode sacrificar no altar um Pokémon com Boost do laboratório. O jogo avisa e pede a sua confirmação antes. Se a subida der certo, o Boost some junto com o Pokémon sacrificado e não volta.\n🔧 Ajustes\n• A partir de sábado, 02/01, o campeão de cada copa ganha 4.000 gemas, que caem direto na conta logo depois da final. Do 2º ao 20º lugar, os prêmios continuam os mesmos.\n• Só uma das suas contas vinculadas pode jogar cada copa. Você ainda pode usar uma conta em cada copa, só não duas na mesma.\n• Quem já tinha se inscrito para o dia 02/01 recebeu a taxa de volta. Escolha a conta que quer usar e se inscreva de novo.\n• Copa Roleta: na BATATA QUENTE, a troca agora é a cada 15 segundos. Quando cada treinador tem só um Pokémon, não há mais troca.\n• O shiny que nasce de ovo não herda mais o IV dos pais. Ele sorteia o próprio IV, como um shiny das caçadas.\n• Pais fortes ainda ajudam: com dois pais 100%, o shiny nasce com no mínimo 149 de IV total. O mínimo de todo shiny é 133.\n• Quem não é shiny não muda: continua herdando o IV dos pais.\n• Os ovos que você já tinha e os Pokémon já nascidos continuam como estão.",
  "impacto": null
 },
 {
  "id": "2026-12-26-1",
  "data": "2026-12-26",
  "titulo": "Venda automática, sete Copas e Guerra de Castelo em Johto",
  "fonte": "Discord oficial do pokeAFK, 26/12 (notas da atualização)",
  "resumo": "Com VIP, as capturas dos tiers que você marcar são vendidas na hora. O sábado passa a ter sete Copas, com inscrição até meia hora antes. Johto ganha a sua Guerra de Castelo, aos domingos, das 9h às 9h30.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Venda automática das capturas (VIP)",
    "texto": "No PC, vende na hora, ao preço da Poké Mart, as capturas da caça dos tiers marcados, online e offline. Começa desligada. Nunca vende shiny, 100 IV, lendário, forma especial nem o que vai para a equipe. O que foi vendido não volta."
   },
   {
    "cat": "novo",
    "titulo": "Guerra de Castelo em Johto",
    "texto": "São 8 castelos, todo domingo, das 9h às 9h30 de Brasília, a partir de 27/12. A guilda que vence fica com a Sala do Tesouro até o próximo domingo. A guerra de Kanto continua às 20h."
   },
   {
    "cat": "novo",
    "titulo": "Bônus dos castelos de Johto",
    "texto": "Uma vez por dia para cada membro da guilda dona do castelo. Os bônus de porcentagem duram 3 horas, e os itens ficam presos à conta.",
    "mudancas": [
     {
      "o": "Violet",
      "depois": "+10% de chance de shiny"
     },
     {
      "o": "Azalea",
      "depois": "+10% de captura"
     },
     {
      "o": "Goldenrod",
      "depois": "1 Incubadora por ₽750.000"
     },
     {
      "o": "Ecruteak",
      "depois": "1 Evolution Box por ₽5.000.000"
     },
     {
      "o": "Cianwood",
      "depois": "+10% de dano nas caças"
     },
     {
      "o": "Olivine",
      "depois": "10% menos dano nas caças"
     },
     {
      "o": "Mahogany",
      "depois": "+10% de drop"
     },
     {
      "o": "Blackthorn",
      "depois": "100 Poções Sagradas"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Castelo de Cerulean: XP por mais tempo",
    "texto": "O bônus de XP do castelo passa a durar 3 horas.",
    "mudancas": [
     {
      "o": "Duração do bônus",
      "antes": "1 hora",
      "depois": "3 horas"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Sete Copas por sábado, com horários novos",
    "texto": "Cada Copa tem a sua inscrição, de ₽500.000, e dá R$ 200 no Pix ao campeão. A chave é sorteada dez minutos antes, só com quem estiver no jogo; na Copa Auto, entram todos os inscritos.",
    "mudancas": [
     {
      "o": "Copa Anti-AFK nível 100 (nova)",
      "depois": "10h"
     },
     {
      "o": "Copa Auto",
      "antes": "10h",
      "depois": "20h"
     },
     {
      "o": "Copa Anti-AFK nível 100",
      "antes": "20h",
      "depois": "22h"
     },
     {
      "o": "Fim das inscrições",
      "antes": "1 hora antes",
      "depois": "30 minutos antes"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Copa Draft, Aleatória e Roleta: golpes úteis",
    "texto": "Os Pokémon sorteados agora vêm com golpes que servem para lutar. Na Roleta, Metrônomo e Trash continuam como eram. Na Draft, cada carta pode ser trocada uma vez, e você escolhe quem começa cada luta."
   },
   {
    "cat": "novo",
    "titulo": "Bônus da Live nas contas vinculadas",
    "texto": "O bônus resgatado na Twitch ou na Kick também liga nas suas contas vinculadas, até o mesmo fim. As horas não somam. O bônus do voto continua só na conta que votou."
   },
   {
    "cat": "novo",
    "titulo": "TMs aprendidos aparecem no Mercado",
    "texto": "O anúncio mostra quantos golpes de TM o Pokémon já aprendeu. São os que voltam no Relembrar por 1 Escama Coração. Na ficha, cada TM esquecido tem um botão que mostra o golpe inteiro."
   },
   {
    "cat": "ajuste",
    "titulo": "Outros ajustes",
    "texto": "Dá para desligar os pedidos de amizade, buscar item pelo nome na Bolsa das Contas vinculadas e mandar até 5 arquivos no chamado do suporte. O botão MUDANÇAS aparece no topo quando há novidades."
   }
  ],
  "original": "🛠️ Notas da atualização — 26/12/2026\n✨ Novidades\n• No PC, o botão novo Venda automática vende na hora, ao preço da Poké Mart, as capturas da caça dos tiers que você marcar. Vale online e offline, com VIP ativo.\n• Começa desligada. Você marca os tiers, de T1 a T5, e escolhe se guarda o primeiro de cada espécie que ainda não tem.\n• Nunca vende shiny, 100 IV, lendário, forma especial nem o que vai para a equipe. A captura conta na Pokédex, mas o que foi vendido não volta.\n• O bônus da Live resgatado na Twitch ou na Kick agora também liga nas suas contas vinculadas, até o mesmo fim.\n• Vale o fim mais distante: as horas não somam e nunca passam do fim da conta que resgatou. A contagem de resgates do dia continua de cada conta.\n• O bônus do voto continua só na conta que votou.\n• Na Bolsa das Contas vinculadas, agora dá para buscar o item pelo nome, no seu idioma ou em português.\n• Em Configurações, aba Interação, desligue Pedidos de amizade e ninguém consegue mais mandar pedido para você. Quem tentar vê um aviso de que você não está recebendo pedidos.\n• No Mercado, o anúncio de um Pokémon agora traz o selo da TM Box com quantos golpes de TM ele já aprendeu. Sem nenhum, o selo não aparece.\n• São os golpes de TM que voltam no Relembrar por 1 Escama Coração.\n• Na ficha, cada golpe de TM esquecido ganhou um botão i que mostra o golpe inteiro: tipo, números e o que ele faz.\n• Quando a equipe tiver novidades da atualização para mostrar, aparece no topo o botão MUDANÇAS, com textos, imagens ou vídeo no seu idioma. Não mostrar mais esconde até a próxima.\n• Na aba SUPORTE das Configurações, o chamado agora leva até 5 arquivos: imagens e no máximo 1 vídeo de até 20 MB. Eles são apagados quando o chamado fecha; o texto continua guardado.\n• Agora são sete Copas por sábado, no horário de Brasília. Às 10h entra mais uma Copa Anti-AFK nível 100. A Copa Auto passa das 10h para as 20h, e a Copa Anti-AFK nível 100 das 20h passa para as 22h. As outras continuam no mesmo horário.\n• Quem já pagou a inscrição continua inscrito, sem pagar de novo: a da Copa Auto vale às 20h, e a da Copa nível 100 vale às 22h.\n• Cada uma tem a sua inscrição, de ₽500.000. Em todas as Copas, a inscrição agora vai até meia hora antes do início, e não mais uma hora antes. Dez minutos antes, a chave é sorteada só com quem estiver no jogo; na Copa Auto, entram todos os inscritos.\n• Copa Draft: agora cada carta pode ser trocada por outra uma vez, com o botão Trocar carta. E, antes de cada luta, você escolhe qual dos seis começa. O time é montado das 13h30, quando as inscrições fecham, até as 13h55.\n• Na Draft, na Aleatória e na Roleta, os Pokémon sorteados agora vêm com golpes que servem para lutar. Na Roleta, METRÔNOMO e TRASH continuam como eram.\n• As sete Copas dão R$ 200 no Pix para o campeão, ou $40 em USDT para quem joga em outro idioma ou fora do Brasil.\n• Johto agora tem a sua Guerra de Castelo, com 8 castelos, todo domingo, das 9h às 9h30 no horário de Brasília. A primeira é em 27/12. A de Kanto continua às 20h.\n• Entre pela bandeira de uma das 8 cidades de ginásio de Johto. A guilda que vencer fica com a Sala do Tesouro daquele castelo até o próximo domingo: caça exclusiva, Baú do Castelo e o especial gigante. Os 8 especiais de Kanto também estão em Johto, um em cada castelo.\n• Bônus de cada castelo, uma vez por dia para cada membro. Violet: +10% de chance de shiny. Azalea: +10% de captura. Cianwood: +10% de dano nas caças. Olivine: 10% menos dano nas caças. Mahogany: +10% de drop. Cada um dura 3 horas.\n• Goldenrod: 1 Incubadora por ₽750.000. Ecruteak: 1 Evolution Box por ₽5.000.000. Blackthorn: 100 Poções Sagradas. Tudo fica preso à conta.\n• Em Kanto, o bônus de XP do castelo de Cerulean passa de 1 para 3 horas.",
  "impacto": null
 },
 {
  "id": "2026-12-25-1",
  "data": "2026-12-25",
  "titulo": "Golpes de ovo agora vêm por nível",
  "fonte": "Discord oficial do pokeAFK, 25/12 (notas da atualização)",
  "resumo": "Golpes que só vinham do ovo agora também são aprendidos subindo de nível. Wish, Roost e Heal Order passam a ter recarga de 30 s e entram no limite de 4 curas por luta. A Bolsa e a Rota em lista ficaram mais fáceis de usar.",
  "dados": [],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Golpes de ovo por nível",
    "texto": "Os Pokémon agora aprendem subindo de nível golpes que antes só vinham do ovo. Eles continuam vindo também pelo ovo."
   },
   {
    "cat": "buff",
    "titulo": "Growlithe aprende Heat Wave no Nv. 45",
    "texto": "O Relembrar ensina o golpe ao Growlithe e ao Arcanine.",
    "pokemon": [
     58,
     59
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Wish, Roost e Heal Order: recarga de 30 s",
    "texto": "Os três golpes de cura agora têm recarga de 30 s e contam nas 4 curas por luta."
   },
   {
    "cat": "novo",
    "titulo": "TM de Sinnoh volta no Relembrar",
    "texto": "Golpe ensinado por TM de Sinnoh e esquecido agora aparece no Relembrar."
   },
   {
    "cat": "novo",
    "titulo": "Selo MISSÃO na aba Ovos",
    "texto": "O ovo que uma missão sua pede tem um selo vermelho. Se você tentar incubar esse ovo, o jogo avisa antes e pede confirmação."
   },
   {
    "cat": "ajuste",
    "titulo": "Bolsa: busca, ordem e categoria de TMs",
    "texto": "Mostra mais itens de uma vez, a busca procura em todas as categorias e os TMs têm uma categoria só deles. Dá para ordenar por Quantidade ou Valor, e a ordem fica salva. O cadeado mostra quantos itens são vinculados, e a estrela favorita um loot."
   },
   {
    "cat": "ajuste",
    "titulo": "Rota em lista (VIP): aviso menor",
    "texto": "O aviso vira um botão pequeno, abre de novo com um clique e pode ser arrastado pela tela. A Rota automática também recebeu consertos, e a janela ficou menor no celular."
   }
  ],
  "original": "🛠️ Notas da atualização — 25/12/2026\n✨ Novidades\n• Seus Pokémon agora aprendem subindo de nível golpes que antes só vinham do ovo.\n• Growlithe aprende Heat Wave no Nv. 45, e o RELEMBRAR ensina a ele e ao Arcanine.\n• Esses golpes continuam vindo também pelo ovo.\n• Golpe ensinado por TM de Sinnoh e esquecido agora volta no RELEMBRAR.\n• Wish, Roost e Heal Order agora têm recarga de 30 s e contam nas 4 curas por luta.\n• O ovo que uma missão sua pede agora tem o selo vermelho MISSÃO na aba OVOS.\n• Se você tentar incubar esse ovo, o jogo avisa antes e pede confirmação.\n🔧 Ajustes\n• A BOLSA mostra mais itens de uma vez, e a busca agora procura em todas as categorias. Os TMs ganharam uma categoria só deles.\n• Ao lado da busca, agora dá para ordenar também por Quantidade ou Valor.\n• A ordem e a última categoria aberta ficam salvas para a próxima vez.\n• O cadeado ao lado do item mostra quantos são vinculados.\n• Para favoritar um loot, clique na estrela do item.\n• O aviso da Rota em lista (VIP) agora vira um botão pequeno e abre de novo com um clique.\n• Dá para arrastar o aviso para qualquer lugar da tela.\n• A Rota automática também recebeu consertos, e a janela ficou menor no celular.",
  "impacto": null
 },
 {
  "id": "2026-12-23-2",
  "data": "2026-12-23",
  "titulo": "Total pago pelo RMT agora é público",
  "fonte": "Discord oficial do pokeAFK, 23/12 (anúncio)",
  "resumo": "O jogo passa a mostrar para todos quanto já pagou aos jogadores pelo RMT. O resto do anúncio repete as notas da manhã.",
  "nota": "Bosses, Outland, Sinnoh, Rota VIP e arenas estão detalhados no patch anterior, de 23/12.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Números do RMT abertos para todos",
    "texto": "No fim das abas SACAR e DEPOSITAR, o jogo mostra o total pago, o número de saques e o número de jogadores. Segundo o anúncio, já foram quase US$ 30 mil, cerca de R$ 170 mil."
   }
  ],
  "original": "Atualização do pokeAFK\nJá pagamos quase US$ 30 mil (cerca de R$ 170 mil) aos jogadores pelo RMT! A partir de agora, essa informação fica pública para todos, no fim das abas SACAR e DEPOSITAR: total pago, número de saques e de jogadores.\n\nTambém fizemos alguns ajustes:\n\nBosses\n\n* A XP do boss agora é dividida entre os Pokémon que lutaram.\n* A XP cai a cada vitória do dia: 1ª vitória 100%, 2ª 80%, 3ª 60%, 4ª 40%, 5ª 20%. Da 6ª em diante você continua ganhando os itens, mas sem XP. Só vitórias contam, vale para todos os bosses juntos e zera à meia-noite (horário de Brasília). Está tudo explicado no topo da janela de bosses, no botão (i).\n* O Boss Token ficou mais raro nas caças: 1 em 200 mil.\n\nOutland North, East e South: buff!\n\n* Muito mais XP: +50%, +62% e +72% por Pokémon derrotado.\n* Boss Token em dobro: 1 em 100 mil nessas três caças.\n* No mapa, elas têm uma aura roxa e o selo 2x.\n* São caças de XP: o dinheiro por hora ficou menor.\n\nSinnoh em todo lugar\n\n* Conquistas novas: Insígnias de Sinnoh, Campeão de Sinnoh e Campeão das 4 Regiões.\n* Sinnoh entrou na Pokédex, na captura automática, no Mercado, na Random Cup, na Sobrevivência e na Poképédia.\n\nAjustes\n\n* Rota VIP: começa de onde você está, sem tirar você da caça.\n* Arenas dos bosses: agora dá para passar por trás das estátuas.\n\nBom jogo!\n",
  "impacto": null
 },
 {
  "id": "2026-12-23-1",
  "data": "2026-12-23",
  "titulo": "Boss com menos XP por dia, Outland mais forte e 129 Pokémon com golpes novos",
  "fonte": "Discord oficial do pokeAFK, 23/12 (notas da atualização)",
  "resumo": "A XP de boss agora cai a cada vitória do dia e é dividida entre os Pokémon que lutaram. As três caças grandes da Outland dão de 50% a 72% mais XP. As caças de Sinnoh perderam XP e dinheiro, e 129 Pokémon receberam os golpes que faltavam.",
  "nota": "Números conferidos na Poképédia e nos dados do jogo em 23/12.",
  "dados": [],
  "itens": [
   {
    "cat": "nerf",
    "titulo": "XP de boss: cai a cada vitória do dia e é dividida",
    "texto": "Cada vitória do dia dá menos XP que a anterior, somando todos os bosses, e a parte dos Pokémon é dividida entre os que lutaram. Derrota não conta. Os itens caem normalmente em toda vitória, e o AFK segue a mesma regra. A contagem zera à meia-noite de Brasília.",
    "mudancas": [
     {
      "o": "1ª vitória",
      "depois": "100% da XP"
     },
     {
      "o": "2ª vitória",
      "antes": "100%",
      "depois": "80%"
     },
     {
      "o": "3ª vitória",
      "antes": "100%",
      "depois": "60%"
     },
     {
      "o": "4ª vitória",
      "antes": "100%",
      "depois": "40%"
     },
     {
      "o": "5ª vitória",
      "antes": "100%",
      "depois": "20%"
     },
     {
      "o": "6ª em diante",
      "antes": "100%",
      "depois": "só itens"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Outland North, East e South: mais XP e o dobro de Boss Token",
    "texto": "As três caças grandes, com aura roxa e selo 2x no mapa, dão mais XP por Pokémon derrotado, para o treinador e para o Pokémon. Em troca, o dinheiro por hora nelas ficou menor.",
    "mudancas": [
     {
      "o": "XP na Outland North",
      "depois": "+50%"
     },
     {
      "o": "XP na Outland East",
      "depois": "+62%"
     },
     {
      "o": "XP na Outland South",
      "depois": "+72%"
     },
     {
      "o": "Boss Token nas três",
      "depois": "1 em 100.000"
     },
     {
      "o": "Fragmento de Chave nas três",
      "depois": "1 em 125.000"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Boss Token e Fragmento de Chave nas outras caças",
    "texto": "Fora das três caças grandes, o Boss Token ficou mais raro na Outland, e a Batalha da Fronteira não dá mais. Nas outras caças da Outland, a melhor chance de Fragmento de Chave passa a ser 1 em 150.000.",
    "mudancas": [
     {
      "o": "Boss Token nas outras caças da Outland",
      "antes": "1 em 100.000",
      "depois": "1 em 200.000"
     },
     {
      "o": "Boss Token na Batalha da Fronteira",
      "antes": "1 em 1.000.000",
      "depois": "não cai mais"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Caças de Sinnoh: XP e dinheiro menores",
    "tierList": true,
    "texto": "O alvo de XP de treinador das caças de Sinnoh caiu em quase todas, e o ₽ por Pokémon derrotado ganhou um limite. É o ajuste que o ADM prometeu ontem.",
    "mudancas": [
     {
      "o": "XP/h alvo, 1ª insígnia",
      "antes": "6,5 a 7 mi",
      "depois": "6,6 mi"
     },
     {
      "o": "XP/h alvo, 2ª insígnia",
      "antes": "8 a 9 mi",
      "depois": "6,8 mi"
     },
     {
      "o": "XP/h alvo, 3ª a 5ª insígnia",
      "antes": "9 a 10 mi",
      "depois": "7 mi"
     },
     {
      "o": "XP/h alvo, 6ª insígnia",
      "antes": "10 a 11 mi",
      "depois": "7,5 mi"
     },
     {
      "o": "XP/h alvo, 7ª insígnia",
      "antes": "11 mi",
      "depois": "8 mi"
     },
     {
      "o": "XP/h alvo, 8ª insígnia",
      "antes": "12,5 mi",
      "depois": "10 a 11 mi"
     },
     {
      "o": "₽ por derrotado (loot vendido)",
      "antes": "sem limite",
      "depois": "no máximo 396 a 449"
     }
    ],
    "regioes": [
     "sinnoh"
    ],
    "obs": "Não está nas notas do Discord: lido nos dados do jogo em 23/12. O alvo vale para 2.450 derrotados por hora, sem VIP nem boost."
   },
   {
    "cat": "buff",
    "titulo": "129 Pokémon receberam os golpes que faltavam",
    "tierList": true,
    "texto": "Golpes por nível que tinham ficado de fora. Entre eles: Charizard com Heat Wave (Nv. 59), Venusaur com Double-Edge (31), Snorlax com Crunch (44), Hitmonlee com Blaze Kick (41), Aerodactyl com Crunch (33), Victreebel com Leaf Blade (47), Typhlosion com Eruption (57), Feraligatr com Superpower (63), Nidoqueen com Superpower (58), Heracross com Aerial Ace (13), Gardevoir com Magical Leaf (22), Donphan com Knock Off (26) e Exploud com Crunch (40).",
    "pokemon": [
     6,
     3,
     143,
     106,
     142,
     71,
     157,
     160,
     31,
     214,
     282,
     232,
     295
    ],
    "obs": "Não está nas notas do Discord: conferido na Poképédia em 23/12. A lista completa de golpes de cada um está na aba Pokédex do site."
   },
   {
    "cat": "novo",
    "titulo": "Socos do Dojo, Mini TMs e Dive para os Pokémon de Sinnoh",
    "tierList": true,
    "texto": "Os três socos do Dojo de Saffron, os Mini TMs e o HM Dive agora servem para os Pokémon de Sinnoh que podem aprendê-los. O Electivire, por exemplo, aprende ThunderPunch. O Togekiss usa o Life Dew a partir do Nv. 50, como o Togetic, sem precisar ensinar de novo.",
    "pokemon": [
     466,
     468
    ],
    "regioes": [
     "sinnoh"
    ]
   },
   {
    "cat": "novo",
    "titulo": "RELEMBRAR com os golpes do bebê",
    "texto": "Snorlax, Chansey, Mantine e outros Pokémon que têm um bebê em Sinnoh agora também podem relembrar os golpes desse bebê.",
    "pokemon": [
     143,
     113,
     226
    ]
   },
   {
    "cat": "novo",
    "titulo": "Sinnoh em todo o jogo",
    "texto": "Os Pokémon do nº 387 ao 493 entraram na captura automática, no filtro do Mercado e na Pokédex, que agora vai até 493. Ficha, Jornada e a página da Liga também mostram Sinnoh. No Guarda-roupa, há conquistas novas: Insígnias de Sinnoh, Campeão de Sinnoh, Campeão das 4 Regiões, Pokédex de Sinnoh completa e Mestre Shiny de Sinnoh. Quem já tinha o Campeão das 3 Regiões continua com ele.",
    "regioes": [
     "sinnoh"
    ]
   },
   {
    "cat": "novo",
    "titulo": "Copas e Sobrevivência com Sinnoh",
    "texto": "Na Copa Aleatória, na Copa Roleta e na Copa Draft, os Pokémon de Sinnoh entram no sorteio, sem lendários e míticos. Na Sobrevivência, chegou o baú de Sinnoh, com as mesmas regras dos outros."
   },
   {
    "cat": "ajuste",
    "titulo": "Rota em lista (VIP): começa de onde você está",
    "texto": "A caça continua normalmente enquanto a lista luta. Contra líder e Liga, com Pokémon repetidos na equipe, luta só o primeiro de cada espécie: os repetidos ficam de fora e não recebem a XP dessa luta."
   },
   {
    "cat": "ajuste",
    "titulo": "Arenas dos bosses",
    "texto": "Só o pé das estátuas bloqueia o caminho: dá para passar por trás delas."
   }
  ],
  "original": "🛠️ Notas da atualização — 23/12/2026\n✨ Novidades\n• Os Pokémon de Sinnoh, do nº 387 ao 493, entraram na lista da captura automática. É só marcar os que você quer, pelo nome ou pelo número, como nas outras regiões.\n• No Mercado, dá para filtrar os anúncios por Sinnoh. Na Pokédex, Sinnoh ganhou uma aba própria, e a contagem agora vai até 493.\n• A Ficha e a Jornada mostram também os Pokémon e as insígnias de Sinnoh.\n• Em Mecânicas, a página da Liga agora traz a de Sinnoh, com a Elite dos Quatro, a Campeã Cynthia e os prêmios.\n• Os três socos do Dojo de Saffron, os Mini TMs e o HM Dive agora também servem para os Pokémon de Sinnoh que podem aprendê-los.\n• O Electivire, por exemplo, aprende o ThunderPunch, como o Electabuzz.\n• O Togekiss usa o Life Dew a partir do Nv. 50, como o Togetic. Quem já ensinou o golpe não precisa ensinar de novo.\n• Em RELEMBRAR, o Snorlax, a Chansey, o Mantine e outros Pokémon que têm um bebê em Sinnoh agora também aprendem os golpes desse bebê.\n• Na Poképédia, a página de cada golpe mostra os Pokémon que o aprendem por TM.\n🔧 Ajustes\n• A XP de cada vitória de boss agora é dividida entre os Pokémon que lutaram, e cada vitória do dia dá um pouco menos de XP que a anterior. O ⓘ no topo da janela BOSSES mostra quanto vale a sua próxima vitória.\n• XP por vitória do dia: a 1ª dá 100%, a 2ª 80%, a 3ª 60%, a 4ª 40% e a 5ª 20%. Da 6ª vitória em diante, só os itens, sem XP.\n• Só vitórias contam: derrotas não mudam a contagem. Vale para todos os bosses juntos e para a XP do treinador e a dos Pokémon.\n• A contagem zera à meia-noite (horário de Brasília).\n• Os itens continuam caindo normalmente em toda vitória, e o AFK segue a mesma regra.\n• As três caças grandes da Outland agora dão mais XP por Pokémon derrotado e têm o dobro de chance de Boss Token. No mapa, elas aparecem com uma aura roxa e o selo 2x.\n• XP por Pokémon derrotado (treinador e Pokémon): +50% na Outland North, +62% na Outland East e +72% na Outland South. Assim, um time que derrota menos Pokémon por hora também sobe bem.\n• Boss Token: 1 em 100.000 Pokémon derrotados nessas três caças. Nas outras caças que dão Boss Token, passa a 1 em 200.000. A Batalha da Fronteira não dá mais Boss Token.\n• Fragmento de Chave: 1 em 125.000 nessas três caças. Nas outras caças da Outland, a melhor chance passa a ser 1 em 150.000.\n• Essas três caças são de XP: o dinheiro por hora nelas ficou menor.\n• Sinnoh agora conta em todo o jogo. No Guarda-roupa, a aba Conquistas ganhou Insígnias de Sinnoh, Campeão de Sinnoh e Campeão das 4 Regiões.\n• Conquistas: as 8 insígnias de Sinnoh, o Campeão de Sinnoh, o Campeão das 4 Regiões (todas as insígnias de Kanto, Johto, Hoenn e Sinnoh), a Pokédex de Sinnoh completa e o Mestre Shiny de Sinnoh. Quem já tinha o Campeão das 3 Regiões continua com ele.\n• Copa Aleatória, Copa Roleta e Copa Draft: os Pokémon de Sinnoh entram no sorteio, sem os lendários e míticos.\n• Sobrevivência: chegou o baú de Sinnoh, com as mesmas regras dos outros.\n• A Pokédex ganhou a aba Sinnoh, e Mercado e Poképédia já mostram os Pokémon de Sinnoh.\n✅ Correções\n• A Rota em lista (VIP) agora começa de onde você está, sem tirar você da caça. E nas arenas dos bosses dá para passar por trás das estátuas.\n• Rota em lista (VIP): começa no ponto em que o treinador está e a caça continua normalmente.\n• Contra líder e Liga, com Pokémon repetidos na equipe, a lista luta com o primeiro de cada espécie. Os repetidos ficam de fora dessa luta e não recebem a XP dela.\n• Arenas dos bosses: só o pé das estátuas bloqueia. A parte de cima não trava mais o caminho, e você passa por trás delas.\n",
  "impactoMetodo": "Comparação dos dados da Poképédia de antes do anúncio com os de depois. Se outra mudança do jogo saiu junto, o efeito aparece somado.",
  "impacto": {
   "estimado": false,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 243,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 249,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 249,
     "crit": "farm",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 3,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 230,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 103,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 230,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 342,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 466,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 117,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 358,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 117,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 156,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 164,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 186,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 358,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 19,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 116,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 166,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 339,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 398,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 488,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 257,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 254,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 334,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 3,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 154,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 392,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 454,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 114,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 247,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 28,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 44,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 75,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 416,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 457,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 4,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 333,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 69,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 167,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "Comparação dos dados da Poképédia de antes do anúncio com os de depois. Se outra mudança do jogo saiu junto, o efeito aparece somado."
  }
 },
 {
  "id": "2026-12-22-2",
  "data": "2026-12-22",
  "titulo": "Rota VIP com caça junto e bosses com XP e vários itens",
  "fonte": "Discord oficial do pokeAFK, 22/12 à tarde",
  "resumo": "A rota automática VIP agora caça ao mesmo tempo e soma as duas XPs. Cada boss dá XP conforme o nível dele e pode soltar vários itens de uma vez. O ADM também avisa que vai corrigir golpes que faltaram, rever golpes fortes demais e ajustar XP e loot de caças de Sinnoh.",
  "nota": "Às 16h de 22/12 a Poképédia ainda não mostrava mudança nos golpes nem nas caças de Sinnoh. O site confere a cada 30 minutos e atualiza sozinho quando os números mudarem.",
  "dados": [],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Rota automática VIP: caça e rota ao mesmo tempo",
    "texto": "Agora você caça enquanto faz a rota e ganha XP das duas formas ao mesmo tempo: pela rota e pela caça."
   },
   {
    "cat": "buff",
    "titulo": "Boss Token muito melhor",
    "texto": "Cada boss derrotado dá XP, de acordo com o nível do boss, e pode dar vários itens, não só um. Com sorte, dá para ganhar mais de 10 itens por boss.",
    "mudancas": [
     {
      "o": "Itens por boss",
      "antes": "1",
      "depois": "vários, podendo passar de 10"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Golpes novos que faltaram",
    "texto": "Alguns Pokémon que deviam ter recebido golpes novos ficaram sem eles. A correção foi anunciada para agora."
   },
   {
    "cat": "ajuste",
    "titulo": "Golpes em revisão",
    "texto": "Muitos golpes mudaram, e alguns ficaram estranhos ou fortes demais. Os ajustes vêm nos próximos dias."
   },
   {
    "cat": "ajuste",
    "titulo": "XP e loot de Sinnoh serão ajustados",
    "texto": "Algumas caças de Sinnoh estão com XP e loot errados para a posição delas e vão ser ajustadas.",
    "regioes": [
     "sinnoh"
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Atualização sem desligar o jogo",
    "texto": "Cada canal pode cair por 2 a 3 minutos durante a troca, sem manutenção com o jogo desligado."
   }
  ],
  "original": "Novidades e ajustes importantes\nRota automática VIP\nAgora você caça enquanto faz a rota. Você ganha XP das duas formas ao mesmo tempo: pela rota e pela caça.\n\nBoss Token muito melhor\n\n* Cada boss derrotado agora dá XP, de acordo com o nível do boss.\n* Cada boss pode dar vários itens, não só um. Dependendo da sua sorte, dá para ganhar mais de 10 itens por boss.\n\nAtaques novos que faltaram\nAlguns Pokémon que deviam ter recebido ataques novos ficaram sem eles. Vamos corrigir isso agora.\n\nAtaques em revisão\nMuitos ataques mudaram, e alguns ficaram estranhos ou fortes demais. Estamos acompanhando o feedback de vocês e vamos ajustar nos próximos dias.\n\nXP e loot de Sinnoh\nJá achamos algumas caças de Sinnoh com XP e loot errados para a posição delas, e vamos ajustar.\n\nSem desligar o jogo\nTudo isso entra sem fechar o jogo. Cada canal pode cair por 2 a 3 minutos durante a troca, mas não vai ter manutenção com o jogo desligado.\n",
  "impacto": null
 },
 {
  "id": "2026-12-22-1",
  "data": "2026-12-22",
  "titulo": "Sinnoh: 107 Pokémon na Pokédex, 93 caças, golpes novos e mudança no tipo Aço",
  "fonte": "Discord oficial do pokeAFK, 22/12 (anúncio da atualização para Sinnoh)",
  "resumo": "Sinnoh está no ar: 93 caças do Nv. 400 ao 500, 8 ginásios e a Liga com a Campeã Cynthia, 37 missões, 22 evoluções novas para Pokémon antigos, golpes e TMs novos. 321 Pokémon de Kanto, Johto e Hoenn também ganharam golpes por nível, seis golpes antigos mudaram, e golpes Fantasma e Sombrio passam a causar dano normal no tipo Aço.",
  "nota": "Números conferidos na Poképédia em 22/12. O ADM avisa que podem vir ajustes de equilíbrio nos próximos dias: vale esperar antes de investir pesado nos Pokémon e golpes novos. A tier list também mudou porque o site passou a contar os golpes que saem sem gastar a vez (Bullet Punch, Aqua Jet, Quick Attack) e parou de tratar chance de subir atributo como certeza (Metal Claw, Meteor Mash).",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Como chegar a Sinnoh",
    "texto": "Fale com o Noland, dono do Articuno, na porta da Fábrica de Batalha, e faça a missão 175, O recado de Arceus. Depois, siga as missões 180, 181, 182 e 183. No fim da 183, Sinnoh abre.",
    "mudancas": [
     {
      "o": "Nível do treinador",
      "depois": "Nv. 340"
     },
     {
      "o": "Fronteira",
      "depois": "os 7 Símbolos da Batalha da Fronteira"
     },
     {
      "o": "Missão pedida",
      "depois": "169, Gelo no cais"
     },
     {
      "o": "Outland",
      "depois": "os 4 ginásios (a Liga não é pedida)"
     }
    ],
    "regioes": [
     "sinnoh"
    ]
   },
   {
    "cat": "novo",
    "titulo": "Região de Sinnoh",
    "texto": "93 caças, do Nv. 400 ao 500, uma para cada Pokémon; 8 ginásios e a Liga de Sinnoh com a Campeã Cynthia; missões com a história da região. Lendários e míticos de Sinnoh não aparecem nas caças. A Semente de Arceus não corta a XP em Sinnoh, e as caças de lá não dão Boss Token. Dez caças ficam na água e pedem a roupa de Mergulhador.",
    "mudancas": [
     {
      "o": "Ginásios",
      "depois": "do Roark (Nv. 425) ao Volkner (Nv. 492)"
     },
     {
      "o": "Liga",
      "depois": "do Aaron (Nv. 484) à Cynthia (Nv. 500)"
     }
    ],
    "regioes": [
     "sinnoh"
    ]
   },
   {
    "cat": "novo",
    "titulo": "22 evoluções novas para Pokémon antigos",
    "tierList": true,
    "texto": "Magneton → Magnezone (Pedra do Trovão), Lickitung → Lickilicky (sabendo Rollout), Rhydon → Rhyperior (Protetor), Tangela → Tangrowth (sabendo AncientPower), Electabuzz → Electivire (Eletrizador), Magmar → Magmortar (Magmatizador), Eevee → Leafeon (Pedra da Folha) ou Glaceon (Pedra do Gelo), Togetic → Togekiss (Pedra Brilhante), Aipom → Ambipom (sabendo Double Hit), Yanma → Yanmega (sabendo AncientPower), Murkrow → Honchkrow e Misdreavus → Mismagius (Pedra do Crepúsculo), Gligar → Gliscor (Presa Afiada), Sneasel → Weavile (Garra Afiada), Piloswine → Mamoswine (sabendo AncientPower), Porygon2 → Porygon-Z (Disco Duvidoso), Kirlia macho → Gallade e Snorunt fêmea → Froslass (Pedra da Alvorada), Nosepass → Probopass (Pedra do Trovão), Roselia → Roserade (Pedra Brilhante), Dusclops → Dusknoir (Pano Ceifador).",
    "pokemon": [
     82,
     108,
     112,
     114,
     125,
     126,
     133,
     176,
     190,
     193,
     198,
     200,
     207,
     215,
     221,
     233,
     281,
     299,
     315,
     356,
     361
    ]
   },
   {
    "cat": "novo",
    "titulo": "Golpes novos e a Sinnoh TM Box",
    "tierList": true,
    "texto": "Golpes novos para Pokémon de todas as regiões. A Sinnoh TM Box dá 1 entre 40 TMs, com 2,5% de chance cada. Outros 52 TMs de Sinnoh já existem no jogo, mas a Poképédia diz que hoje nenhuma loja, caça, chefe ou missão dá esses.",
    "mudancas": [
     {
      "o": "Sinnoh TM Box nos chefes",
      "depois": "a partir do Nv. 300, de 3% a 4,5% por vitória"
     },
     {
      "o": "Sinnoh TM Box nas Ligas da Outland e de Sinnoh",
      "depois": "1% por vitória"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "321 Pokémon antigos ganharam golpes por nível",
    "tierList": true,
    "texto": "321 Pokémon de Kanto, Johto e Hoenn aprendem golpes novos subindo de nível, e nenhum perdeu golpe. Exemplos: Metagross aprende Bullet Punch (Nv. 32), Hammer Arm (45) e Zen Headbutt (62); Tyranitar, Payback (34), Stone Edge (54) e Fire, Ice e Thunder Fang (56); Dragonite, Aqua Tail (33), Dragon Rush (39) e Roost (56); Charizard, Fire Fang (28), Shadow Claw e Air Slash (37) e Flare Blitz (66). Quem já passou do nível relembra com a Escama Coração.",
    "pokemon": [
     376,
     248,
     149,
     6
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Whirlwind: alcance menor",
    "texto": "Alcança 3 passos, e não 6, e empurra o alvo 5 passos.",
    "mudancas": [
     {
      "o": "Alcance",
      "antes": "6 passos",
      "depois": "3 passos"
     },
     {
      "o": "Recarga",
      "antes": "6 s",
      "depois": "8 s"
     }
    ],
    "golpe": 18
   },
   {
    "cat": "ajuste",
    "titulo": "Endure: dura mais e recarrega antes",
    "texto": "Acaba depois de salvar o Pokémon uma vez. Contra treinadores e chefes e no PvP, só uma vez por batalha.",
    "mudancas": [
     {
      "o": "Duração",
      "antes": "1,5 s",
      "depois": "3 s"
     },
     {
      "o": "Recarga",
      "antes": "12 s",
      "depois": "6 s"
     }
    ],
    "golpe": 203
   },
   {
    "cat": "ajuste",
    "titulo": "Seed Bomb: área maior, recarga maior",
    "tierList": true,
    "texto": "Espalha sementes até 2 passos em volta do ponto mirado.",
    "mudancas": [
     {
      "o": "Área",
      "antes": "1 passo",
      "depois": "2 passos"
     },
     {
      "o": "Recarga",
      "antes": "4 s",
      "depois": "6 s"
     }
    ],
    "golpe": 402
   },
   {
    "cat": "ajuste",
    "titulo": "Discharge: área maior, recarga maior",
    "tierList": true,
    "texto": "Solta 8 raios de 3 passos em volta do Pokémon.",
    "mudancas": [
     {
      "o": "Área",
      "antes": "2 passos",
      "depois": "3 passos"
     },
     {
      "o": "Recarga",
      "antes": "5 s",
      "depois": "6 s"
     }
    ],
    "golpe": 435
   },
   {
    "cat": "buff",
    "titulo": "Leaf Storm: alcance maior",
    "tierList": true,
    "texto": "Alcança mais longe e vai alargando.",
    "mudancas": [
     {
      "o": "Alcance",
      "antes": "4 passos",
      "depois": "6 passos"
     }
    ],
    "golpe": 437
   },
   {
    "cat": "ajuste",
    "titulo": "Power Whip: agora acerta de longe",
    "tierList": true,
    "texto": "Acerta um alvo a até 3 passos, e não só de perto.",
    "mudancas": [
     {
      "o": "Alcance",
      "antes": "corpo a corpo",
      "depois": "3 passos"
     },
     {
      "o": "Recarga",
      "antes": "4 s",
      "depois": "5 s"
     },
     {
      "o": "Preparo",
      "antes": "0 s",
      "depois": "0,2 s"
     }
    ],
    "golpe": 438
   },
   {
    "cat": "novo",
    "titulo": "Reator de Sinnoh, Loja de Veilstone e Evolution Box",
    "texto": "Reator de Sinnoh: Boost até o +20. Também chegam a Loja de Veilstone e a Evolution Box.",
    "mudancas": [
     {
      "o": "Boost máximo no Reator de Sinnoh",
      "depois": "+20"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Bosses dão XP e lutas seguidas no automático",
    "texto": "Bosses: a vitória dá XP, e dá para fazer até 100 lutas seguidas no automático.",
    "mudancas": [
     {
      "o": "XP ao vencer um Boss",
      "antes": "não dava",
      "depois": "dá"
     },
     {
      "o": "Lutas seguidas no automático",
      "depois": "até 100"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Rota automática em várias regiões (VIP)",
    "texto": "Rota automática: escolha várias regiões de uma vez e pague uma vez só (VIP)."
   },
   {
    "cat": "nerf",
    "titulo": "Tipo Aço deixa de resistir a Fantasma e Sombrio",
    "tierList": true,
    "texto": "Tipo Aço: golpes Fantasma e Sombrio agora causam dano normal.",
    "mudancas": [
     {
      "o": "Golpe Fantasma em Pokémon de Aço",
      "antes": "0,5×",
      "depois": "1×"
     },
     {
      "o": "Golpe Sombrio em Pokémon de Aço",
      "antes": "0,5×",
      "depois": "1×"
     }
    ],
    "obs": "Quem tem Aço com Psíquico (Beldum, Metang, Metagross e Jirachi) passa a levar 2× de Fantasma e Sombrio. Os outros Aço passam de 0,5× para 1×."
   },
   {
    "cat": "ajuste",
    "titulo": "Evoluir com item pede confirmação",
    "texto": "Evoluir com item pede confirmação antes."
   },
   {
    "cat": "novo",
    "titulo": "Guia de Sinnoh na Poképédia",
    "texto": "Guia completo de Sinnoh na Poképédia."
   }
  ],
  "original": "🚨 Atualização para Sinnoh em andamento!\nComo chegar a Sinnoh\nFale com o Noland, dono do Articuno, na porta da Fábrica de Batalha, e faça a missão 175, O recado de Arceus. Para começar, você precisa de:\n\n* Treinador Nv. 340\n* Os 7 Símbolos da Batalha da Fronteira\n* A missão 169, Gelo no cais\n* Os 4 ginásios da Outland (a Liga não é pedida)\n\nDepois, siga as missões 180, 181, 182 e 183. No fim da 183, Sinnoh abre.\n\nSinnoh\n\n* 93 Pokémon novos\n* 8 ginásios e a Liga de Sinnoh, com a Campeã Cynthia\n* 36 missões com a história da região\n* 22 evoluções novas para Pokémon antigos, como Rhydon, Electabuzz, Magmar e Eevee\n* Mais de 85 golpes novos\n* Reator de Sinnoh: Boost até o +20\n* Loja de Veilstone e a Evolution Box\n* Sinnoh TM Box, com 40 TMs\n\nTambém nesta atualização\n\n* Bosses: a vitória dá XP, e dá para fazer até 100 lutas seguidas no automático\n* Rota automática: escolha várias regiões de uma vez e pague uma vez só (VIP)\n* Tipo Aço: golpes Fantasma e Sombrio agora causam dano normal\n* Evoluir com item pede confirmação antes\n* Guia completo de Sinnoh na Poképédia\n\n\n--- Segunda mensagem do ADM, 22/12 à tarde ---\nJá estamos de volta. 👍\n\nLentidão nesse inicio por conta do recalculo das caças offline.\n\n🚨 ATENÇÃO: Entraram muitos golpes novos, e ajustes de equilíbrio podem acontecer nos próximos dias. Leve isso em conta antes de investir pesado nos Pokémon e golpes novos de Sinnoh.\n\nPedimos desculpa pelo atraso!\n",
  "impactoMetodo": "Comparação dos dados da Poképédia de antes do anúncio com os de depois. Se outra mudança do jogo saiu junto, o efeito aparece somado.",
  "impacto": {
   "estimado": false,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 212,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 123,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 136,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 141,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 205,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 232,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 319,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 335,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 354,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 359,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 377,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 141,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 205,
     "crit": "farm",
     "antes": "C",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 262,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 302,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 319,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 354,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 20,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 38,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 110,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 162,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 168,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 313,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 24,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 110,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 162,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 168,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 200,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 211,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 277,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 279,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 88,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 167,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 276,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 314,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 37,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 109,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 140,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 167,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 193,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 204,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 261,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 395,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 398,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 442,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 445,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 477,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 483,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 484,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 486,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 487,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 488,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 493,
     "crit": "geral",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 395,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 442,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 445,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 477,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 483,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 484,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 485,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 486,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 487,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 493,
     "crit": "farm",
     "depois": "S",
     "sobe": false
    },
    {
     "dex": 9,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 146,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 217,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 243,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 249,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 380,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 381,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 389,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 392,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 405,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 409,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 419,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 448,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 450,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 452,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 460,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 461,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 462,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 464,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 466,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 470,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 472,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 473,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 475,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 480,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 481,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 482,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 485,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 490,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 491,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 492,
     "crit": "geral",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 217,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 243,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 245,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 249,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 385,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 389,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 392,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 398,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 405,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 409,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 426,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 437,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 448,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 450,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 452,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 454,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 461,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 462,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 463,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 464,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 467,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 470,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 472,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 473,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 475,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 480,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 481,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 482,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 488,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 490,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 491,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 492,
     "crit": "farm",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 3,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 36,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 68,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 76,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 82,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 103,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 112,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 125,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 127,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 154,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 169,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 171,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 181,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 196,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 208,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 229,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 297,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 306,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 348,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 350,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 368,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 372,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 375,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 378,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 391,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 397,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 400,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 408,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 411,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 423,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 424,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 426,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 428,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 429,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 430,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 432,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 435,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 437,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 444,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 446,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 454,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 455,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 463,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 465,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 467,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 468,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 469,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 471,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 474,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 476,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 478,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 479,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 489,
     "crit": "geral",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 45,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 68,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 76,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 85,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 99,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 103,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 127,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 134,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 135,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 169,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 181,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 214,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 254,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 286,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 297,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 330,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 335,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 348,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 350,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 357,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 365,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 367,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 388,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 391,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 394,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 400,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 411,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 416,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 419,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 421,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 423,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 424,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 428,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 429,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 430,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 432,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 435,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 444,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 446,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 455,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 457,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 460,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 465,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 466,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 468,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 469,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 471,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 474,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 476,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 478,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 479,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 489,
     "crit": "farm",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 2,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 5,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 44,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 64,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 67,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 81,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 91,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 101,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 121,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 180,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 222,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 264,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 272,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 275,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 288,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 304,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 358,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 387,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 388,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 390,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 393,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 394,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 396,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 402,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 404,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 407,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 410,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 413,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 414,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 416,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 417,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 418,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 421,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 422,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 425,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 427,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 434,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 436,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 438,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 441,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 443,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 449,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 451,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 457,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 458,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 459,
     "crit": "geral",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 2,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 5,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 26,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 40,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 47,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 51,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 70,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 153,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 156,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 180,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 189,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 216,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 247,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 253,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 272,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 275,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 308,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 315,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 327,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 337,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 338,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 358,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 364,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 387,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 390,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 393,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 397,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 402,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 404,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 407,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 408,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 410,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 413,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 414,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 417,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 418,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 422,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 425,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 427,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 431,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 434,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 436,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 438,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 441,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 443,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 449,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 451,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 453,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 456,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 458,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 459,
     "crit": "farm",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 25,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 39,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 69,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 100,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 118,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 179,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 238,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 258,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 281,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 285,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 363,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 399,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 401,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 403,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 406,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 412,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 415,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 420,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 431,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 433,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 439,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 440,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 447,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 453,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 456,
     "crit": "geral",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 25,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 27,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 29,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 39,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 52,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 72,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 100,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 102,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 177,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 218,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 281,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 285,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 287,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 296,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 339,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 363,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 396,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 399,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 401,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 403,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 406,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 412,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 415,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 420,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 433,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 439,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 440,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 447,
     "crit": "farm",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "Comparação dos dados da Poképédia de antes do anúncio com os de depois. Se outra mudança do jogo saiu junto, o efeito aparece somado."
  }
 },
 {
  "id": "2026-12-17-1",
  "data": "2026-12-17",
  "titulo": "Evento de Natal: Operação Snorlax, Copas de sábado e a volta do Boost Iniciante",
  "fonte": "Discord oficial do pokeAFK, 17/12 (anúncio do Evento de Natal)",
  "resumo": "Começa o Evento de Natal (17/12 a 26/12) com bônus de XP, raid do Snorlax de Natal, presentes escondidos, trilha, ovo do Snorlax de gorro, Árvore da Guilda e 30% de desconto na Loja de Diamantes. Todo sábado há seis Copas com R$ 200 para cada campeão, e o Boost Iniciante volta com a linha no Top 5% do servidor.",
  "nota": "O anúncio também conta que a troca do jogo para 2 máquinas, de madrugada, não deu certo: o jogo ficou online por 13 minutos e voltou para o servidor de antes. A troca será tentada de novo numa outra madrugada. O valor do bônus de XP do evento não foi informado.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Evento de Natal com bônus de XP",
    "texto": "Pessoal, o Natal chegou ao pokeAFK! E, igual fizemos na Ascensão, vamos dar bônus de XP durante o evento. Tem muita novidade e muita coisa para fazer."
   },
   {
    "cat": "novo",
    "titulo": "Raid do Snorlax de Natal (17/12 a 26/12)",
    "texto": "Raid do Snorlax de Natal: entre na fila e lute em grupo de 4, uma vitória por dia. O grupo junta gente de todos os canais, e a vida do Snorlax se ajusta à força do grupo.",
    "mudancas": [
     {
      "o": "Vitórias por dia na raid do Snorlax de Natal",
      "depois": "1, em grupo de 4"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "2 contratos por dia",
    "texto": "2 contratos por dia: captura, caça e raid, um diferente a cada dia."
   },
   {
    "cat": "novo",
    "titulo": "24 presentes escondidos",
    "texto": "24 presentes escondidos em Kanto, Johto e Hoenn, com dica de cada um. Cada dia libera 1 por região, com 10 AFK Balls. Achou os 8 de uma região? Ganha uma caixa e um boost."
   },
   {
    "cat": "novo",
    "titulo": "Trilha do Snorlax",
    "texto": "Trilha do Snorlax: cada dia completo avança a trilha, com prêmios."
   },
   {
    "cat": "novo",
    "titulo": "Ovo do Snorlax de Natal",
    "texto": "Ovo do Snorlax de Natal: quem completar 5 dias e achar todos os presentes leva o ovo. Ele choca um Snorlax de gorro, do nível 10 ao 50, com 1% de chance de shiny, e pode ser trocado e vendido.",
    "mudancas": [
     {
      "o": "Chance de shiny do Snorlax de gorro",
      "depois": "1%"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Missão da Nina (Viridian)",
    "texto": "Missão da Nina: ao lado do Centro Pokémon de Viridian, ajude a achar o saco do Delibird (a partir do nível 10)."
   },
   {
    "cat": "novo",
    "titulo": "Árvore da Guilda",
    "texto": "Árvore da Guilda: cada dia completo e cada presente achado viram enfeites na árvore da sua guilda. São 10 níveis, com prêmio para todo mundo que pendurou 5 enfeites ou mais."
   },
   {
    "cat": "novo",
    "titulo": "Loja de Pontos de Natal",
    "texto": "Loja de Pontos de Natal: Mini Papai Noel ao lado do nome, título, fundo e foto de perfil, aura de luzinhas e Ultra Balls."
   },
   {
    "cat": "ajuste",
    "titulo": "30% de desconto na Loja de Diamantes",
    "texto": "30% de desconto na Loja de Diamantes: boosts, AFK Balls, skins e mais, com 1 compra com desconto por tipo de produto.",
    "mudancas": [
     {
      "o": "Desconto na Loja de Diamantes",
      "depois": "30%, 1 compra por tipo de produto"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Skins de Natal: Grinch e Mamãe Noel",
    "texto": "Skins de Natal: Grinch e Mamãe Noel, a 20 💎 cada ou 35 💎 as duas, só durante o evento e suas para sempre.",
    "mudancas": [
     {
      "o": "Skin de Natal",
      "depois": "20 💎 cada ou 35 💎 as duas"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Seis Copas todo sábado, das 10h às 20h",
    "texto": "São Copas divertidas, competitivas, e algumas em que todo mundo pode jogar de igual para igual, mesmo quem começou hoje. Das 10h às 20h, uma de cada vez:\n10h, Copa Auto: seu time luta sozinho, todos no nível 100, e você nem precisa estar online.\n12h, Copa Aleatória: um time novo sorteado a cada luta, de Kanto, Johto e Hoenn, no nível 100 e com golpes sorteados.\n14h, Copa Draft: monte o time com cartas, escolhendo 1 Pokémon entre 3, seis vezes.\n16h, Copa sem limite: seu time, do jeito que ele é.\n18h, Copa Roleta: a cada rodada a roleta sorteia uma regra maluca para todos, como todo mundo explode, só Metrônomo ou chuva de meteoros.\n20h, Copa nível 100: seu time, com todos no nível 100.\nCampeão de cada Copa: R$ 200 no Pix (ou $40 em USDT fora do Brasil). Do 2º ao 20º lugar, de 100 a 5 diamantes. Inscrição: ₽500.000 por Copa.",
    "mudancas": [
     {
      "o": "Prêmio do campeão de cada Copa",
      "depois": "R$ 200 no Pix (ou $40 em USDT)"
     },
     {
      "o": "Inscrição por Copa",
      "depois": "₽500.000"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Boost Iniciante volta, agora pelo Top 5%",
    "texto": "+500% de XP de treinador e de Pokémon até alcançar o nível do Top 5% do servidor. Antes a linha era o ranking 500, que num jogo que não para de crescer ficava injusto. Agora é porcentagem: a linha sobe todo dia junto com o servidor e trava na hora da compra. O preço depende do nível: quanto mais perto da linha, mais barato. Uma compra por conta, a partir do nível 10.",
    "mudancas": [
     {
      "o": "Linha do Boost Iniciante",
      "antes": "ranking 500",
      "depois": "Top 5% do servidor"
     },
     {
      "o": "Bônus do Boost Iniciante",
      "depois": "+500% de XP de treinador e de Pokémon"
     }
    ]
   }
  ],
  "impacto": null
 },
 {
  "id": "2026-12-15-2",
  "data": "2026-12-15",
  "titulo": "Faixa do Sensei, modo sobrecarga contra o lag e passe mais fácil",
  "fonte": "Discord oficial do pokeAFK, 15/12 (comunicado da atualização)",
  "resumo": "Novo item Faixa do Sensei: o Pokémon acima do nível do treinador luta no nível dele nas caças, NPCs, ginásios, ligas e raids. Entra o modo sobrecarga contra o lag, cerca de 703 contas foram banidas, o passe ficou mais fácil e o Boost Iniciante saiu da loja.",
  "nota": "O comunicado também repete a rota automática grátis, a Rota em lista (VIP), o evento do Survival e o envio de diamantes restritos e itens vinculados entre Contas vinculadas, que estão nas notas da atualização do mesmo dia.",
  "dados": [],
  "itens": [
   {
    "cat": "ajuste",
    "titulo": "Mudança contra o lag",
    "texto": "Sabemos que os últimos dias foram difíceis. Nesta atualização entra mais uma mudança importante para diminuir o lag, enquanto seguimos trabalhando para rodar o jogo em várias máquinas."
   },
   {
    "cat": "novo",
    "titulo": "Modo sobrecarga: contas secundárias online só 5 min",
    "texto": "Também entra o modo sobrecarga: quando o servidor estiver muito cheio, as contas secundárias da mesma casa ficam online só 5 minutos e depois seguem caçando offline. A conta mais forte da sua casa continua normal. Ele liga e desliga sozinho.",
    "mudancas": [
     {
      "o": "Contas secundárias online com o servidor cheio",
      "depois": "5 minutos"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Caça offline: relatório com a devolução de XP e ₽",
    "texto": "Nos ultimos 3 dias de instabilidades, alguns jogadores relataram que a caça offline às vezes parava antes da hora. Consertamos esse problema, atingiu um grupo grande de jogadores e já foi corrigido. Todo mundo que foi atingido será reembolsado. Temos o registro de cada caça. Se foi o seu caso, vai chegar um relatório de caça offline com a devolução da experiência e do dinheiro do tempo perdido."
   },
   {
    "cat": "ajuste",
    "titulo": "Cerca de 703 contas banidas e banimento automático",
    "texto": "Hoje foram banidas cerca de 703 contas por multi-accounting, bot e uso indevido das regras do jogo. Também colocamos medidas para identificar e banir esse tipo de conta de forma automática. Não vamos dar detalhes, para não ajudar ninguém a tentar se esquivar.",
    "mudancas": [
     {
      "o": "Contas banidas hoje",
      "depois": "cerca de 703"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Faixa do Sensei: Pokémon luta no nível do treinador",
    "texto": "Um item pedido pela comunidade! O Pokémon que estiver com a Faixa do Sensei e tiver nível acima do seu treinador luta no nível do treinador, com os status desse nível (mantendo IVs, natureza e refino), sem star sign. Vale nas caças online e offline, pesca, NPCs, ginásios, ligas e raids. Não vale na ranqueada, nos duelos e na guerra de guildas. O Pokémon continua ganhando XP normalmente."
   },
   {
    "cat": "novo",
    "titulo": "Faixa do Sensei: missão, drops e loja de diamantes",
    "texto": "Como conseguir: • Missão \"Treinando na Victory Road\" (Nv. 196, depois da Liga de Johto, com o Mestre Haruo no Indigo Plateau de Johto). Ela dá 1 Faixa (vinculada) e um nível inteiro de XP para a faixa de level da quest. • Drops: cai nos mesmos lugares do Exp. Share, como bosses lendários, campeões, raids, Diamond/Gigantamax/Platinum Box, raid de guilda, Baú do Castelo e Altar da Estrela. • Loja de diamantes: por 50 diamantes.",
    "mudancas": [
     {
      "o": "Missão \"Treinando na Victory Road\"",
      "depois": "Nv. 196"
     },
     {
      "o": "Preço na loja de diamantes",
      "depois": "50 diamantes"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Todas as missões do passe podem ser feitas offline",
    "texto": "Todas as missões do passe agora podem ser feitas offline."
   },
   {
    "cat": "buff",
    "titulo": "Semanais de líderes: 10 e 12 vitórias, mesmo líder conta",
    "texto": "As semanais de líderes pedem 10 e 12 vitórias, e o mesmo líder conta de novo.",
    "mudancas": [
     {
      "o": "Vitórias nas semanais de líderes",
      "depois": "10 e 12"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Metas de captura de Johto e Hoenn ajustadas",
    "texto": "As metas de captura de Johto e Hoenn foram ajustadas ao ritmo real de cada região.",
    "regioes": [
     "Johto",
     "Hoenn"
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Boost Iniciante saiu da loja",
    "texto": "Como combinado, o Boost Iniciante saiu de venda. Ele ia ficar até o fim da Ascensão e ainda ficou um pouco mais. Quem já comprou continua com o boost até o fim normalmente."
   }
  ],
  "original": "📢 ATUALIZAÇÃO DE HOJE (15/12)\n\nBom dia, treinadores!\n\n Obrigado pela paciência com o lag\nSabemos que os últimos dias foram difíceis. Nesta atualização entra mais uma mudança importante para diminuir o lag, enquanto seguimos trabalhando para rodar o jogo em várias máquinas.\nTambém entra o modo sobrecarga: quando o servidor estiver muito cheio, as contas secundárias da mesma casa ficam online só 5 minutos e depois seguem caçando offline. A conta mais forte da sua casa continua normal. Ele liga e desliga sozinho.\n\nCaça offline: bug corrigido e reembolso\nNos ultimos 3 dias de instabilidades, alguns jogadores relataram que a caça offline às vezes parava antes da hora. Consertamos esse problema, atingiu um grupo grande de jogadores e já foi corrigido.\nTodo mundo que foi atingido será reembolsado. Temos o registro de cada caça. Se foi o seu caso, vai chegar um relatório de caça offline com a devolução da experiência e do dinheiro do tempo perdido.\n\nBanimentos\nHoje foram banidas cerca de 703 contas por multi-accounting, bot e uso indevido das regras do jogo.\nTambém colocamos medidas para identificar e banir esse tipo de conta de forma automática. Não vamos dar detalhes, para não ajudar ninguém a tentar se esquivar.\n\nNovo item: Faixa do Sensei\nUm item pedido pela comunidade! O Pokémon que estiver com a Faixa do Sensei e tiver nível acima do seu treinador luta no nível do treinador, com os status desse nível (mantendo IVs, natureza e refino), sem star sign.\nVale nas caças online e offline, pesca, NPCs, ginásios, ligas e raids. Não vale na ranqueada, nos duelos e na guerra de guildas. O Pokémon continua ganhando XP normalmente.\nComo conseguir:\n• Missão \"Treinando na Victory Road\" (Nv. 196, depois da Liga de Johto, com o Mestre Haruo no Indigo Plateau de Johto). Ela dá 1 Faixa (vinculada) e um nível inteiro de XP para a faixa de level da quest.\n• Drops: cai nos mesmos lugares do Exp. Share, como bosses lendários, campeões, raids, Diamond/Gigantamax/Platinum Box, raid de guilda, Baú do Castelo e Altar da Estrela.\n• Loja de diamantes: por 50 diamantes.\n\nRota automática grátis e Offline\nA rota automática a pé agora é grátis, sem cobrança nem na virada do dia. Qualquer um pode fazer a caça de NPC sem pagar nada.\nE chegou a Rota em lista (VIP): o servidor enfrenta os treinadores dos trechos pagos no dia, mais rápido e mesmo com o jogo fechado, com o mesmo XP da rota a pé.\nAssim o jogo fica mais dinâmico e ninguém precisa de script nem de vendedor de script para isso.\n\nEvento do Survival: toda sexta-feira\nA partir desta sexta, 18/12, toda sexta das 00:00 às 23:59 (Brasília). Jogue o Survival no Game Boy pelo botão Jogar o evento, com o Pokémon e a ficha que quiser.\nOs 30 maiores tempos do dia entram no ranking, um lugar por conta. Vale a partida começada até 23:59, mesmo que termine depois.\nPrêmios: do 1º ao 8º Diamond Box, do 9º ao 20º Platinum Box e do 21º ao 30º Gold Box, além de 5 a 30 AFK Balls. Tudo chega sozinho na bolsa no sábado às 05:00.\n\nPasse mais fácil\n• Todas as missões do passe agora podem ser feitas offline.\n• As semanais de líderes pedem 10 e 12 vitórias, e o mesmo líder conta de novo.\n• As metas de captura de Johto e Hoenn foram ajustadas ao ritmo real de cada região.\n\nBoost Iniciante saiu da loja\nComo combinado, o Boost Iniciante saiu de venda. Ele ia ficar até o fim da Ascensão e ainda ficou um pouco mais. Quem já comprou continua com o boost até o fim normalmente.\n\n• Contas vinculadas: o ENVIAR agora leva também diamantes restritos e itens vinculados para outra conta sua. Eles continuam restritos e vinculados lá.",
  "impacto": null
 },
 {
  "id": "2026-12-15-1",
  "data": "2026-12-15",
  "titulo": "Rota a pé grátis, evento Survival às sextas e envio em massa entre contas",
  "fonte": "Discord oficial do pokeAFK, 15/12 (notas da atualização)",
  "resumo": "A rota automática a pé ficou grátis e chegou a Rota em lista (VIP), que roda até com o jogo fechado. Toda sexta, a partir de 18/12, tem ranking do Survival com Boxes e AFK Balls. Ajudar no lendário da Invasão sobe o nível do treinador, e a caça offline perdida entre 11/12 e 14/12 foi devolvida.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Rota a pé grátis e Rota em lista (VIP)",
    "texto": "A rota automática a pé agora é grátis, sem cobrança nem na virada do dia. E chegou a Rota em lista (VIP): o servidor enfrenta os treinadores dos trechos pagos no dia, mais rápido que a pé, mesmo com o jogo fechado. Mesmo XP da rota a pé. Uma derrota pula o treinador; a lista para na 5ª.",
    "mudancas": [
     {
      "o": "Rota em lista: para na derrota",
      "depois": "5ª"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Evento do Survival toda sexta, a partir de 18/12",
    "texto": "Toda sexta, a partir de 18/12, das 00:00 às 23:59 (Brasília): jogue o Survival no Game Boy com o Pokémon e a ficha que quiser. Os 30 maiores tempos do dia ficam no ranking, um lugar por conta. Vale a partida começada até 23:59, mesmo que termine depois. Todo o top 30 ganha caixa e AFK Ball."
   },
   {
    "cat": "novo",
    "titulo": "Modo Evento: botão Jogar o evento no Game Boy",
    "texto": "Entre pelo botão Jogar o evento, no topo do Game Boy. A partida do evento é o modo Evento: o Difícil até os 35:00 e, daí em diante, a horda fica mais forte a cada minuto, sem limite de tempo.",
    "mudancas": [
     {
      "o": "Difícil até",
      "depois": "35:00"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Posição na hora e desempate do ranking do Survival",
    "texto": "Ao terminar, você vê na hora a sua posição; o jogo confere a partida antes de ela aparecer no ranking. No empate, vence quem derrotou mais chefes, depois quem causou mais dano."
   },
   {
    "cat": "novo",
    "titulo": "Prêmios do Survival: Boxes e 5 a 30 AFK Balls",
    "texto": "Prêmios como na raid lendária: do 1º ao 8º Diamond Box, do 9º ao 20º Platinum Box, do 21º ao 30º Gold Box, e de 5 a 30 AFK Balls (o 1º leva 30; os outros, pelo tempo comparado ao do 1º). Chegam sozinhos na bolsa no sábado às 05:00, depois de conferidas as partidas da virada."
   },
   {
    "cat": "novo",
    "titulo": "Treinador sobe de nível ao ajudar no lendário da Invasão",
    "texto": "Ajudou a derrotar o lendário da Invasão? Seu treinador sobe de nível na hora. Nível 60 ganha +5 níveis, nível 100 ganha +2, e do nível 220 para cima sempre +½ nível. Basta dar dano no chefe. O XP aparece em letras grandes no fim da Raid.",
    "mudancas": [
     {
      "o": "Nível 60",
      "depois": "+5 níveis"
     },
     {
      "o": "Nível 100",
      "depois": "+2 níveis"
     },
     {
      "o": "Nível 220 para cima",
      "depois": "+½ nível"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Contas vinculadas: enviar até 100 Pokémon de uma vez",
    "texto": "Em Contas vinculadas, toque em Selecionar vários, marque os Pokémon (ou use Marcar todos) e toque na conta de destino: vão até 100 num envio só. Os filtros agora ficam na coluna da esquerda: Shiny, Favoritos, IV, Tier, Nível, Tipo e Natureza.",
    "mudancas": [
     {
      "o": "Pokémon por envio",
      "depois": "até 100"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Limpar filtros e contagem na aba PC",
    "texto": "Com um filtro ligado, Limpar filtros aparece ao lado da busca, e a aba PC mostra quantos aparecem, como 12/60."
   },
   {
    "cat": "novo",
    "titulo": "Filtro por Natureza no PC e em Contas vinculadas",
    "texto": "Os filtros do PC ganharam a Natureza: escolha uma e veja só os Pokémon com ela. O filtro também está em Contas vinculadas, e Limpar filtros agora volta a ordem para Mais recentes."
   },
   {
    "cat": "novo",
    "titulo": "ENVIAR leva diamantes restritos e itens vinculados",
    "texto": "Em Contas vinculadas, o ENVIAR agora leva também os diamantes restritos e os itens vinculados para outra conta sua. Eles chegam do mesmo jeito que saíram: restritos valem só na LOJA DE DIAMANTES da outra conta, e itens vinculados continuam vinculados lá."
   },
   {
    "cat": "novo",
    "titulo": "Aba Restritos na aba Dinheiro",
    "texto": "Na aba Dinheiro, a nova aba Restritos envia diamantes restritos inteiros; a fração fica com você."
   },
   {
    "cat": "novo",
    "titulo": "Bolsa: card com cadeado para enviar só as vinculadas",
    "texto": "Na Bolsa, um item com unidades vinculadas ganha um segundo card, com o cadeado: ele envia só as vinculadas."
   },
   {
    "cat": "ajuste",
    "titulo": "Ovos, passes, Chave do Lar e Relógio não saem da conta",
    "texto": "Ovos, passes de região, a Chave do Lar e o Relógio da Ancoragem continuam sem sair da conta."
   },
   {
    "cat": "novo",
    "titulo": "Natureza mostra o que sobe e desce ao passar o mouse",
    "texto": "Passe o mouse (ou toque, no celular) no nome da natureza de um Pokémon e veja na hora o que ela sobe e desce, como \"Modest: +AT.E / −ATQ\". Vale no Mercado, PC, equipe, troca, ficha e nas outras telas. No card do Mercado, o status que sobe fica verde e o que desce, vermelho."
   },
   {
    "cat": "novo",
    "titulo": "Card Shiny da sessão lista os shinies da caça",
    "texto": "O card Shiny da Atividade da sessão ganhou um +. Ele abre a lista dos shinies que apareceram na caça, com quantos de cada e quantos você capturou. O resumo da caça offline mostra a mesma lista. Ideal na Outland, onde o shiny vem de qualquer espécie."
   },
   {
    "cat": "correcao",
    "titulo": "Totem das Almas mostra o número atual de derrotas",
    "texto": "A tarefa Derrote do Totem das Almas podia ficar parada no número da primeira vez que você escolheu a espécie, até recarregar a página. As derrotas sempre foram contadas pela Pokédex. Agora o totem mostra o número atual toda vez que você abre a janela ou escolhe uma espécie."
   },
   {
    "cat": "correcao",
    "titulo": "Caça offline parada de 11/12 a 14/12: tempo devolvido",
    "texto": "Entre 11/12 e 14/12, um erro nosso fez a caça offline de muita gente parar antes da hora. Quem perdeu caça recebe todo o tempo de volta, no ritmo da própria caça e com os boosts que estavam ativos: EXP e dinheiro. Os Pokémon do time também recebem a EXP."
   },
   {
    "cat": "correcao",
    "titulo": "Ditto transformado usa os 4 golpes no modo manual",
    "texto": "No modo manual, o Ditto transformado só usava o primeiro golpe que copiou, e as teclas 2, 3 e 4 diziam \"sem golpe\". Agora as quatro teclas usam os golpes copiados."
   },
   {
    "cat": "correcao",
    "titulo": "Boost de XP do Clã segue na Troca de Clã",
    "texto": "Ao usar a Troca de Clã, o Boost de XP do Clã que estiver ativo vai com você para o novo clã, com o tempo que falta. A 1 hora grátis ainda não pega também vai junto. As compras e a entrega do pedido do dia continuam contando no novo clã. Sair do clã do jeito normal ainda encerra o boost."
   },
   {
    "cat": "correcao",
    "titulo": "Caça offline não para mais com o servidor cheio",
    "texto": "Com o servidor cheio, a caça offline de muita gente parava sozinha antes da hora, sem o time ter caído. Agora ela segue até você voltar, com o servidor cheio ou não. Ainda para se o time cair de verdade ou no limite de 24 horas.",
    "mudancas": [
     {
      "o": "Limite da caça offline",
      "depois": "24 horas"
     }
    ]
   }
  ],
  "original": "🛠️ Notas da atualização — 15/12/2026\n✨ Novidades\n• A rota automática a pé agora é grátis, sem cobrança nem na virada do dia. E chegou a Rota em lista (VIP): o servidor enfrenta os treinadores dos trechos pagos no dia, mais rápido que a pé, mesmo com o jogo fechado. Mesmo XP da rota a pé. Uma derrota pula o treinador; a lista para na 5ª.\n• Toda sexta, a partir de 18/12, das 00:00 às 23:59 (Brasília): jogue o Survival no Game Boy com o Pokémon e a ficha que quiser. Os 30 maiores tempos do dia ficam no ranking, um lugar por conta. Vale a partida começada até 23:59, mesmo que termine depois. Todo o top 30 ganha caixa e AFK Ball.\n• Entre pelo botão Jogar o evento, no topo do Game Boy. A partida do evento é o modo Evento: o Difícil até os 35:00 e, daí em diante, a horda fica mais forte a cada minuto, sem limite de tempo.\n• Ao terminar, você vê na hora a sua posição; o jogo confere a partida antes de ela aparecer no ranking. No empate, vence quem derrotou mais chefes, depois quem causou mais dano.\n• Prêmios como na raid lendária: do 1º ao 8º Diamond Box, do 9º ao 20º Platinum Box, do 21º ao 30º Gold Box, e de 5 a 30 AFK Balls (o 1º leva 30; os outros, pelo tempo comparado ao do 1º). Chegam sozinhos na bolsa no sábado às 05:00, depois de conferidas as partidas da virada.\n• Ajudou a derrotar o lendário da Invasão? Seu treinador sobe de nível na hora. Nível 60 ganha +5 níveis, nível 100 ganha +2, e do nível 220 para cima sempre +½ nível. Basta dar dano no chefe. O XP aparece em letras grandes no fim da Raid.\n• Em Contas vinculadas, toque em Selecionar vários, marque os Pokémon (ou use Marcar todos) e toque na conta de destino: vão até 100 num envio só. Os filtros agora ficam na coluna da esquerda: Shiny, Favoritos, IV, Tier, Nível, Tipo e Natureza.\n• Com um filtro ligado, Limpar filtros aparece ao lado da busca, e a aba PC mostra quantos aparecem, como 12/60.\n• Os filtros do PC ganharam a Natureza: escolha uma e veja só os Pokémon com ela. O filtro também está em Contas vinculadas, e Limpar filtros agora volta a ordem para Mais recentes.\n• Em Contas vinculadas, o ENVIAR agora leva também os diamantes restritos e os itens vinculados para outra conta sua. Eles chegam do mesmo jeito que saíram: restritos valem só na LOJA DE DIAMANTES da outra conta, e itens vinculados continuam vinculados lá.\n• Na aba Dinheiro, a nova aba Restritos envia diamantes restritos inteiros; a fração fica com você.\n• Na Bolsa, um item com unidades vinculadas ganha um segundo card, com o cadeado: ele envia só as vinculadas.\n• Ovos, passes de região, a Chave do Lar e o Relógio da Ancoragem continuam sem sair da conta.\n• Passe o mouse (ou toque, no celular) no nome da natureza de um Pokémon e veja na hora o que ela sobe e desce, como \"Modest: +AT.E / −ATQ\". Vale no Mercado, PC, equipe, troca, ficha e nas outras telas. No card do Mercado, o status que sobe fica verde e o que desce, vermelho.\n• O card Shiny da Atividade da sessão ganhou um +. Ele abre a lista dos shinies que apareceram na caça, com quantos de cada e quantos você capturou. O resumo da caça offline mostra a mesma lista. Ideal na Outland, onde o shiny vem de qualquer espécie.\n✅ Correções\n• A tarefa Derrote do Totem das Almas podia ficar parada no número da primeira vez que você escolheu a espécie, até recarregar a página. As derrotas sempre foram contadas pela Pokédex. Agora o totem mostra o número atual toda vez que você abre a janela ou escolhe uma espécie.\n• Entre 11/12 e 14/12, um erro nosso fez a caça offline de muita gente parar antes da hora. Quem perdeu caça recebe todo o tempo de volta, no ritmo da própria caça e com os boosts que estavam ativos: EXP e dinheiro. Os Pokémon do time também recebem a EXP.\n• No modo manual, o Ditto transformado só usava o primeiro golpe que copiou, e as teclas 2, 3 e 4 diziam \"sem golpe\". Agora as quatro teclas usam os golpes copiados.\n• Ao usar a Troca de Clã, o Boost de XP do Clã que estiver ativo vai com você para o novo clã, com o tempo que falta. A 1 hora grátis ainda não pega também vai junto. As compras e a entrega do pedido do dia continuam contando no novo clã. Sair do clã do jeito normal ainda encerra o boost.\n• Com o servidor cheio, a caça offline de muita gente parava sozinha antes da hora, sem o time ter caído. Agora ela segue até você voltar, com o servidor cheio ou não. Ainda para se o time cair de verdade ou no limite de 24 horas.",
  "impacto": null
 },
 {
  "id": "2026-12-11-0511",
  "data": "2026-12-11",
  "titulo": "Outland: Antídoto e Antigelo, PokéPédia de chefes, ajuste de XP e correções",
  "fonte": "#patch-notes do pokeAFK, 11/12 às 05:11",
  "resumo": "A Outland agora vende Antídoto e Antigelo por ₽50, a PokéPédia ganhou páginas de chefes de castelos, e o Líder de Clã tem histórico de defesas. Acima do nível 225, a XP do Pokémon iguala a do treinador. Correções na Ranqueada e no mapa da Outland.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Outland vende Antídoto e Antigelo por ₽50",
    "texto": "Os balcões da Outland vendem o Antídoto (veneno) e o Antigelo (congelamento), ₽50 cada. Ligue em AUTOMAÇÕES > Itens da Outland e o AUTO usa sozinho, como o Antiparalisante e o Antiqueimadura.",
    "mudancas": [
     {
      "o": "Preço do Antídoto e Antigelo",
      "depois": "₽50"
     }
    ],
    "regioes": [
     "Outland"
    ]
   },
   {
    "cat": "novo",
    "titulo": "PokéPédia com páginas de chefes de castelos",
    "texto": "A POKÉPÉDIA ganhou a página de cada chefe dos castelos: Butterfree Rosa, Squirtle Squad, Crystal Onix, Sparky, Jigglypuff Pop, Nidoking Pinkan, Sudowoodo Dourado e Growlithe Cop."
   },
   {
    "cat": "novo",
    "titulo": "Páginas mostram castelo, tipo, status, golpes, TMs",
    "texto": "Cada página mostra o castelo de onde ele vem, o tipo, a força, os status, as fraquezas e resistências, os golpes e os TMs, e como conseguir."
   },
   {
    "cat": "novo",
    "titulo": "Chefes aparecem na página da espécie e na busca",
    "texto": "Eles também aparecem na página da espécie, como variante rara, na lista de Pokémon e na busca. No guia da Guerra de guildas, cada nome da tabela de chefes abre a página dele."
   },
   {
    "cat": "novo",
    "titulo": "Líderes de Clã: histórico de defesas e replay",
    "texto": "Em Líderes de Clã, abra o seu clã e veja DEFESAS DO LÍDER: cada desafio dos últimos 7 dias, quem desafiou, o poder dos dois times e o resultado. Toque em Assistir para rever a luta com pausa, 2× e 4×."
   },
   {
    "cat": "novo",
    "titulo": "Líder e desafiante podem rever lutas",
    "texto": "O líder vê como defendeu, o desafiante revê a própria luta e todos do clã podem assistir."
   },
   {
    "cat": "ajuste",
    "titulo": "XP de Pokémon igual à do treinador acima do nível 225",
    "tierList": true,
    "texto": "Acima do nível 225, cada nível do Pokémon pede a mesma XP que o mesmo nível do treinador. Como o treinador ganha 10% a mais de XP, ele fica sempre um pouco à frente do time.",
    "mudancas": [
     {
      "o": "XP necessária por nível do Pokémon acima do nível 225",
      "depois": "mesma XP que o treinador no mesmo nível"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Nenhum Pokémon perdeu nível ou XP",
    "texto": "Ninguém perdeu nada: todo Pokémon ficou no mesmo nível, com a barra de XP no mesmo ponto."
   },
   {
    "cat": "ajuste",
    "titulo": "XP guardada permanece",
    "texto": "Quem estava parado no nível do treinador com XP guardada continua com os mesmos níveis guardados."
   },
   {
    "cat": "correcao",
    "titulo": "Busca na Ranqueada não congela mais o canal",
    "texto": "O LUTAR AGORA da Ranqueada não congela mais o canal: a busca do adversário ficou instantânea, com as mesmas regras de pareamento."
   },
   {
    "cat": "correcao",
    "titulo": "Antes a busca parava o canal por segundos",
    "texto": "Antes, a busca olhava o ELO de toda a fila de uma vez e podia parar o canal por vários segundos."
   },
   {
    "cat": "correcao",
    "titulo": "Pareamento continua o mesmo",
    "texto": "Quem você enfrenta continua o mesmo: o ELO mais perto, dentro da faixa, como sempre."
   },
   {
    "cat": "correcao",
    "titulo": "Outland: paredes visíveis e obstáculos reais",
    "texto": "Na Outland, não tem mais chão com cara de livre que trava o passo: onde é parede, agora aparece um arbusto ou uma pedra, como ao lado das estradas do Leste e do Sul e nos cantos do Bosque. E as árvores e pedras soltas no meio das caças agora são paredes de verdade.",
    "regioes": [
     "Outland"
    ]
   }
  ],
  "original": "@everyone Saiu atualização nova no pokeAFK! · New pokeAFK update!\n🛠️ **Notas da atualização — 11/12/2026**\n✨ **Novidades**\n• Os balcões da Outland vendem o Antídoto (veneno) e o Antigelo (congelamento), ₽50 cada. Ligue em AUTOMAÇÕES > Itens da Outland e o AUTO usa sozinho, como o Antiparalisante e o Antiqueimadura.\n• A POKÉPÉDIA ganhou a página de cada chefe dos castelos: Butterfree Rosa, Squirtle Squad, Crystal Onix, Sparky, Jigglypuff Pop, Nidoking Pinkan, Sudowoodo Dourado e Growlithe Cop.\n• Cada página mostra o castelo de onde ele vem, o tipo, a força, os status, as fraquezas e resistências, os golpes e os TMs, e como conseguir.\n• Eles também aparecem na página da espécie, como variante rara, na lista de Pokémon e na busca. No guia da Guerra de guildas, cada nome da tabela de chefes abre a página dele.\n• Em Líderes de Clã, abra o seu clã e veja DEFESAS DO LÍDER: cada desafio dos últimos 7 dias, quem desafiou, o poder dos dois times e o resultado. Toque em Assistir para rever a luta com pausa, 2× e 4×.\n• O líder vê como defendeu, o desafiante revê a própria luta e todos do clã podem assistir.\n🔧 **Ajustes**\n• Acima do nível 225, cada nível do Pokémon pede a mesma XP que o mesmo nível do treinador. Como o treinador ganha 10% a mais de XP, ele fica sempre um pouco à frente do time.\n• Ninguém perdeu nada: todo Pokémon ficou no mesmo nível, com a barra de XP no mesmo ponto.\n• Quem estava parado no nível do treinador com XP guardada continua com os mesmos níveis guardados.\n✅ **Correções**\n• O LUTAR AGORA da Ranqueada não congela mais o canal: a busca do adversário ficou instantânea, com as mesmas regras de pareamento.\n• Antes, a busca olhava o ELO de toda a fila de uma vez e podia parar o canal por vários segundos.\n• Quem você enfrenta continua o mesmo: o ELO mais perto, dentro da faixa, como sempre.\n• Na Outland, não tem mais chão com cara de livre que trava o passo: onde é parede, agora aparece um arbusto ou uma pedra, como ao lado das estradas do Leste e do Sul e nos cantos do Bosque. E as árvores e pedras soltas no meio das caças agora são paredes de verdade.",
  "impacto": {
   "calculado": false,
   "motivo": "Em 3 dias os números da Poképédia não mudaram com este patch, então não dá para medir quem mudou de tier."
  }
 },
 {
  "id": "2026-12-09",
  "data": "2026-12-09",
  "titulo": "Star Sign mais barato e +25% de dinheiro",
  "fonte": "#anuncios do pokeAFK, Max, 09/12 às 06:21",
  "nota": "O título do anúncio diz 8/12, mas ele saiu em 09/12. O +25% já está no código do jogo lido em 10/12 e entra na chance de cada item de venda (até 100%).",
  "resumo": "Star Sign mais acessível: mais dinheiro nas caças das regiões altas, Star Sign ★1 quatro vezes mais barato e Passe de Batalha.",
  "dados": [],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Dinheiro das caças +25%",
    "tierList": true,
    "texto": "Caças de Hoenn, Frontier e Outland pagam 25% a mais no dinheiro dos drops.",
    "mudancas": [
     {
      "o": "₽ dos drops",
      "antes": "100%",
      "depois": "125%"
     }
    ],
    "regioes": [
     "Hoenn",
     "Frontier",
     "Outland"
    ]
   },
   {
    "cat": "buff",
    "titulo": "Star Sign ★1 mais barato",
    "texto": "Quem já pagou o preço antigo recebe a diferença de volta.",
    "mudancas": [
     {
      "o": "Star Sign ★1",
      "antes": "₽ 200 mi",
      "depois": "₽ 50 mi"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "XP do clã mais barato",
    "texto": "O XP do clã ficou 30% mais barato no NPC do clã.",
    "mudancas": [
     {
      "o": "Preço do XP do clã",
      "antes": "100%",
      "depois": "70%"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Curva de XP do 340 ao 500",
    "texto": "Subir do nível 340 ao 500 ficou mais suave."
   },
   {
    "cat": "ajuste",
    "titulo": "Saída de clã",
    "texto": "Trocar de clã na hora custa ₽ 5 mi, ou sai de graça esperando 3 dias. Uma troca paga por dia."
   },
   {
    "cat": "novo",
    "titulo": "Passe de Batalha, Temporada 1",
    "texto": "Missões diárias e semanais, prêmios novos e o Passe Pioneiro."
   },
   {
    "cat": "novo",
    "titulo": "Poképédia atualizada",
    "texto": "Agora com informação de clã, moveset e mais."
   },
   {
    "cat": "novo",
    "titulo": "Evento para iniciantes",
    "texto": "Começa em 10/12, com novidades para quem está começando."
   }
  ],
  "original": "📢 Atualização e Manutenção de hoje (8/12)\n\nStar sign mais acessível. A gente percebeu que as mecânicas da Outland ficaram caras demais, e que os jogadores do topo estavam tendo que gastar muito com gemas só para juntar o dinheiro de que precisam. Não é isso que a gente quer. Por isso:\n\nCaças de Hoenn, Frontier e Outland: +25% no dinheiro dos drops.\nStar Sign ★1: de ₽ 200 milhões para ₽ 50 milhões. Quem já pagou o preço antigo recebe a diferença de volta, e fica como se tivesse pago ₽ 50 milhões.\nXP do clã: 30% mais barato no NPC do clã.\nSaída de clã: ₽ 5 milhões para trocar na hora, ou de graça esperando 3 dias. Uma troca paga por dia.\n\nO Star Sign é uma parte muito importante para seguir no jogo. Queremos que mais gente consiga fazer, e diminuir a barreira de pay to win.\n\nTambém nesta atualização:\nPasse de Batalha, Temporada 1: missões diárias e semanais, prêmios novos e o Passe Pioneiro.\nCurva de XP do 340 ao 500 mais suave.\nAtualização com informação de clã, moveset e muito mais na Pokepedia.\n\n🚨 Novatos: vamos começar um esforço para ajudar quem está começando a evoluir mais rápido e chegar perto dos jogadores mais fortes.\n\nAmanhã começa o nosso evento, e ele vai ser diferente dos outros: com novidades para os iniciantes. Fiquem ligados! 🔥",
  "reverter": [
   {
    "op": "bonusVenda",
    "regioes": [
     "hoenn",
     "frontier",
     "outland"
    ],
    "valor": 1
   }
  ],
  "impactoMetodo": "Medido com a regra de loot do jogo: o +25% está no código do jogo (bônus de venda por região, aplicado na chance dos itens de venda). O \"antes\" tira esse bônus.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 355,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 316,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "Medido com a regra de loot do jogo: o +25% está no código do jogo (bônus de venda por região, aplicado na chance dos itens de venda). O \"antes\" tira esse bônus."
  }
 },
 {
  "id": "2026-12-08",
  "data": "2026-12-08",
  "titulo": "Star Sign, Semente de Arceus e Discharge",
  "fonte": "#anuncios do pokeAFK, 08/12",
  "resumo": "Star Sign, Altar da Estrela e Semente de Arceus chegam à Outland. O Thunder ficou mais rápido e os Pokémon de Choque ganham o Discharge.",
  "nota": "O Discharge e o Thunder novo já estavam no dados.js extraído da Poképédia em 08/12, então a tier list já considera esse patch.",
  "dados": [],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Discharge, golpe novo de Choque",
    "tierList": true,
    "texto": "Um choque em volta de quem usa, que pega todos num círculo de 2 casas. Quem já passou do nível pode reaprender com uma Escama Coração.",
    "mudancas": [
     {
      "o": "Poder",
      "depois": "80"
     },
     {
      "o": "Paralisia",
      "depois": "30%"
     },
     {
      "o": "Recarga",
      "depois": "5 s"
     }
    ],
    "pokemon": [
     135,
     82,
     181,
     26,
     310,
     125,
     243
    ],
    "golpe": 435,
    "obs": "Jolteon, Magneton, Ampharos e Raichu aprendem até o nível 40; Manectric no 36, Electabuzz no 34, Raikou no 54, e os outros de Choque também.",
    "golpeNovo": true
   },
   {
    "cat": "buff",
    "titulo": "Thunder cai quase na hora",
    "tierList": true,
    "texto": "O Thunder agora cai 0,3 segundo depois de marcar o quadrado no chão.",
    "mudancas": [
     {
      "o": "Tempo até cair",
      "depois": "0,3 s"
     }
    ],
    "golpe": 87
   },
   {
    "cat": "buff",
    "titulo": "Itens X de Celadon voltaram",
    "texto": "Ataque, Defesa, Ataque Esp., Defesa Esp. e Velocidade voltam a funcionar em Kanto, Johto e Hoenn, no PvP, na raid e na guerra. Na Outland e na Fronteira só vale o X Total, e só nas caças. Os dois nunca somam."
   },
   {
    "cat": "buff",
    "titulo": "Mais XP por abate na Fronteira",
    "texto": "A faixa mais difícil chega ao pico com menos abates. O teto de XP por hora não mudou.",
    "mudancas": [
     {
      "o": "Faixa 300",
      "depois": "3.000"
     },
     {
      "o": "Faixa 320",
      "depois": "2.850"
     },
     {
      "o": "Faixa 340",
      "depois": "2.700"
     },
     {
      "o": "Faixa 360",
      "depois": "2.575"
     },
     {
      "o": "Faixa 380",
      "depois": "2.450"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Semente de Arceus corta o XP fora da Outland",
    "texto": "Um Pokémon com a semente ganha só 10% de XP fora da Outland. Na Outland, ganha tudo. Antes de confirmar, a janela avisa do corte.",
    "mudancas": [
     {
      "o": "XP fora da Outland",
      "antes": "100%",
      "depois": "10%"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Sem bônus de Treinador experiente",
    "texto": "Um Pokémon tocado por Arceus não recebe o bônus: um treinador alto não sobe ele mais rápido."
   },
   {
    "cat": "nerf",
    "titulo": "Treinador acima do 300 pede mais XP",
    "texto": "O treinador continua subindo em qualquer lugar, mas cada nível acima do 300 pede mais XP."
   },
   {
    "cat": "ajuste",
    "titulo": "Estrela cadente direto com o Jirachi",
    "texto": "Sai no cume do Monte Sombrio, a partir do nível 240, sem fazer O santuário das estrelas antes. A Inscrição na Batalha da Fronteira agora aparece como nível 275."
   },
   {
    "cat": "ajuste",
    "titulo": "Altar com mais confirmações",
    "texto": "O Altar avisa que cada oferenda queima os Pokémon e o ₽ para sempre. ×10, ×50 e ×200 pedem confirmação, e o Repetir nunca pega Tier 1 nem acima do nível 100."
   },
   {
    "cat": "ajuste",
    "titulo": "Filtro de IV total no celular",
    "texto": "O Mercado pelo celular ganhou a faixa de IV total (0 a 186), que antes só aparecia no computador."
   },
   {
    "cat": "ajuste",
    "titulo": "Troca para conta vinculada",
    "texto": "Depois de 24h, o Pokémon recebido numa troca pode ir para uma conta vinculada. A trava de 72h vai junto."
   },
   {
    "cat": "novo",
    "titulo": "Altar Star Sign",
    "texto": "No cume do Monte Sombrio (treinador nv. 200), eleva um Pokémon do Star Sign 1 ao 5 sacrificando dois iguais a ele. Custa gold, Poeira Estelar e, do 3 em diante, Pedaço de Estrela.",
    "mudancas": [
     {
      "o": "★1",
      "depois": "+10%"
     },
     {
      "o": "★2",
      "depois": "+25%"
     },
     {
      "o": "★3",
      "depois": "+45%"
     },
     {
      "o": "★4",
      "depois": "+70%"
     },
     {
      "o": "★5",
      "depois": "+100%"
     }
    ],
    "obs": "Os atributos extras do Star Sign não entram no cálculo da tier list."
   },
   {
    "cat": "novo",
    "titulo": "Altar da Estrela",
    "texto": "No Santuário das Estrelas, sacrifique Pokémon e ₽ em troca de Nuggets, Pérolas Grandes, Pedaços de Estrela ou um raro. Os raros maiores têm barra de garantia, e o Repetir faz até 200 oferendas."
   },
   {
    "cat": "novo",
    "titulo": "Missão da Semente de Arceus",
    "texto": "Fale com sua mãe em Pallet Town. Ao concluir, você recebe a Semente de Arceus e o Passe de Outland."
   },
   {
    "cat": "novo",
    "titulo": "Quadro de Tarefas",
    "texto": "No Centro de Instrução, quatro Pokémon da Outland por dia. Cada tarefa vale 25 pontos, que compram a Outland Box."
   },
   {
    "cat": "novo",
    "titulo": "AUTO com itens e ordem de golpes",
    "texto": "A partir do nível 300, escolha os Itens X para renovar e a ordem dos golpes na Outland e na Fronteira. Ataques básicos não gastam PP."
   },
   {
    "cat": "novo",
    "titulo": "Loot favoritado",
    "texto": "Favorite loot na bolsa com a estrela. O Poké Mart ganhou três vendas de uma vez: loot, pedras e loot favoritado."
   },
   {
    "cat": "correcao",
    "titulo": "Relógio da Ancoragem",
    "texto": "Em inglês e outras línguas, abrir o relógio podia congelar o jogo. Agora abre na hora."
   },
   {
    "cat": "correcao",
    "titulo": "Treinadores da Outland com missão",
    "texto": "Eles abriam a missão em vez da batalha. Agora lutam, e a rota comprada passa por eles."
   },
   {
    "cat": "correcao",
    "titulo": "Reviver automático",
    "texto": "O Pokémon escolhido volta à luta toda vez que desmaia. Desde domingo, ele ficava caído."
   }
  ],
  "original": "🛠️ Notas da atualização — 08/12/2026\n✨ Novidades\n• No Centro de Instrução, o Quadro de Tarefas mostra todo dia quatro Pokémon da Outland: um mais fraco e três do seu nível. Derrote, capture ou leve Pokémon: cada tarefa vale 25 pontos, que compram a Outland Box. Dá para trocar as tarefas uma vez por dia.\n• No cume do Monte Sombrio, na Outland, o Altar Star Sign (treinador Nv. 200) eleva um Pokémon do Star Sign 1 ao 5. Ele ganha atributos e uma aura que cresce a cada nível.\n• Para subir, sacrifique dois Pokémon exatamente iguais a ele (evolução não conta), com IV igual ou maior e o mesmo nível de Star Sign. Para um shiny, os dois também precisam ser shiny.\n• Cada nível soma ao multiplicador de atributos: +10%, +25%, +45%, +70% e +100% no Star Sign 5. Um shiny com Star Sign 1 fica com ×1,6.\n• Cada etapa custa gold, Poeira Estelar e, do Star Sign 3 em diante, Pedaço de Estrela. O Star Sign vai junto com o Pokémon na troca e no mercado e aparece no PC, na ficha e no perfil.\n• No Santuário das Estrelas, a Guardiã da Cratera leva você até a cratera onde a estrela caiu. No Altar da Estrela, você sacrifica Pokémon do PC junto com ₽, e toda oferenda volta com um prêmio.\n• Cada oferenda leva pelo menos um Pokémon e volta com Nuggets, Pérolas Grandes ou Pedaços de Estrela, às vezes mais do que você pôs. E pode sair um raro: Escama Coração, AFK Balls, Doce Dourado, Boss Token, Incubadora Rápida, TM Box, Exp. Share, Ovo Raro ou Shiny Egg.\n• Os raros maiores têm garantia: a barra de cada um enche com o peso oferecido e, ao chegar em 100%, o prêmio sai com certeza. A barra zera quando o prêmio dela sai. O botão Repetir faz até 200 oferendas de uma vez.\n• A missão já está aberta. Fale com sua mãe em Pallet Town. Ao concluir a missão, você recebe a Semente de Arceus e o Passe de Outland.\n• A partir do nível 300, o AUTO mostra os itens disponíveis para o Pokémon que está caçando. Marque os Itens X que quiser renovar em qualquer região e escolha a ordem dos golpes de cada Pokémon elegível na Outland ou na Frontier.\n• Depois que a ordem começa a ser usada, as edições valem na próxima caça. Ataques básicos não gastam PP.\n• Na BOLSA, clique na estrela de um loot para favoritá-lo. O VENDER LOOT do Poké Mart deixa os favoritos na bolsa, e um novo botão, LOOT FAVORITADO, vende só eles, com a mesma confirmação de lista e preço.\n• No Poké Mart agora são três vendas de uma vez: LOOT NA BOLSA, PEDRAS NA BOLSA e LOOT FAVORITADO.\n• Bolas, poções, Reviver, pedras, itens vinculados e o que uma missão ativa pede continuam fora de todas as vendas de uma vez.\n🔧 Ajustes\n• Os itens X de Celadon (Ataque, Defesa, Ataque Esp., Defesa Esp. e Velocidade) voltam a funcionar em Kanto, Johto e Hoenn, no PvP, na raid e na guerra. Na Outland e na Batalha da Fronteira só vale o X Total, vendido nos balcões de lá, e só nas caças. Os dois nunca somam.\n• O Thunder agora cai 0,3 segundo depois de marcar o quadrado no chão, quase na hora. E chega o Discharge: um choque em volta de quem usa, que pega todos num círculo de 2 casas.\n• Discharge tem 80 de poder, 30% de chance de paralisar e recarga de 5 segundos. Jolteon, Magneton, Ampharos e Raichu aprendem no nível 40 ou antes; Manectric no 36, Electabuzz no 34, Raikou no 54, e os outros Pokémon de Choque também. Quem já passou do nível pode reaprender com uma Escama Coração.\n• A Estrela cadente agora sai direto com o Jirachi, no cume do Monte Sombrio, a partir do nível 240, sem fazer O santuário das estrelas antes. Ao terminar, o altar e o caldeirão da Vigia das Estrelas abrem. A Inscrição na Batalha da Fronteira agora aparece como nível 275.\n• Um Pokémon com a Semente de Arceus foi tocado por Deus, e as regiões comuns não são mais para ele: fora da Outland ele ganha só 10% de XP. Na Outland, ganha tudo. Pokémon sem semente não muda.\n• Ao usar a semente, Arceus aparece e ilumina o Pokémon. Antes de confirmar, a janela avisa do corte.\n• O treinador continua subindo em qualquer lugar. Acima do nível 300, cada nível de treinador pede mais XP.\n• Um Pokémon tocado por Arceus não recebe o bônus de Treinador experiente: um treinador alto não sobe ele mais rápido.\n• O Altar agora avisa que cada oferenda queima os Pokémon e o ₽ para sempre. Os botões ×10, ×50 e ×200 pedem confirmação mostrando quantos Pokémon saem do PC, e o Repetir nunca pega um Pokémon Tier 1 nem acima do nível 100.\n• Na Batalha da Fronteira, a faixa mais difícil dá mais XP por abate e chega no pico com menos abates: 3.000 na 300, 2.850 na 320, 2.700 na 340, 2.575 na 360 e 2.450 na 380. O teto de XP por hora não mudou, e na mesma faixa todas as caças pagam igual.\n• No Mercado pelo celular, o menu lateral agora também tem a faixa IV total, em FAIXAS, entre Nível e Preço. Escreva o IV mínimo e o máximo que quer ver, de 0 a 186, e a lista mostra só esses Pokémon.\n• Antes essa faixa só aparecia no computador. A Classe de IV, de T1 a T5, continua lá para quem prefere filtrar por Tier.\n• O Pokémon recebido numa troca entre jogadores agora pode ir para uma das suas contas vinculadas depois das primeiras 24h, para você caçar com ele lá. A trava de 72h vai junto: até o fim dela, ele continua sem poder ser trocado nem anunciado no Mercado (RMT), em qualquer conta.\n✅ Correções\n• Em inglês e nas outras línguas, abrir o Relógio da Ancoragem pela bolsa ou pela placa do salão da Outland podia congelar o jogo até fechar a janela, mais ainda em contas com muitas caças liberadas. Agora a janela abre na hora e o jogo continua normal.\n• Alguns treinadores da Outland que também têm missão abriam a janela da missão em vez da batalha, mesmo com a missão bloqueada pelo nível ou já feita. Agora eles lutam, e a rota comprada passa por eles. A janela da missão só aparece quando ela está pronta para pegar ou em andamento.\n• Com o Reviver automático ligado, o Pokémon que você escolheu volta à luta toda vez que desmaia, mesmo que caia de novo sem derrubar ninguém. Desde domingo ele ficava caído e o próximo do time lutava no lugar.",
  "reverter": [
   {
    "op": "esquece",
    "golpes": [
     435
    ]
   }
  ],
  "impactoMetodo": "Medido com as versões reais dos dados: de 05/12 para 08/12, a única mudança de golpe ou de Pokémon foi a entrada do Discharge. O Thunder mais rápido não entra porque a tier list não usa o tempo até o golpe cair.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 243,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 82,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 171,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 135,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 330,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 81,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 101,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 180,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 26,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 101,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 25,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 100,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 309,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 100,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 146,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 157,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 254,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 99,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 127,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 5,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 89,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 159,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 198,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 200,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 37,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 300,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 339,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 316,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "Medido com as versões reais dos dados: de 05/12 para 08/12, a única mudança de golpe ou de Pokémon foi a entrada do Discharge. O Thunder mais rápido não entra porque a tier list não usa o tempo até o golpe cair."
  }
 },
 {
  "id": "2026-12-04",
  "data": "2026-12-04",
  "titulo": "Psychic em círculo e Aerodactyl mais fácil",
  "fonte": "#anuncios do pokeAFK, 04/12",
  "resumo": "O Psychic vira um círculo de 3 casas com 6 s de recarga, o Cassino fica só com giros grátis e a captura do Aerodactyl fica bem mais leve.",
  "nota": "Esta cópia não trouxe a hora de publicação.",
  "dados": [],
  "reverter": [
   {
    "op": "golpe",
    "campos": {
     "cd": 5,
     "shape": "beam"
    },
    "id": 94
   }
  ],
  "impactoMetodo": "O \"antes\" usa o Psychic da versão real dos dados de 02/12 (recarga 5 s, feixe). Comparando com a versão de 05/12, o Psychic foi a única mudança de golpe ou de Pokémon.",
  "itens": [
   {
    "cat": "novo",
    "titulo": "Pedra do Rei evolui o Tyrogue",
    "texto": "Agora a Pedra do Rei evolui o Tyrogue em qualquer nível, e você escolhe o resultado: Hitmonlee, Hitmonchan ou Hitmontop. Use pela BOLSA ou pela ficha do Pokémon. Subir de nível continua evoluindo como antes, pelo Ataque e pela Defesa.",
    "pokemon": [
     236,
     106,
     107,
     237
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Seis hunts num mapa aberto",
    "texto": "As caças de Hariyama, Lairon, Mawile, Medicham, Aggron e Metagross agora são num mapa aberto, sem escadas nem passagens apertadas. Os níveis, os Pokémon e o loot continuam iguais, e a bola no MAPA continua na Victory Road. Quem estava caçando lá, online ou offline, continua caçando no mapa novo.",
    "pokemon": [
     297,
     305,
     303,
     308,
     306,
     376
    ]
   },
   {
    "cat": "novo",
    "titulo": "Aviso de +11 no Reator",
    "texto": "Quando um Pokémon passa para +11 ou mais no Reator, todo mundo vê em MUNDO: \"Fulano refinou TYRANITAR +11 no Reator! (ver ficha)\", com o cartão do Reator no canto da tela e a ficha do Pokémon como saiu de lá. Falha ou queda de nível não aparece."
   },
   {
    "cat": "novo",
    "titulo": "Lista da Sobrevivência",
    "texto": "Na lista de Pokémon da Sobrevivência, cada um aparece na cor e com as estrelas da sua raridade, os lendários em dourado, e o que acabou de sair dos baús vem marcado como NOVO. Filtros novos: Shiny, Favoritos (marque com a estrela no cartão do Pokémon), raridade e ordem por Nº, Nome, Raridade, Obtidos recentemente ou Mais usados. O botão Limpar volta ao começo."
   },
   {
    "cat": "nerf",
    "titulo": "Cassino só com giros grátis",
    "texto": "No Cassino de Celadon, a máquina agora tem só giros grátis: 5 por dia, e os do castelo para a guilda dona. O giro pago de ₽5.000 e o pote saíram. As fichas que você já tem continuam valendo na Sala de Prêmios, pelo botão TROCAR da máquina ou com os atendentes. Os giros de cortesia de Seu Nilo continuam iguais, e a tela Chances mostra os prêmios do giro grátis."
   },
   {
    "cat": "ajuste",
    "titulo": "Psychic em círculo, recarga maior",
    "tierList": true,
    "texto": "O golpe Psychic deixou de ser a faixa de 3 casas e agora atinge todos num círculo de 3 casas em volta de quem usa, como o Earthquake. Ele avisa antes de cair, então dá para sair do círculo a tempo. A recarga passou de 5 para 6 segundos, e o poder e o efeito continuam os mesmos. Vale para todos os Pokémon que usam Psychic, como Alakazam, Espeon, Gardevoir, Starmie e Metagross.",
    "mudancas": [
     {
      "o": "Forma",
      "antes": "faixa de 3 casas",
      "depois": "círculo de 3 casas em volta"
     },
     {
      "o": "Recarga",
      "antes": "5 s",
      "depois": "6 s"
     }
    ],
    "golpe": 94,
    "obs": "Confere com as versões dos dados do jogo: recarga 5 e feixe em 02/12; recarga 6 e círculo em 05/12."
   },
   {
    "cat": "buff",
    "titulo": "Captura do Aerodactyl mais leve",
    "texto": "A captura do Aerodactyl ficou bem mais leve: o preço de captura caiu para menos da metade, e a captura garantida (VIP) chega em cerca de metade do tempo de antes. O Aerodactyl shiny acompanha. Quem já estava tentando não perde nada: as bolas já jogadas continuam contando.",
    "mudancas": [
     {
      "o": "Preço de captura",
      "depois": "menos da metade"
     },
     {
      "o": "Captura garantida (VIP)",
      "depois": "cerca de metade do tempo"
     }
    ],
    "pokemon": [
     142
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Caça offline refeita para 719 contas",
    "texto": "As 719 contas que entraram quando o servidor voltou da manutenção de 03/12 ficaram sem a caça offline. Ela foi refeita: EXP, capturas, shinies e drops chegam sozinhos (o drop pode ter pago as bolas e poções gastas). Se a caça offline não for calculada a tempo no login, a EXP chega logo depois."
   },
   {
    "cat": "correcao",
    "titulo": "Entrada da raid de 02/12 devolvida",
    "texto": "A raid de 02/12 devia ser gratuita, mas cobrou a entrada. Cada jogador recebe de volta o ₽ exato que pagou para entrar nela, uma vez só, direto no saldo, com um aviso no registro do jogo."
   },
   {
    "cat": "correcao",
    "titulo": "Ranqueada com até 300 de ELO de diferença",
    "texto": "A Ranqueada não junta mais duas pessoas com mais de 300 de ELO de diferença (antes eram até 600). As lutas ficam mais parelhas: quem está no topo não cai mais contra alguém muito abaixo para ganhar quase nada e perder muito. A fila continua procurando primeiro o ELO mais perto do seu e abre a diferença aos poucos enquanto você espera, agora só até 300.",
    "mudancas": [
     {
      "o": "Diferença máxima de ELO",
      "antes": "600",
      "depois": "300"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Game Boy e troca de canal",
    "texto": "Com o Game Boy aberto, o jogo não troca mais você de canal sozinho para equilibrar os canais. E quando sai uma versão nova e a página recarrega, a partida termina como no PARAR antes, com moedas, bilhetes e baú guardados. Se a internet cair por um instante ou você trocar de canal com o Game Boy aberto, a partida da Sobrevivência fica pausada e continua de onde parou quando o jogo volta. Se a conta for aberta em outro lugar, ela termina como no PARAR, com moedas, bilhetes e baú guardados."
   },
   {
    "cat": "correcao",
    "titulo": "Sobrevivência carregando",
    "texto": "Quando a Sobrevivência demorava para carregar, o jogo dizia que não deu para abrir, mesmo ainda carregando. Agora ele recarrega sozinho uma vez e, se ainda demorar, mostra Tentar de novo e Fechar. Se carregar nesse meio tempo, o modo abre sozinho."
   },
   {
    "cat": "correcao",
    "titulo": "Aba NOVIDADES mais leve",
    "texto": "A aba NOVIDADES desenhava todos os cards e todos os mapas de uma vez, e em alguns aparelhos o jogo caía para 1 FPS. Agora ela abre com as 30 mais recentes, o botão Ver mais novidades mostra mais 30, e os mapas dos cards só são desenhados quando aparecem na tela."
   },
   {
    "cat": "correcao",
    "titulo": "Textos em chinês",
    "texto": "Revisamos as telas mais usadas do jogo em chinês. No ranking e na guilda, a posição agora aparece como 第1名, e o alcance dos golpes, os castelos, as Megas e os nomes de Pokémon e cidades que faltavam também estão em chinês. O poder do Pokémon agora é 战力 e o poder do golpe é 威力, para não confundir. Líder do time, do ginásio e da guilda também têm cada um o seu nome. Joga em chinês e viu um texto estranho? Mande o print no nosso Discord."
   }
  ],
  "original": "🛠️ Notas da atualização — 04/12/2026\n✨ Novidades\n• Agora a Pedra do Rei evolui o Tyrogue em qualquer nível, e você escolhe o resultado: Hitmonlee, Hitmonchan ou Hitmontop. Use pela BOLSA ou pela ficha do Pokémon. Subir de nível continua evoluindo como antes, pelo Ataque e pela Defesa.\n• As caças de Hariyama, Lairon, Mawile, Medicham, Aggron e Metagross agora são num mapa aberto, sem escadas nem passagens apertadas. Os níveis, os Pokémon e o loot continuam iguais, e a bola no MAPA continua na Victory Road. Quem estava caçando lá, online ou offline, continua caçando no mapa novo.\n• Quando um Pokémon passa para +11 ou mais no Reator, todo mundo vê em MUNDO: \"Fulano refinou TYRANITAR +11 no Reator! (ver ficha)\", com o cartão do Reator no canto da tela e a ficha do Pokémon como saiu de lá. Falha ou queda de nível não aparece.\n• Na lista de Pokémon da Sobrevivência, cada um aparece na cor e com as estrelas da sua raridade, os lendários em dourado, e o que acabou de sair dos baús vem marcado como NOVO.\n• Filtros novos: Shiny, Favoritos (marque com a estrela no cartão do Pokémon), raridade e ordem por Nº, Nome, Raridade, Obtidos recentemente ou Mais usados. O botão Limpar volta ao começo.\n🔧 Ajustes\n• No Cassino de Celadon, a máquina agora tem só giros grátis: 5 por dia, e os do castelo para a guilda dona. O giro pago de ₽5.000 e o pote saíram.\n• As fichas que você já tem continuam valendo na Sala de Prêmios, pelo botão TROCAR da máquina ou com os atendentes.\n• Os giros de cortesia de Seu Nilo continuam iguais, e a tela Chances mostra os prêmios do giro grátis.\n• O golpe Psychic deixou de ser a faixa de 3 casas e agora atinge todos num círculo de 3 casas em volta de quem usa, como o Earthquake. Ele avisa antes de cair, então dá para sair do círculo a tempo.\n• A recarga passou de 5 para 6 segundos, e o poder e o efeito continuam os mesmos. Vale para todos os Pokémon que usam Psychic, como Alakazam, Espeon, Gardevoir, Starmie e Metagross.\n• A captura do Aerodactyl ficou bem mais leve: o preço de captura caiu para menos da metade, e a captura garantida (VIP) chega em cerca de metade do tempo de antes. O Aerodactyl shiny acompanha. Quem já estava tentando não perde nada: as bolas já jogadas continuam contando.\n✅ Correções\n• As 719 contas que entraram quando o servidor voltou da manutenção de 03/12 ficaram sem a caça offline. Ela foi refeita: EXP, capturas, shinies e drops chegam sozinhos (o drop pode ter pago as bolas e poções gastas). Se a caça offline não for calculada a tempo no login, a EXP chega logo depois.\n• A raid de 02/12 devia ser gratuita, mas cobrou a entrada. Cada jogador recebe de volta o ₽ exato que pagou para entrar nela, uma vez só, direto no saldo, com um aviso no registro do jogo.\n• A Ranqueada não junta mais duas pessoas com mais de 300 de ELO de diferença (antes eram até 600). As lutas ficam mais parelhas: quem está no topo não cai mais contra alguém muito abaixo para ganhar quase nada e perder muito.\n• A fila continua procurando primeiro o ELO mais perto do seu e abre a diferença aos poucos enquanto você espera, agora só até 300.\n• Com o Game Boy aberto, o jogo não troca mais você de canal sozinho para equilibrar os canais. E quando sai uma versão nova e a página recarrega, a partida termina como no PARAR antes, com moedas, bilhetes e baú guardados.\n• Se a internet cair por um instante ou você trocar de canal com o Game Boy aberto, a partida da Sobrevivência fica pausada e continua de onde parou quando o jogo volta. Se a conta for aberta em outro lugar, ela termina como no PARAR, com moedas, bilhetes e baú guardados.\n• Quando a Sobrevivência demorava para carregar, o jogo dizia que não deu para abrir, mesmo ainda carregando. Agora ele recarrega sozinho uma vez e, se ainda demorar, mostra Tentar de novo e Fechar. Se carregar nesse meio tempo, o modo abre sozinho.\n• A aba NOVIDADES desenhava todos os cards e todos os mapas de uma vez, e em alguns aparelhos o jogo caía para 1 FPS. Agora ela abre com as 30 mais recentes, o botão Ver mais novidades mostra mais 30, e os mapas dos cards só são desenhados quando aparecem na tela.\n• Revisamos as telas mais usadas do jogo em chinês. No ranking e na guilda, a posição agora aparece como 第1名, e o alcance dos golpes, os castelos, as Megas e os nomes de Pokémon e cidades que faltavam também estão em chinês.\n• O poder do Pokémon agora é 战力 e o poder do golpe é 威力, para não confundir. Líder do time, do ginásio e da guilda também têm cada um o seu nome.\n• Joga em chinês e viu um texto estranho? Mande o print no nosso Discord.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 249,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 36,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 72,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 150,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 157,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 300,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "O \"antes\" usa o Psychic da versão real dos dados de 02/12 (recarga 5 s, feixe). Comparando com a versão de 05/12, o Psychic foi a única mudança de golpe ou de Pokémon."
  }
 },
 {
  "id": "2026-12-03",
  "data": "2026-12-03",
  "titulo": "10 mil jogadores e evoluções mais resistentes",
  "fonte": "#anuncios do pokeAFK, 03/12 às 04:22",
  "resumo": "Evento de +10% de XP e +5% de shiny, skins novas e evoluções selvagens que aguentam pelo menos o mesmo que a forma anterior.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Evento dos 10.000",
    "texto": "Somos 10.000! De quinta, 03/12, até segunda, 07/12, às 0h01 (Brasília), todo mundo tem +10% de XP e +5% de shiny. Na Loja de Diamantes, o Boost de XP de 4 dias sai por 140 diamantes em vez de 200, uma vez por conta. Se você já tem o boost, o tempo soma. O bônus aparece na Loja de Diamantes, em MECÂNICAS > Boosts e na ANÁLISE DA CAÇA, que agora mostra quanto XP ele rendeu e os shinies vistos e capturados com ele ligado. Os botões de XP e Shiny na tela agora seguem o Tamanho da interface, e os banners da Loja de Diamantes ficaram menores.",
    "mudancas": [
     {
      "o": "XP",
      "depois": "+10% até 07/12"
     },
     {
      "o": "Shiny",
      "depois": "+5%"
     },
     {
      "o": "Boost de XP de 4 dias",
      "antes": "200 diamantes",
      "depois": "140 diamantes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Pacotes Dragon Ball e One Piece",
    "texto": "O Pacote Dragon Ball está na loja de diamantes, em Outfits: 20 diamantes cada skin, ou as duas por 35. Toque em Provar e escolher para andar, surfar e pescar com cada uma antes de comprar. Em cada coleção, o preço de 35 vale para quem ainda não tem nenhuma das duas skins. Luffy Gear 5 e Boa Hancock continuam à venda em Outfits, agora na Coleção One Piece: 20 diamantes cada, ou as duas por 35. Toque em Provador para ver cada uma antes de comprar. As skins são suas para sempre. Para vestir, abra o guarda-roupa.",
    "mudancas": [
     {
      "o": "Cada skin",
      "depois": "20 diamantes"
     },
     {
      "o": "Duas da mesma coleção",
      "depois": "35 diamantes"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Marvel e Zelda saem da loja",
    "texto": "A Coleção Marvel e a Coleção Zelda saíram da loja. Quem já tem essas skins continua com elas."
   },
   {
    "cat": "nerf",
    "titulo": "Evoluções selvagens mais resistentes",
    "texto": "Em algumas caças de Hoenn e Johto, a forma evoluída nascia com menos vida e defesa que a forma anterior: o Salamence aguentava menos que o Shelgon e o Bagon. Agora toda evolução aguenta pelo menos o mesmo que as formas anteriores da mesma região. Ficaram mais resistentes Salamence, Cacturne, Metagross, Metang, Wailord, Slaking, Aggron, Sceptile, Altaria, Gorebyss, Huntail, Swellow, Marshtomp, Lombre, Nuzleaf, Flygon, Manectric, Masquerain, Grumpig, Dusclops, Delcatty e Tyranitar. O XP e o loot de cada abate não mudaram.",
    "pokemon": [
     373,
     332,
     376,
     375,
     321,
     289,
     306,
     254,
     334,
     368,
     367,
     277,
     259,
     271,
     274,
     330,
     310,
     284,
     326,
     356,
     301,
     248
    ],
    "obs": "Vale nas caças de Hoenn e Johto. O XP e o loot de cada abate não mudaram."
   },
   {
    "cat": "buff",
    "titulo": "Selos da missão final de Hoenn",
    "texto": "No último capítulo das equipes de Hoenn, os selos para acalmar o lendário gigante agora pedem 100.000 Águas Cristalinas (lado Magma, contra o Kyogre) ou 100.000 Essências de Fogo (lado Aqua, contra o Groudon), no lugar de 1.000.000. As 400 Pepitas continuam.",
    "mudancas": [
     {
      "o": "Águas Cristalinas ou Essências de Fogo",
      "antes": "1.000.000",
      "depois": "100.000"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Anúncio com até 10 milhões de unidades",
    "texto": "No MERCADO, um anúncio de item agora leva até 10.000.000 unidades, no lugar de 999. Dá para vender essências, águas e outros materiais em grande volume num anúncio só. O total do anúncio (quantidade × preço por unidade) vai até ₽999.999.999.999.999.",
    "mudancas": [
     {
      "o": "Unidades por anúncio",
      "antes": "999",
      "depois": "10.000.000"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "ROTA AUTOMÁTICA de Hoenn sem espera",
    "texto": "Na ROTA AUTOMÁTICA de Hoenn, o próximo treinador não espera mais os 65 segundos desde o começo da luta anterior. Assim que uma batalha acaba, o seu treinador já corre para a próxima, como em Kanto e Johto.",
    "mudancas": [
     {
      "o": "Espera entre treinadores",
      "antes": "65 s desde o começo da luta",
      "depois": "nenhuma"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Bola do chefe da Sala do Tesouro",
    "texto": "Quando o chefe da Sala do Tesouro cai, quem ajudou tem 15 minutos para jogar a Poké Bola. Se fechar o cartão, sair da sala, trocar de canal ou cair a conexão, a bola continua em CAPTURA, no canto direito. Continua sendo uma bola por pessoa em cada chefe, com a mesma chance de antes.",
    "mudancas": [
     {
      "o": "Tempo para jogar a bola",
      "depois": "15 min"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "IR ATÉ avisa da água",
    "texto": "Em missões atrás da água, como a da Usina (Kanto, missão 15), o IR ATÉ podia viajar e ficar parado sem explicar nada. Agora ele avisa na hora o que falta: a insígnia do Surf da região e um Pokémon do tipo Água na equipe."
   },
   {
    "cat": "correcao",
    "titulo": "Mapa atrás do Mercado",
    "texto": "Com o Mercado da Comunidade aberto, o mapa atrás da janela andava travado, e os ícones dos NPCs, os nomes e os números de dano ficavam piscando. Agora o mapa se move bem mais liso e nada mais pisca. Aparecia mais em telas grandes. Valeu pelo vídeo!"
   },
   {
    "cat": "correcao",
    "titulo": "Recarga de golpes em si mesmo",
    "texto": "No combate AUTO, golpes que o Pokémon usa em si mesmo, como Recover e Calm Mind, pareciam sempre prontos na barra de golpes, mesmo em recarga. Agora a barra mostra os segundos que faltam, como nos outros golpes. Só a barra mudou: o tempo de recarga é o mesmo de antes."
   },
   {
    "cat": "correcao",
    "titulo": "Ovo das missões de clã",
    "texto": "Nas missões dos mestres de clã que pedem um ovo, a etapa agora avisa: entregue o ovo antes de chocar. Ovo na incubadora não conta para a missão e não sai mais de lá. Se o seu já está chocando, deixe outro casal na creche e entregue o próximo ovo direto."
   },
   {
    "cat": "correcao",
    "titulo": "Escada da Shoal Cave",
    "texto": "Na missão A maré de Shoal Cave, a escada da primeira sala não deixava subir, e o montinho de Sal do Baixio lá em cima ficava fora de alcance: a contagem travava em 5 de 6. A escada agora funciona, e os seis montinhos dá para pegar andando na maré baixa."
   }
  ],
  "original": "🛠️ Notas da atualização — 03/12/2026\n✨ Novidades\n• Somos 10.000! De quinta, 03/12, até segunda, 07/12, às 0h01 (Brasília), todo mundo tem +10% de XP e +5% de shiny. Na Loja de Diamantes, o Boost de XP de 4 dias sai por 140 diamantes em vez de 200, uma vez por conta. Se você já tem o boost, o tempo soma.\n• O bônus aparece na Loja de Diamantes, em MECÂNICAS > Boosts e na ANÁLISE DA CAÇA, que agora mostra quanto XP ele rendeu e os shinies vistos e capturados com ele ligado.\n• Os botões de XP e Shiny na tela agora seguem o Tamanho da interface, e os banners da Loja de Diamantes ficaram menores.\n• O Pacote Dragon Ball está na loja de diamantes, em Outfits: 20 diamantes cada skin, ou as duas por 35. Toque em Provar e escolher para andar, surfar e pescar com cada uma antes de comprar.\n• Em cada coleção, o preço de 35 vale para quem ainda não tem nenhuma das duas skins.\n• Luffy Gear 5 e Boa Hancock continuam à venda em Outfits, agora na Coleção One Piece: 20 diamantes cada, ou as duas por 35. Toque em Provador para ver cada uma antes de comprar.\n• A Coleção Marvel e a Coleção Zelda saíram da loja. Quem já tem essas skins continua com elas.\n• As skins são suas para sempre. Para vestir, abra o guarda-roupa.\n🔧 Ajustes\n• Em algumas caças de Hoenn e Johto, a forma evoluída nascia com menos vida e defesa que a forma anterior: o Salamence aguentava menos que o Shelgon e o Bagon.\n• Agora toda evolução aguenta pelo menos o mesmo que as formas anteriores da mesma região.\n• Ficaram mais resistentes Salamence, Cacturne, Metagross, Metang, Wailord, Slaking, Aggron, Sceptile, Altaria, Gorebyss, Huntail, Swellow, Marshtomp, Lombre, Nuzleaf, Flygon, Manectric, Masquerain, Grumpig, Dusclops, Delcatty e Tyranitar. O XP e o loot de cada abate não mudaram.\n• No último capítulo das equipes de Hoenn, os selos para acalmar o lendário gigante agora pedem 100.000 Águas Cristalinas (lado Magma, contra o Kyogre) ou 100.000 Essências de Fogo (lado Aqua, contra o Groudon), no lugar de 1.000.000. As 400 Pepitas continuam.\n• No MERCADO, um anúncio de item agora leva até 10.000.000 unidades, no lugar de 999. Dá para vender essências, águas e outros materiais em grande volume num anúncio só. O total do anúncio (quantidade × preço por unidade) vai até ₽999.999.999.999.999.\n• Na ROTA AUTOMÁTICA de Hoenn, o próximo treinador não espera mais os 65 segundos desde o começo da luta anterior. Assim que uma batalha acaba, o seu treinador já corre para a próxima, como em Kanto e Johto.\n✅ Correções\n• Quando o chefe da Sala do Tesouro cai, quem ajudou tem 15 minutos para jogar a Poké Bola. Se fechar o cartão, sair da sala, trocar de canal ou cair a conexão, a bola continua em CAPTURA, no canto direito. Continua sendo uma bola por pessoa em cada chefe, com a mesma chance de antes.\n• Em missões atrás da água, como a da Usina (Kanto, missão 15), o IR ATÉ podia viajar e ficar parado sem explicar nada. Agora ele avisa na hora o que falta: a insígnia do Surf da região e um Pokémon do tipo Água na equipe.\n• Com o Mercado da Comunidade aberto, o mapa atrás da janela andava travado, e os ícones dos NPCs, os nomes e os números de dano ficavam piscando. Agora o mapa se move bem mais liso e nada mais pisca. Aparecia mais em telas grandes. Valeu pelo vídeo!\n• No combate AUTO, golpes que o Pokémon usa em si mesmo, como Recover e Calm Mind, pareciam sempre prontos na barra de golpes, mesmo em recarga. Agora a barra mostra os segundos que faltam, como nos outros golpes. Só a barra mudou: o tempo de recarga é o mesmo de antes.\n• Nas missões dos mestres de clã que pedem um ovo, a etapa agora avisa: entregue o ovo antes de chocar. Ovo na incubadora não conta para a missão e não sai mais de lá. Se o seu já está chocando, deixe outro casal na creche e entregue o próximo ovo direto.\n• Na missão A maré de Shoal Cave, a escada da primeira sala não deixava subir, e o montinho de Sal do Baixio lá em cima ficava fora de alcance: a contagem travava em 5 de 6. A escada agora funciona, e os seis montinhos dá para pegar andando na maré baixa.",
  "impacto": null
 },
 {
  "id": "2026-12-02",
  "data": "2026-12-02",
  "titulo": "Game Boy: Sobrevivência",
  "fonte": "#anuncios do pokeAFK, 02/12 às 06:23",
  "resumo": "Minigame de Sobrevivência no Game Boy, troca de Pokémon na guerra e penalidade para quem tem muitos castelos.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Sobrevivência no Game Boy",
    "texto": "Minigame novo no Game Boy: aguente hordas, derrote chefes e enfrente lendários nos portais. Jogue com os Pokémon da sua Pokédex, treine com Centelhas e ganhe bilhetes para os baús. O Game Boy está no balcão de eletrônicos de Celadon, e o progresso fica salvo na sua conta. Nos baús, as Poké Bolas balançam antes de abrir e mostram a raridade; épicos, lendários e shinies ganham destaque. Todo domingo há um desafio da semana com três metas e prêmios. E o chefe deixado para trás salta e cai em cima de você: saia do círculo!"
   },
   {
    "cat": "novo",
    "titulo": "Tela ATENÇÃO",
    "texto": "Quando a equipe precisar avisar algo importante, como uma atualização chegando, o aviso abre sozinho na tela ATENÇÃO, uma vez, e a bolinha vermelha fica no topo até o fim. Em atualizações, o chat pode ficar pausado por alguns minutos."
   },
   {
    "cat": "novo",
    "titulo": "Troca de Pokémon na guerra",
    "texto": "Na Guerra de Castelo, agora você pode trocar o seu Pokémon: clique num Pokémon da reserva e ele entra no lugar, com a vida que tinha. Dá para trocar uma vez a cada 30 segundos. Quando o Pokémon em campo desmaia, o próximo continua entrando sozinho.",
    "mudancas": [
     {
      "o": "Troca",
      "depois": "1 a cada 30 s"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Missão do Davi",
    "texto": "No 5º andar da loja de Celadon, o Davi empresta o Game Boy dele: vença o primeiro lendário da Sobrevivência com o seu Pokémon inicial. Venceu? Aperte Concluir missão e fale com ele: tem prêmio em ₽ e 10 bilhetes para os baús. Perdeu? Tente de novo quantas vezes quiser."
   },
   {
    "cat": "ajuste",
    "titulo": "Busca em qualquer idioma",
    "texto": "A busca da Visão geral do Mercado e as listas de Pokémon, golpes, itens e caças da Poképédia agora acham pelo nome que aparece na sua tela, em qualquer língua do jogo. Os campos de busca não se perdem mais com teclados que montam a palavra antes de escrever, como o chinês e o do celular. No Mercado, Megas e formas especiais também são achadas pelo nome traduzido."
   },
   {
    "cat": "nerf",
    "titulo": "Quem tem mais castelos leva mais dano",
    "texto": "Na Guerra de Castelo, quem tem mais castelos leva mais dano e a bandeira dele tem menos vida. O dano que ele causa não muda. Com 1 castelo nada muda. Com 2 castelos são 10%, com 3 são 25%, com 4 são 45% e com 5 ou mais são 50%, que é o máximo.",
    "mudancas": [
     {
      "o": "2 castelos",
      "depois": "10%"
     },
     {
      "o": "3 castelos",
      "depois": "25%"
     },
     {
      "o": "4 castelos",
      "depois": "45%"
     },
     {
      "o": "5 ou mais",
      "depois": "50%"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Desconto em qualquer menta em Fuchsia",
    "texto": "Na Sala do Tesouro de Fuchsia, o desconto do dia agora vale para qualquer uma das três mentas, não só a simples. Menta da Natureza por ₽2.500.000 (50% off), Menta Especial por ₽14.400.000 (20% off) e Menta Suprema por ₽28.800.000 (10% off). Continua uma menta por dia, sem precisar dela na bolsa.",
    "mudancas": [
     {
      "o": "Menta da Natureza",
      "depois": "₽2.500.000 (50% off)"
     },
     {
      "o": "Menta Especial",
      "depois": "₽14.400.000 (20% off)"
     },
     {
      "o": "Menta Suprema",
      "depois": "₽28.800.000 (10% off)"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Trocas em quantidade no Cassino",
    "texto": "Na Sala de Prêmios do Cassino, as pedras, Ultra Balls, Hiperpoções e os outros prêmios agora podem ser trocados em quantidade: toque em TROCAR, escolha quantos com − e +, ×10, ×100 ou MÁX, e confirme. Cada um custa as mesmas fichas de antes. Até 999 de uma vez. A janela mostra quantos você já tem, o que vem nos pacotes e avisa quando a troca usa quase todas as suas fichas. O Visual Cavalheiro de Kanto continua com troca única.",
    "mudancas": [
     {
      "o": "Por vez",
      "depois": "até 999"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "XP por hora com uma casa decimal",
    "texto": "Na Análise da caça, o XP por hora agora mostra sempre uma casa decimal a partir de 1 milhão: 14,3 mi/h em vez de 14 mi/h. Perto de 10 mi/h dá para ver se você está em 9,6 ou em 10,4. Vale para o ritmo atual, a média da sessão e o Exp. Share."
   },
   {
    "cat": "correcao",
    "titulo": "Mercado da Comunidade mais leve",
    "texto": "Com a caça ligada, o Mercado da Comunidade era desenhado de novo inteiro a cada segundo, e o jogo travava aos pouquinhos, mais no celular. Agora só o seu dinheiro é atualizado no topo e o mercado fica parado e leve. O dinheiro no canto da tela também ficou mais leve em todas as telas."
   },
   {
    "cat": "correcao",
    "titulo": "Sal do Baixio na Shoal Cave",
    "texto": "Na missão A maré de Shoal Cave, um dos seis montinhos de Sal do Baixio aparecia num patamar sem caminho, e a contagem travava em 5 de 6. Ele agora aparece no chão da primeira sala, ao lado de onde ficava, e os seis dá para pegar andando na maré baixa."
   },
   {
    "cat": "correcao",
    "titulo": "Relíquia da Torre Miragem",
    "texto": "Na missão A Torre Miragem, um chão rachado fechava a única entrada da sala da relíquia do 2º andar, e quem tentava passar caía para o 1º. Agora dá para chegar andando às três relíquias sem pisar em chão rachado. O resto da torre continua igual: os outros pisos rachados ainda derrubam você um andar."
   }
  ],
  "original": "🛠️ Notas da atualização — 02/12/2026\n✨ Novidades\n• Minigame novo no Game Boy: aguente hordas, derrote chefes e enfrente lendários nos portais. Jogue com os Pokémon da sua Pokédex, treine com Centelhas e ganhe bilhetes para os baús. O Game Boy está no balcão de eletrônicos de Celadon, e o progresso fica salvo na sua conta.\n• Quando a equipe precisar avisar algo importante, como uma atualização chegando, o aviso abre sozinho na tela ATENÇÃO, uma vez, e a bolinha vermelha fica no topo até o fim. Em atualizações, o chat pode ficar pausado por alguns minutos.\n• Na Guerra de Castelo, agora você pode trocar o seu Pokémon: clique num Pokémon da reserva e ele entra no lugar, com a vida que tinha. Dá para trocar uma vez a cada 30 segundos. Quando o Pokémon em campo desmaia, o próximo continua entrando sozinho.\n• No 5º andar da loja de Celadon, o Davi empresta o Game Boy dele: vença o primeiro lendário da Sobrevivência com o seu Pokémon inicial.\n• Venceu? Aperte Concluir missão e fale com ele: tem prêmio em ₽ e 10 bilhetes para os baús. Perdeu? Tente de novo quantas vezes quiser.\n• Nos baús, as Poké Bolas balançam antes de abrir e mostram a raridade; épicos, lendários e shinies ganham destaque. Todo domingo há um desafio da semana com três metas e prêmios. E o chefe deixado para trás salta e cai em cima de você: saia do círculo!\n🔧 Ajustes\n• A busca da Visão geral do Mercado e as listas de Pokémon, golpes, itens e caças da Poképédia agora acham pelo nome que aparece na sua tela, em qualquer língua do jogo.\n• Os campos de busca não se perdem mais com teclados que montam a palavra antes de escrever, como o chinês e o do celular.\n• No Mercado, Megas e formas especiais também são achadas pelo nome traduzido.\n• Na Guerra de Castelo, quem tem mais castelos leva mais dano e a bandeira dele tem menos vida. O dano que ele causa não muda. Com 1 castelo nada muda. Com 2 castelos são 10%, com 3 são 25%, com 4 são 45% e com 5 ou mais são 50%, que é o máximo.\n• Na Sala do Tesouro de Fuchsia, o desconto do dia agora vale para qualquer uma das três mentas, não só a simples. Menta da Natureza por ₽2.500.000 (50% off), Menta Especial por ₽14.400.000 (20% off) e Menta Suprema por ₽28.800.000 (10% off). Continua uma menta por dia, sem precisar dela na bolsa.\n• Na Sala de Prêmios do Cassino, as pedras, Ultra Balls, Hiperpoções e os outros prêmios agora podem ser trocados em quantidade: toque em TROCAR, escolha quantos com − e +, ×10, ×100 ou MÁX, e confirme. Cada um custa as mesmas fichas de antes.\n• Até 999 de uma vez. A janela mostra quantos você já tem, o que vem nos pacotes e avisa quando a troca usa quase todas as suas fichas.\n• O Visual Cavalheiro de Kanto continua com troca única.\n• Na Análise da caça, o XP por hora agora mostra sempre uma casa decimal a partir de 1 milhão: 14,3 mi/h em vez de 14 mi/h. Perto de 10 mi/h dá para ver se você está em 9,6 ou em 10,4. Vale para o ritmo atual, a média da sessão e o Exp. Share.\n✅ Correções\n• Com a caça ligada, o Mercado da Comunidade era desenhado de novo inteiro a cada segundo, e o jogo travava aos pouquinhos, mais no celular. Agora só o seu dinheiro é atualizado no topo e o mercado fica parado e leve. O dinheiro no canto da tela também ficou mais leve em todas as telas.\n• Na missão A maré de Shoal Cave, um dos seis montinhos de Sal do Baixio aparecia num patamar sem caminho, e a contagem travava em 5 de 6. Ele agora aparece no chão da primeira sala, ao lado de onde ficava, e os seis dá para pegar andando na maré baixa.\n• Na missão A Torre Miragem, um chão rachado fechava a única entrada da sala da relíquia do 2º andar, e quem tentava passar caía para o 1º. Agora dá para chegar andando às três relíquias sem pisar em chão rachado. O resto da torre continua igual: os outros pisos rachados ainda derrubam você um andar.",
  "impacto": null
 },
 {
  "id": "2026-12-01",
  "data": "2026-12-01",
  "titulo": "Reforços param no +2 e 16 canais",
  "fonte": "#anuncios do pokeAFK, 01/12 às 03:31",
  "resumo": "Os golpes de reforço passam a parar no +2, o jogo ganha 16 canais e o acasalamento não esteriliza mais.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Conquistas",
    "texto": "A aba Conquistas do Guarda-Roupa reúne mais de 70 emblemas. Acompanhe seu progresso da Pokédex ao jackpot do Cassino, veja quem pode usar os títulos do topo dos rankings e escolha uma conquista para mostrar na sua ficha."
   },
   {
    "cat": "novo",
    "titulo": "Proteção no cadastro",
    "texto": "Toda conta nova criada com senha confirma que não é um robô, e o e-mail do cadastro tem de ser mesmo do Gmail, Outlook/Hotmail, iCloud, Yahoo, Proton, UOL/BOL ou QQ/163. Endereços que só imitam esses nomes não passam. Quem já tem conta não percebe nada."
   },
   {
    "cat": "novo",
    "titulo": "Radar mostra shiny offline e de ovo",
    "texto": "O radar do Discord agora mostra o shiny pego na caça offline (\"capturou um MUDKIP shiny (nível 140) na caça offline!\") e o que nasce de ovo (\"chocou um ovo: nasceu um SEEL shiny (nível 30)!\"), com o card. O shiny offline também sai em MUNDO quando a caça é calculada."
   },
   {
    "cat": "ajuste",
    "titulo": "16 canais",
    "texto": "Agora são 16 canais, com menos treinadores em cada um, para o jogo travar menos. A janela CANAIS mostra os canais em duas colunas, um do lado do outro. O chat, os amigos e o mercado continuam os mesmos em todos."
   },
   {
    "cat": "ajuste",
    "titulo": "Canal próprio para cada castelo",
    "texto": "Cada castelo ganha um canal só dele, sem caçadores, para a guerra rodar sem engasgar. Você entra pela bandeira do castelo, como hoje, e troca de canal sozinho. Esse canal não aparece na janela CANAIS. No canal de guerra não se caça: se você clicar para caçar, aparece \"Conectando…\" e a caça começa num canal comum. No canal de guerra não dá para trocar Pokémon. Quando a guerra acaba, quem veio de outro canal volta sozinho para ele. Quem ficou lá vai para um canal comum alguns minutos depois. Sair por outra bandeira continua valendo."
   },
   {
    "cat": "buff",
    "titulo": "Acasalamento sem esterilidade",
    "texto": "Acabou a esterilidade. Cada ovo soma 1 acasalamento nos pais, e cada dia fora do Criador devolve 1. No limite, o Pokémon só descansa. Selvagem: limite 5. Filhote de ovo: 3, 4 ou 5. A janela ficou maior, com o contador e um \"i\" em cada regra.",
    "mudancas": [
     {
      "o": "Limite de acasalamentos (selvagem)",
      "depois": "5"
     },
     {
      "o": "Filhote de ovo",
      "depois": "3, 4 ou 5"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Só o Pokémon entra no castelo",
    "texto": "Na Guerra de Castelo, só o seu Pokémon entra no castelo: o treinador não aparece mais lá dentro. Uma seta amarela em cima do seu Pokémon mostra qual é o seu, e a câmera fica nele."
   },
   {
    "cat": "nerf",
    "titulo": "CONVOCAR com concentração",
    "texto": "Para o líder usar CONVOCAR, o Pokémon dele se concentra por 3 segundos, com uma barra em cima da cabeça que todos veem. Se ele levar dano, a convocação para e a recarga não é gasta: é só sair do combate e tentar de novo. Depois dos 3 segundos, o convite vai para a guilda como antes.",
    "mudancas": [
     {
      "o": "Concentração",
      "depois": "3 s"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Reforços param no +2",
    "texto": "Calm Mind, Swords Dance, Dragon Dance, Bulk Up, Amnesia, Agility e os outros golpes de reforço agora somam no máximo +2, ou seja, o dobro do atributo. Antes dava para usar várias vezes seguidas e chegar a +6, quatro vezes o atributo. O reforço continua durando 10 segundos e cada uso renova o tempo. O Belly Drum também para em +2. As quedas que o adversário causa, como as de Growl e Screech, continuam indo até −6.",
    "mudancas": [
     {
      "o": "Limite dos reforços",
      "antes": "+6 (4× o atributo)",
      "depois": "+2 (2×)"
     },
     {
      "o": "Quedas causadas pelo adversário",
      "antes": "até −6",
      "depois": "até −6"
     }
    ],
    "obs": "Calm Mind, Swords Dance, Dragon Dance, Bulk Up, Amnesia, Agility, Belly Drum e os outros. Confere com os dados do jogo de hoje: estágio máximo +2 e mínimo −6."
   },
   {
    "cat": "correcao",
    "titulo": "Clique no castelo só escolhe o alvo",
    "texto": "Na Guerra de Castelo, clicar no Pokémon de outro jogador agora só escolhe ele como alvo. A ficha do treinador não abre mais no meio da luta."
   },
   {
    "cat": "correcao",
    "titulo": "Captura da invasão para quem caiu",
    "texto": "Na invasão lendária, ganha a tentativa de captura quem deu dano e esteve no cume nos últimos 30 segundos antes da derrota. Se o seu time caiu ou a conexão caiu, você continua contando por 2 minutos. Antes, quem estava reconectando ou caído na hora exata ficava de fora.",
    "mudancas": [
     {
      "o": "Tolerância",
      "depois": "2 min"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Envio entre contas no celular",
    "texto": "No celular, enviar itens em Contas vinculadas fazia a lista subir sozinha até o topo, e era preciso voltar até o item a cada envio. Agora a lista fica onde você parou, mesmo com a caça ligada. Um Pokémon aberto no fim do PC mostra a ficha ali mesmo, com o Enviar à vista."
   },
   {
    "cat": "correcao",
    "titulo": "CRIAR ANÚNCIO com PC cheio",
    "texto": "Com o PC cheio, cada clique na lista de CRIAR ANÚNCIO travava o jogo por vários segundos, e parecia que o clique não pegava. Agora a escolha responde bem mais rápido, mesmo com centenas de Pokémon no PC e caçando ao mesmo tempo. A lista continua no lugar onde você rolou depois de cada clique."
   }
  ],
  "original": "🛠️ Notas da atualização — 01/12/2026\n✨ Novidades\n• A aba Conquistas do Guarda-Roupa reúne mais de 70 emblemas. Acompanhe seu progresso da Pokédex ao jackpot do Cassino, veja quem pode usar os títulos do topo dos rankings e escolha uma conquista para mostrar na sua ficha.\n• Toda conta nova criada com senha confirma que não é um robô, e o e-mail do cadastro tem de ser mesmo do Gmail, Outlook/Hotmail, iCloud, Yahoo, Proton, UOL/BOL ou QQ/163. Endereços que só imitam esses nomes não passam. Quem já tem conta não percebe nada.\n• O radar do Discord agora mostra o shiny pego na caça offline (\"capturou um MUDKIP shiny (nível 140) na caça offline!\") e o que nasce de ovo (\"chocou um ovo: nasceu um SEEL shiny (nível 30)!\"), com o card. O shiny offline também sai em MUNDO quando a caça é calculada.\n🔧 Ajustes\n• Agora são 16 canais, com menos treinadores em cada um, para o jogo travar menos. A janela CANAIS mostra os canais em duas colunas, um do lado do outro. O chat, os amigos e o mercado continuam os mesmos em todos.\n• Cada castelo ganha um canal só dele, sem caçadores, para a guerra rodar sem engasgar. Você entra pela bandeira do castelo, como hoje, e troca de canal sozinho. Esse canal não aparece na janela CANAIS.\n• No canal de guerra não se caça: se você clicar para caçar, aparece \"Conectando…\" e a caça começa num canal comum.\n• No canal de guerra não dá para trocar Pokémon.\n• Quando a guerra acaba, quem veio de outro canal volta sozinho para ele. Quem ficou lá vai para um canal comum alguns minutos depois.\n• Sair por outra bandeira continua valendo.\n• Acabou a esterilidade. Cada ovo soma 1 acasalamento nos pais, e cada dia fora do Criador devolve 1. No limite, o Pokémon só descansa. Selvagem: limite 5. Filhote de ovo: 3, 4 ou 5. A janela ficou maior, com o contador e um \"i\" em cada regra.\n• Na Guerra de Castelo, só o seu Pokémon entra no castelo: o treinador não aparece mais lá dentro. Uma seta amarela em cima do seu Pokémon mostra qual é o seu, e a câmera fica nele.\n• Para o líder usar CONVOCAR, o Pokémon dele se concentra por 3 segundos, com uma barra em cima da cabeça que todos veem. Se ele levar dano, a convocação para e a recarga não é gasta: é só sair do combate e tentar de novo. Depois dos 3 segundos, o convite vai para a guilda como antes.\n• Calm Mind, Swords Dance, Dragon Dance, Bulk Up, Amnesia, Agility e os outros golpes de reforço agora somam no máximo +2, ou seja, o dobro do atributo. Antes dava para usar várias vezes seguidas e chegar a +6, quatro vezes o atributo.\n• O reforço continua durando 10 segundos e cada uso renova o tempo. O Belly Drum também para em +2. As quedas que o adversário causa, como as de Growl e Screech, continuam indo até −6.\n✅ Correções\n• Na Guerra de Castelo, clicar no Pokémon de outro jogador agora só escolhe ele como alvo. A ficha do treinador não abre mais no meio da luta.\n• Na invasão lendária, ganha a tentativa de captura quem deu dano e esteve no cume nos últimos 30 segundos antes da derrota. Se o seu time caiu ou a conexão caiu, você continua contando por 2 minutos. Antes, quem estava reconectando ou caído na hora exata ficava de fora.\n• No celular, enviar itens em Contas vinculadas fazia a lista subir sozinha até o topo, e era preciso voltar até o item a cada envio. Agora a lista fica onde você parou, mesmo com a caça ligada.\n• Um Pokémon aberto no fim do PC mostra a ficha ali mesmo, com o Enviar à vista.\n• Com o PC cheio, cada clique na lista de CRIAR ANÚNCIO travava o jogo por vários segundos, e parecia que o clique não pegava. Agora a escolha responde bem mais rápido, mesmo com centenas de Pokémon no PC e caçando ao mesmo tempo.\n• A lista continua no lugar onde você rolou depois de cada clique.",
  "impacto": null
 },
 {
  "id": "2026-11-29",
  "data": "2026-11-29",
  "titulo": "Golpes de Fada e Planta, Slaking nerfado",
  "fonte": "#anuncios do pokeAFK, 29/11 às 06:25",
  "resumo": "Chegam golpes de Fada e de Planta, a Shadow Ball passa a seguir o alvo, o Psychic fica mais largo, IVs raros dão bônus e o Slaking perde atributos.",
  "dados": [],
  "reverter": [
   {
    "op": "base",
    "campos": {
     "hp": 150,
     "atk": 160,
     "spe": 100
    },
    "dex": 289
   },
   {
    "op": "esquece",
    "golpes": [
     585,
     605,
     583,
     577,
     574,
     584,
     412,
     437,
     402,
     438,
     399
    ]
   },
   {
    "op": "esquece",
    "golpes": [
     188
    ],
    "dex": [
     92,
     93,
     94
    ]
   }
  ],
  "impactoMetodo": "Estimativa com os dados de hoje: o \"antes\" devolve os atributos antigos do Slaking e tira os golpes que chegaram neste patch (Fada, Planta, Dark Pulse e o Sludge Bomb da linha do Gastly). Ficam de fora o poder antigo do Leaf Blade e do Giga Drain e a Shadow Ball que segue o alvo, porque o anúncio não diz como eram.",
  "itens": [
   {
    "cat": "novo",
    "titulo": "Impulso de anúncio",
    "texto": "Dê um Impulso num anúncio seu e ele vai para a frente da fila do Em Alta, no topo da Visão geral. O top 3 fica com quem tem mais impulsos nas últimas 24 h, e cada cartão mostra quantos impulsos recebeu hoje. O preço sobe a cada impulso do mesmo anúncio no dia."
   },
   {
    "cat": "novo",
    "titulo": "Benefício diário de cada castelo",
    "texto": "A partir de domingo, 29/11, às 20h30, quando acabar a Guerra de Castelo, cada castelo dá uma coisa diferente para a guilda dona, uma vez por dia. Tudo o que vem do castelo fica preso à conta. Pewter: Criador. Viridian: Acelerador de Partícula pela metade. Cerulean: +10% de XP por 1 hora. Vermilion: um achado do S.S. Anne. Celadon: 50 giros grátis no cassino. Fuchsia: menta pela metade. Saffron: 20 AFK Balls. Cinnabar: Boost do laboratório pela metade, até +10."
   },
   {
    "cat": "novo",
    "titulo": "Chefe gigante de cada castelo",
    "texto": "Depois da guerra de domingo, 29/11, às 20h30, o Invocador de cada Sala do Tesouro chama o Pokémon especial daquele castelo, gigante. Derrotado, cada um que ajudou joga a sua Poké Bola para tentar capturar."
   },
   {
    "cat": "novo",
    "titulo": "Caças exclusivas dos castelos",
    "texto": "Depois da guerra de domingo, 29/11, às 20h30, cada castelo tem uma caça com um Pokémon que não aparece em nenhum outro lugar: Castform, Smeargle, Spinda, Farfetch'd, Zangoose, Unown e Ditto. O guia da Sala do Tesouro leva você até ela.",
    "pokemon": [
     351,
     235,
     327,
     83,
     335,
     201,
     132
    ]
   },
   {
    "cat": "buff",
    "titulo": "Golpes de Fada chegam",
    "tierList": true,
    "texto": "Moonblast, Dazzling Gleam, Play Rough, Draining Kiss, Disarming Voice e Fairy Wind chegam ao jogo. Clefable, Gardevoir, Granbull, Mawile e outros Pokémon aprendem esses golpes subindo de nível. Os níveis seguem os jogos oficiais mais recentes. Draining Kiss recupera parte do dano causado. Quem já passou do nível de um golpe pode reaprendê-lo com uma Escama Coração.",
    "pokemon": [
     36,
     282,
     210,
     303
    ],
    "obs": "Moonblast, Dazzling Gleam, Play Rough, Draining Kiss, Disarming Voice e Fairy Wind, nos níveis dos jogos mais recentes. Confere com os dados do jogo de hoje."
   },
   {
    "cat": "novo",
    "titulo": "Copa Auto às segundas",
    "texto": "Toda segunda às 12h tem a Copa Auto: a Copa de sábado com as lutas no automático. Não precisa estar online: sua equipe luta sozinha. Se estiver no jogo, você vai ao coliseu e assiste à sua luta ao vivo, de qualquer canal. A inscrição custa ₽1.000.000 e vai até as 11h. Às 11h50 a chave é sorteada com todos os inscritos. Do 1º ao 8º lugar, de 150 a 20 diamantes vinculados, que entram na conta sozinhos quando a final acaba. Quem não estiver no jogo luta com a equipe que tiver na hora da luta. A inscrição não é devolvida.",
    "mudancas": [
     {
      "o": "Inscrição",
      "depois": "₽1.000.000"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Golpes de Planta novos e mais fortes",
    "tierList": true,
    "texto": "Chegam Energy Ball, Leaf Storm, Seed Bomb e Power Whip. Venusaur, Meganium, Sceptile, Victreebel e outros Pokémon de Planta aprendem esses golpes subindo de nível. Leaf Blade sobe para 90 de poder, e Giga Drain para 75, com recarga mais curta. Energy Ball segue o alvo e não dá para desviar. Leaf Storm bate forte em cone, mas baixa o Ataque Especial de quem usa. Quem já passou do nível de um golpe pode reaprendê-lo com uma Escama Coração.",
    "mudancas": [
     {
      "o": "Leaf Blade",
      "depois": "poder 90"
     },
     {
      "o": "Giga Drain",
      "depois": "poder 75, recarga menor"
     }
    ],
    "pokemon": [
     3,
     154,
     254,
     71
    ],
    "obs": "Chegam Energy Ball, Leaf Storm, Seed Bomb e Power Whip. Confere com os dados do jogo de hoje: Leaf Blade 90, Giga Drain 75 com 5 s de recarga."
   },
   {
    "cat": "novo",
    "titulo": "Imperatriz Pirata",
    "texto": "A Imperatriz Pirata divide o banner com o Luffy Gear 5. Na loja de diamantes, em Outfits, toque em Provar e escolher: no provador você troca entre os dois, anda, surfa e pesca com cada um, e desbloqueia o que quiser por 20 diamantes. As skins são suas para sempre. Para vestir, abra o guarda-roupa."
   },
   {
    "cat": "novo",
    "titulo": "Gemas viram diamantes",
    "texto": "Na janela GEMAS, o botão TRANSFERIR, antes de DEPOSITAR, troca gemas por diamantes para usar na LOJA DE DIAMANTES: 12 gemas por diamante, com no mínimo 100 gemas. É só de ida: diamante nunca vira gema. Você digita as gemas e a tela mostra na hora os diamantes que recebe, as gemas usadas e o que sobra. Só diamantes inteiros: 100 gemas dão 8 diamantes e as 4 que sobram ficam no seu saldo. Antes de confirmar, a tela pede uma confirmação e avisa de novo: não dá para voltar. As gemas transferidas saem do jogo, e os diamantes não vão ao MERCADO nem são sacados. Os diamantes entram na hora e servem em tudo da LOJA DE DIAMANTES: VIP, boosts, roupas e mais. Os Termos foram atualizados com a transferência: na próxima vez em DEPOSITAR ou SACAR, você aceita a versão nova.",
    "mudancas": [
     {
      "o": "Troca",
      "depois": "12 gemas por diamante, só de ida"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Terceiro e quarto mestres mais altos",
    "texto": "O terceiro mestre do clã, que dá o título de Mestre, agora abre no nível de treinador 300 (era 200) e luta com Pokémon do nível 270 ao 300. O quarto, que dá o título de Grão-Mestre, abre no nível 400 (era 250) e luta com Pokémon do nível 360 ao 400. Quem já chegou a Mestre continua Mestre. Quem já aceitou a missão de um desses mestres continua nela, mas a luta do fim já é a nova.",
    "mudancas": [
     {
      "o": "Terceiro mestre",
      "antes": "Nv. 200",
      "depois": "Nv. 300"
     },
     {
      "o": "Quarto mestre",
      "antes": "Nv. 250",
      "depois": "Nv. 400"
     }
    ]
   },
   {
    "cat": "buff",
    "titulo": "Shadow Ball segue o alvo; linha do Gastly ganha golpes",
    "tierList": true,
    "texto": "Shadow Ball agora segue o alvo e não erra mais por desvio. A linha do Gastly aprende Sludge Bomb no nível 33 e Dark Pulse, um raio Sombrio, no 36 (Gastly) e no 42 (Haunter e Gengar). A mudança da Shadow Ball vale para todos os Pokémon que usam o golpe, como Alakazam, Espeon e Gardevoir. Umbreon e Tyranitar também aprendem Dark Pulse.",
    "mudancas": [
     {
      "o": "Sludge Bomb (linha do Gastly)",
      "depois": "Nv. 33"
     },
     {
      "o": "Dark Pulse",
      "depois": "Gastly 36; Haunter e Gengar 42"
     }
    ],
    "pokemon": [
     92,
     93,
     94,
     197,
     248
    ],
    "golpe": 247,
    "obs": "Umbreon e Tyranitar também aprendem Dark Pulse. Confere com os dados do jogo de hoje."
   },
   {
    "cat": "buff",
    "titulo": "Guilda do 1 ao 10 mais rápida",
    "texto": "Subir a guilda do nível 1 ao 10 ficou bem mais rápido: cada nível pede bem menos XP. As guildas que estavam no nível 1 já subiram pelo XP que tinham. Do nível 10 em diante, nada mudou."
   },
   {
    "cat": "buff",
    "titulo": "IVs raros valem mais na luta",
    "texto": "Os IVs mais raros agora valem mais na luta. Um Pokémon IV 100 (os seis IVs em 31) tem 5% a mais em todos os atributos. Um Tier 1 ganha até 2,5%, mais quanto mais perto do 100 ele estiver. No Tier 1 o bônus sobe aos poucos: começa em 0% na soma de IVs 163 e chega a 2,5% na soma 185. Um ponto de IV nunca dá um salto. O bônus conta os IVs da captura, não os pontos do Laboratório, e soma com o shiny. Tier 2 a Tier 5 continuam iguais. O PODER no PC e na ficha já mostra o valor novo.",
    "mudancas": [
     {
      "o": "IV 100",
      "depois": "+5% em todos os atributos"
     },
     {
      "o": "Tier 1",
      "depois": "até +2,5%"
     }
    ],
    "obs": "Confere com os dados do jogo de hoje: ×1,05 com soma 186, e de 0% a 2,5% entre 163 e 185."
   },
   {
    "cat": "buff",
    "titulo": "Psychic pega uma faixa de 3 casas",
    "tierList": true,
    "texto": "O golpe Psychic agora atinge uma faixa de 3 casas de largura, em vez de 1, com o mesmo alcance de 7 casas. Fica muito mais fácil acertar, e o golpe pega mais selvagens de uma vez nas hunts. Vale para todos os Pokémon que usam Psychic, como Alakazam, Espeon, Gardevoir, Starmie e Metagross. Poder, recarga e efeito continuam os mesmos.",
    "mudancas": [
     {
      "o": "Largura",
      "antes": "1 casa",
      "depois": "3 casas"
     }
    ],
    "golpe": 94,
    "obs": "Na tier list a forma continua sendo feixe, então este ajuste sozinho não mexe nela. Mudou de novo em 04/12."
   },
   {
    "cat": "nerf",
    "titulo": "Slaking perde atributos",
    "tierList": true,
    "texto": "O Slaking vencia quase todas as lutas. Os atributos base dele mudam: HP 150 para 110, Ataque 160 para 130 e Velocidade 100 para 70. Ele continua entre os Pokémon mais fortes, mas deixa de dominar a Ranqueada e os torneios. A mudança vale também para os Slakings que você já tem. A hunt do Slaking em Hoenn foi ajustada para render o mesmo de antes.",
    "mudancas": [
     {
      "o": "HP",
      "antes": "150",
      "depois": "110"
     },
     {
      "o": "Ataque",
      "antes": "160",
      "depois": "130"
     },
     {
      "o": "Velocidade",
      "antes": "100",
      "depois": "70"
     }
    ],
    "pokemon": [
     289
    ],
    "obs": "Vale também para os Slakings que você já tem. A hunt do Slaking em Hoenn foi ajustada para render o mesmo. Confere com os dados do jogo de hoje."
   },
   {
    "cat": "novo",
    "titulo": "Duelo com Boss Token",
    "texto": "Use um Boss Token na aba BOSS para um duelo 1 contra 1 com um lendário gigante, na arena dele. Vida de 10.000 a 25.000. Abaixo do nível do boss, o golpe mais lento derruba seu Pokémon de uma vez: desvie. Novos drops: Mini TM Box, Menta, Acelerador, Incubadora e Ovo Raro.",
    "mudancas": [
     {
      "o": "Vida do lendário",
      "depois": "10.000 a 25.000"
     }
    ]
   }
  ],
  "original": "🛠️ Notas da atualização — 29/11/2026\n✨ Novidades\n• Dê um Impulso num anúncio seu e ele vai para a frente da fila do Em Alta, no topo da Visão geral. O top 3 fica com quem tem mais impulsos nas últimas 24 h, e cada cartão mostra quantos impulsos recebeu hoje. O preço sobe a cada impulso do mesmo anúncio no dia.\n• A partir de domingo, 29/11, às 20h30, quando acabar a Guerra de Castelo, cada castelo dá uma coisa diferente para a guilda dona, uma vez por dia. Tudo o que vem do castelo fica preso à conta.\n• Pewter: Criador. Viridian: Acelerador de Partícula pela metade. Cerulean: +10% de XP por 1 hora. Vermilion: um achado do S.S. Anne.\n• Celadon: 50 giros grátis no cassino. Fuchsia: menta pela metade. Saffron: 20 AFK Balls. Cinnabar: Boost do laboratório pela metade, até +10.\n• Depois da guerra de domingo, 29/11, às 20h30, o Invocador de cada Sala do Tesouro chama o Pokémon especial daquele castelo, gigante. Derrotado, cada um que ajudou joga a sua Poké Bola para tentar capturar.\n• Depois da guerra de domingo, 29/11, às 20h30, cada castelo tem uma caça com um Pokémon que não aparece em nenhum outro lugar: Castform, Smeargle, Spinda, Farfetch'd, Zangoose, Unown e Ditto. O guia da Sala do Tesouro leva você até ela.\n• Moonblast, Dazzling Gleam, Play Rough, Draining Kiss, Disarming Voice e Fairy Wind chegam ao jogo. Clefable, Gardevoir, Granbull, Mawile e outros Pokémon aprendem esses golpes subindo de nível.\n• Os níveis seguem os jogos oficiais mais recentes. Draining Kiss recupera parte do dano causado. Quem já passou do nível de um golpe pode reaprendê-lo com uma Escama Coração.\n• Toda segunda às 12h tem a Copa Auto: a Copa de sábado com as lutas no automático. Não precisa estar online: sua equipe luta sozinha. Se estiver no jogo, você vai ao coliseu e assiste à sua luta ao vivo, de qualquer canal.\n• A inscrição custa ₽1.000.000 e vai até as 11h. Às 11h50 a chave é sorteada com todos os inscritos. Do 1º ao 8º lugar, de 150 a 20 diamantes vinculados, que entram na conta sozinhos quando a final acaba.\n• Quem não estiver no jogo luta com a equipe que tiver na hora da luta. A inscrição não é devolvida.\n• Chegam Energy Ball, Leaf Storm, Seed Bomb e Power Whip. Venusaur, Meganium, Sceptile, Victreebel e outros Pokémon de Planta aprendem esses golpes subindo de nível. Leaf Blade sobe para 90 de poder, e Giga Drain para 75, com recarga mais curta.\n• Energy Ball segue o alvo e não dá para desviar. Leaf Storm bate forte em cone, mas baixa o Ataque Especial de quem usa. Quem já passou do nível de um golpe pode reaprendê-lo com uma Escama Coração.\n• A Imperatriz Pirata divide o banner com o Luffy Gear 5. Na loja de diamantes, em Outfits, toque em Provar e escolher: no provador você troca entre os dois, anda, surfa e pesca com cada um, e desbloqueia o que quiser por 20 diamantes.\n• As skins são suas para sempre. Para vestir, abra o guarda-roupa.\n• Na janela GEMAS, o botão TRANSFERIR, antes de DEPOSITAR, troca gemas por diamantes para usar na LOJA DE DIAMANTES: 12 gemas por diamante, com no mínimo 100 gemas. É só de ida: diamante nunca vira gema.\n• Você digita as gemas e a tela mostra na hora os diamantes que recebe, as gemas usadas e o que sobra. Só diamantes inteiros: 100 gemas dão 8 diamantes e as 4 que sobram ficam no seu saldo.\n• Antes de confirmar, a tela pede uma confirmação e avisa de novo: não dá para voltar. As gemas transferidas saem do jogo, e os diamantes não vão ao MERCADO nem são sacados.\n• Os diamantes entram na hora e servem em tudo da LOJA DE DIAMANTES: VIP, boosts, roupas e mais.\n• Os Termos foram atualizados com a transferência: na próxima vez em DEPOSITAR ou SACAR, você aceita a versão nova.\n🔧 Ajustes\n• O terceiro mestre do clã, que dá o título de Mestre, agora abre no nível de treinador 300 (era 200) e luta com Pokémon do nível 270 ao 300. O quarto, que dá o título de Grão-Mestre, abre no nível 400 (era 250) e luta com Pokémon do nível 360 ao 400.\n• Quem já chegou a Mestre continua Mestre. Quem já aceitou a missão de um desses mestres continua nela, mas a luta do fim já é a nova.\n• Shadow Ball agora segue o alvo e não erra mais por desvio. A linha do Gastly aprende Sludge Bomb no nível 33 e Dark Pulse, um raio Sombrio, no 36 (Gastly) e no 42 (Haunter e Gengar).\n• A mudança da Shadow Ball vale para todos os Pokémon que usam o golpe, como Alakazam, Espeon e Gardevoir. Umbreon e Tyranitar também aprendem Dark Pulse.\n• Subir a guilda do nível 1 ao 10 ficou bem mais rápido: cada nível pede bem menos XP. As guildas que estavam no nível 1 já subiram pelo XP que tinham. Do nível 10 em diante, nada mudou.\n• Os IVs mais raros agora valem mais na luta. Um Pokémon IV 100 (os seis IVs em 31) tem 5% a mais em todos os atributos. Um Tier 1 ganha até 2,5%, mais quanto mais perto do 100 ele estiver.\n• No Tier 1 o bônus sobe aos poucos: começa em 0% na soma de IVs 163 e chega a 2,5% na soma 185. Um ponto de IV nunca dá um salto. O bônus conta os IVs da captura, não os pontos do Laboratório, e soma com o shiny. Tier 2 a Tier 5 continuam iguais. O PODER no PC e na ficha já mostra o valor novo.\n• O golpe Psychic agora atinge uma faixa de 3 casas de largura, em vez de 1, com o mesmo alcance de 7 casas. Fica muito mais fácil acertar, e o golpe pega mais selvagens de uma vez nas hunts.\n• Vale para todos os Pokémon que usam Psychic, como Alakazam, Espeon, Gardevoir, Starmie e Metagross. Poder, recarga e efeito continuam os mesmos.\n• O Slaking vencia quase todas as lutas. Os atributos base dele mudam: HP 150 para 110, Ataque 160 para 130 e Velocidade 100 para 70. Ele continua entre os Pokémon mais fortes, mas deixa de dominar a Ranqueada e os torneios.\n• A mudança vale também para os Slakings que você já tem. A hunt do Slaking em Hoenn foi ajustada para render o mesmo de antes.\n• Use um Boss Token na aba BOSS para um duelo 1 contra 1 com um lendário gigante, na arena dele. Vida de 10.000 a 25.000. Abaixo do nível do boss, o golpe mais lento derruba seu Pokémon de uma vez: desvie. Novos drops: Mini TM Box, Menta, Acelerador, Incubadora e Ovo Raro.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 45,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 249,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 282,
     "crit": "geral",
     "antes": "B",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 146,
     "crit": "farm",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 36,
     "crit": "geral",
     "antes": "D",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 59,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 94,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 103,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 210,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 251,
     "crit": "geral",
     "antes": "C",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 59,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 94,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 103,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 181,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 210,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 251,
     "crit": "farm",
     "antes": "C",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 254,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 282,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 286,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 2,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 114,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 164,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 180,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 272,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 275,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 346,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 2,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 36,
     "crit": "farm",
     "antes": "D",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 40,
     "crit": "farm",
     "antes": "D",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 47,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 70,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 114,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 253,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 272,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 275,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 346,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 35,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 40,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 176,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 242,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 281,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 35,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 176,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 281,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 287,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 314,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 345,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 380,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 381,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 289,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 127,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 157,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 227,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 289,
     "crit": "geral",
     "antes": "S",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 372,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 377,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 378,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 76,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 99,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 127,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 197,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 342,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 348,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 359,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 367,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 372,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 5,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 55,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 56,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 89,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 121,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 159,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 198,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 207,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 312,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 51,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 111,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 117,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 121,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 156,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 162,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 198,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 200,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 205,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 279,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 320,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 37,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 223,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 276,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 300,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 339,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 374,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 19,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 32,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 88,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 140,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 238,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 261,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 316,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 339,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "Estimativa com os dados de hoje: o \"antes\" devolve os atributos antigos do Slaking e tira os golpes que chegaram neste patch (Fada, Planta, Dark Pulse e o Sludge Bomb da linha do Gastly). Ficam de fora o poder antigo do Leaf Blade e do Giga Drain e a Shadow Ball que segue o alvo, porque o anúncio não diz como eram."
  }
 },
 {
  "id": "2026-11-28",
  "data": "2026-11-28",
  "titulo": "Mercado em gold ou gemas e Black Friday",
  "fonte": "#anuncios do pokeAFK, 28/11",
  "resumo": "Anúncios em gold, gemas ou os dois, até 5 vice-líderes, Invasões Lendárias extras e entrada da Invasão pelo nível.",
  "nota": "Esta cópia não trouxe a hora de publicação nem a versão em inglês.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Vender por gold, gemas ou os dois",
    "texto": "Ao anunciar, escolha Vender por: só gold, só gemas ou gold e gemas. A compra e as ofertas seguem essa escolha: um anúncio só em gemas só recebe gemas. E uma oferta precisa pagar pelo menos 70% do preço; a tela de mandar oferta mostra o mínimo. Para aceitar uma oferta abaixo do preço do anúncio, o vendedor marca a caixinha \"Entendi que esta oferta paga X% do preço e quero vender mesmo assim\". Sem ela, a venda não acontece.",
    "mudancas": [
     {
      "o": "Oferta mínima",
      "depois": "70% do preço"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Até 5 vice-líderes",
    "texto": "Agora a guilda pode ter até 5 vice-líderes, e não só 1. O líder nomeia e tira cada um na aba Membros, e a guilda mostra todos no topo. Cada vice tem os poderes de antes: convidar, aceitar pedidos, expulsar, recrutamento, anúncio e Raid. Se o líder sair, assume o vice há mais tempo no cargo."
   },
   {
    "cat": "novo",
    "titulo": "Pacote Black Friday",
    "texto": "Até segunda, 30/11, ao meio-dia, a Loja de Diamantes tem o Pacote Black Friday: Exp. Share, Boost de XP, Boost de shiny e AFK Balls pela metade do preço, em três tamanhos. Todos trazem de bônus 1 skin de Treinador à sua escolha. É uma compra só por conta. Não vale na China."
   },
   {
    "cat": "novo",
    "titulo": "Nome do Pokémon abre a Poképédia",
    "texto": "Na Ficha do Pokémon, clique no nome do Pokémon para abrir a página da espécie na Poképédia. Ao passar o mouse, aparece “Ver na Poképédia”."
   },
   {
    "cat": "novo",
    "titulo": "Proteções no Mercado",
    "texto": "Anúncio novo, ou com preço novo, aparece no mercado depois de 10 segundos. A página manda no máximo uma compra a cada 2,5 s. Compras automáticas levam bloqueio do mercado, das gemas, do saque e das trocas. Preço abaixo da metade da média de 24 h pede confirmação.",
    "mudancas": [
     {
      "o": "Anúncio aparece após",
      "depois": "10 s"
     },
     {
      "o": "Compras",
      "depois": "no máximo 1 a cada 2,5 s"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Invasões Lendárias extras",
    "texto": "Além da Invasão de quarta às 20h, agora pode haver Invasões Lendárias extras em outros dias, às vezes com entrada grátis para todos. O aviso chega no chat 1 hora antes, e a aba RAIDS mostra o dia, a hora e o preço."
   },
   {
    "cat": "novo",
    "titulo": "Arenas por elemento",
    "texto": "A Invasão Lendária agora acontece numa arena do elemento de cada lendário, como a Cratera do Moltres e a Gruta do Mar do Kyogre. E as arenas do Gigantamax da guilda foram refeitas: uma para cada elemento."
   },
   {
    "cat": "novo",
    "titulo": "Ranking da raid",
    "texto": "Quando o lendário é derrotado, a primeira tela agora é o ranking da raid: todos os treinadores que lutaram, do maior dano para o menor, com a caixa e as AFK Balls que cada um ganhou e quem já capturou. Em SUAS RAIDS LENDÁRIAS, o ranking de cada raid fica guardado e abre pela etapa Ranking."
   },
   {
    "cat": "ajuste",
    "titulo": "Arquivos guardados no aparelho",
    "texto": "O jogo agora guarda no seu aparelho os sprites, mapas, roupas e ícones, e não pergunta mais por cada um a cada vez. Entrar numa área nova, trocar de mapa ou abrir a Pokédex fica mais leve, principalmente para quem joga de longe. Obrigado ao jogador que mediu isso da China!"
   },
   {
    "cat": "buff",
    "titulo": "Iniciais de Johto e Larvitar valem mais",
    "tierList": true,
    "texto": "O Poké Mart agora paga no mínimo ₽6.000 por Chikorita, Cyndaquil, Totodile e Larvitar que você capturou. A captura continua igual.",
    "mudancas": [
     {
      "o": "Venda no Poké Mart",
      "depois": "mínimo ₽6.000"
     }
    ],
    "pokemon": [
     152,
     155,
     158,
     246
    ],
    "obs": "Confere com os dados do jogo de hoje: piso de ₽6.000 para essas quatro espécies. O anúncio não diz o preço de antes, então o impacto não é calculado."
   },
   {
    "cat": "ajuste",
    "titulo": "Ficha no PC das Contas vinculadas",
    "texto": "No PC das Contas vinculadas, o Pokémon clicado abre uma ficha grande com Tier, IV total, os seis IVs nas cores do PC (31 dourado, 28 a 30 roxo, 22 a 27 azul), tipo, favorito, shiny, Doce Dourado, Boost e a data de captura. As setas da ficha, ou ← e → do teclado, passam para o próximo sem fechar. Na lista, cada Pokémon mostra o IV total e uma faixa na cor da Tier. Nomes grandes, como os dos Mega, aparecem inteiros. Em Dinheiro, o dinheiro ganhou o ícone de moedas do menu do treinador."
   },
   {
    "cat": "buff",
    "titulo": "Enviar bolas e cura entre contas",
    "texto": "Em Contas vinculadas, agora você também envia Poké Bolas e itens de cura, como Poções, Reviver e Leite Moomoo, para as suas outras contas. Só vão as unidades livres: as restritas continuam nesta conta. Antes, a Bolsa do envio escondia todas as Poké Bolas e todos os itens de cura, mesmo os livres."
   },
   {
    "cat": "ajuste",
    "titulo": "Entrada da Invasão pelo nível",
    "texto": "A entrada da Invasão Lendária agora custa ₽100 por nível do treinador, no lugar dos ₽250.000 fixos. Um treinador nível 300 paga ₽30.000 por entrada. O Passe da Raid continua valendo uma entrada.",
    "mudancas": [
     {
      "o": "Entrada",
      "antes": "₽250.000",
      "depois": "₽100 por nível do treinador"
     }
    ]
   }
  ],
  "original": "🛠️ Notas da atualização — 28/11/2026\n✨ Novidades\n• Ao anunciar, escolha Vender por: só gold, só gemas ou gold e gemas. A compra e as ofertas seguem essa escolha: um anúncio só em gemas só recebe gemas. E uma oferta precisa pagar pelo menos 70% do preço; a tela de mandar oferta mostra o mínimo.\n• Agora a guilda pode ter até 5 vice-líderes, e não só 1. O líder nomeia e tira cada um na aba Membros, e a guilda mostra todos no topo. Cada vice tem os poderes de antes: convidar, aceitar pedidos, expulsar, recrutamento, anúncio e Raid. Se o líder sair, assume o vice há mais tempo no cargo.\n• Para aceitar uma oferta abaixo do preço do anúncio, o vendedor marca a caixinha \"Entendi que esta oferta paga X% do preço e quero vender mesmo assim\". Sem ela, a venda não acontece.\n• Até segunda, 30/11, ao meio-dia, a Loja de Diamantes tem o Pacote Black Friday: Exp. Share, Boost de XP, Boost de shiny e AFK Balls pela metade do preço, em três tamanhos. Todos trazem de bônus 1 skin de Treinador à sua escolha. É uma compra só por conta. Não vale na China.\n• Na Ficha do Pokémon, clique no nome do Pokémon para abrir a página da espécie na Poképédia. Ao passar o mouse, aparece “Ver na Poképédia”.\n• Anúncio novo, ou com preço novo, aparece no mercado depois de 10 segundos. A página manda no máximo uma compra a cada 2,5 s. Compras automáticas levam bloqueio do mercado, das gemas, do saque e das trocas. Preço abaixo da metade da média de 24 h pede confirmação.\n• Além da Invasão de quarta às 20h, agora pode haver Invasões Lendárias extras em outros dias, às vezes com entrada grátis para todos. O aviso chega no chat 1 hora antes, e a aba RAIDS mostra o dia, a hora e o preço.\n• A Invasão Lendária agora acontece numa arena do elemento de cada lendário, como a Cratera do Moltres e a Gruta do Mar do Kyogre. E as arenas do Gigantamax da guilda foram refeitas: uma para cada elemento.\n• Quando o lendário é derrotado, a primeira tela agora é o ranking da raid: todos os treinadores que lutaram, do maior dano para o menor, com a caixa e as AFK Balls que cada um ganhou e quem já capturou. Em SUAS RAIDS LENDÁRIAS, o ranking de cada raid fica guardado e abre pela etapa Ranking.\n🔧 Ajustes\n• O jogo agora guarda no seu aparelho os sprites, mapas, roupas e ícones, e não pergunta mais por cada um a cada vez. Entrar numa área nova, trocar de mapa ou abrir a Pokédex fica mais leve, principalmente para quem joga de longe. Obrigado ao jogador que mediu isso da China!\n• O Poké Mart agora paga no mínimo ₽6.000 por Chikorita, Cyndaquil, Totodile e Larvitar que você capturou. A captura continua igual.\n• No PC das Contas vinculadas, o Pokémon clicado abre uma ficha grande com Tier, IV total, os seis IVs nas cores do PC (31 dourado, 28 a 30 roxo, 22 a 27 azul), tipo, favorito, shiny, Doce Dourado, Boost e a data de captura. As setas da ficha, ou ← e → do teclado, passam para o próximo sem fechar.\n• Na lista, cada Pokémon mostra o IV total e uma faixa na cor da Tier.\n• Nomes grandes, como os dos Mega, aparecem inteiros.\n• Em Dinheiro, o dinheiro ganhou o ícone de moedas do menu do treinador.\n• Em Contas vinculadas, agora você também envia Poké Bolas e itens de cura, como Poções, Reviver e Leite Moomoo, para as suas outras contas. Só vão as unidades livres: as restritas continuam nesta conta.\n• Antes, a Bolsa do envio escondia todas as Poké Bolas e todos os itens de cura, mesmo os livres.\n• A entrada da Invasão Lendária agora custa ₽100 por nível do treinador, no lugar dos ₽250.000 fixos. Um treinador nível 300 paga ₽30.000 por entrada. O Passe da Raid continua valendo uma entrada.",
  "impacto": {
   "calculado": false,
   "motivo": "O anúncio não diz como era antes, então não dá para medir quem mudou de tier."
  }
 },
 {
  "id": "2026-11-26",
  "data": "2026-11-26",
  "titulo": "Molduras da Ranqueada",
  "fonte": "#anuncios do pokeAFK, 26/11 às 02:59",
  "resumo": "Cada liga da Ranqueada ganha emblema e moldura, e o time da Ranqueada fica protegido.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Emblemas e molduras por liga",
    "texto": "Cada liga da Ranqueada agora tem o seu emblema e a sua moldura, do Bronze ao Mestre, que brilha com coroas e cristais de ametista. A moldura envolve o seu cartão no perfil e na ficha. As molduras são de cada temporada (S1, S2...) e ficam liberadas para sempre a cada liga alcançada, mesmo se você cair depois. Você começa a S1 com a da sua liga atual, até Diamante. Escolha qualquer uma delas, ou nenhuma, no Guarda-Roupa. Quem chegar à liga Mestre a partir de agora ganha a moldura dela e o título Mestre PvP daquela temporada, para sempre. Use no Guarda-Roupa, em Títulos."
   },
   {
    "cat": "novo",
    "titulo": "Time da Ranqueada",
    "texto": "Em PVP > RANQUEADA, escolha até 6 Pokémon da sua equipe ou dos favoritos ★ do PC, na ordem da luta. Ao salvar, eles ganham a estrela e ficam protegidos de venda no Poké Mart e de troca. Quem vai para a creche, o laboratório ou o mercado sai dela, e o jogo avisa antes."
   },
   {
    "cat": "ajuste",
    "titulo": "Conteúdo das caixas",
    "texto": "As caixas Bronze, Silver, Gold, Platinum, Diamond e Gigantamax mostram tudo o que pode vir, do Comum ao Lendário. A lista aparece nos detalhes do item no MERCADO e na BOLSA, e na página de cada caixa na Poképédia. A raridade sai da mesma tabela do sorteio: Comum vem com mais frequência, Lendário é o mais difícil. Cada caixa continua dando 1 prêmio."
   },
   {
    "cat": "correcao",
    "titulo": "Tentativa de captura de 25/11 devolvida",
    "texto": "Quem deu dano na invasão lendária de 25/11 e ficou sem a tentativa de captura por um erro do servidor ganha a tentativa ao entrar no jogo. Aparece o aviso Captura do lendário disponível: escolha a bola em BOSSES > RAIDS. Mesma chance de antes, uma tentativa por conta."
   }
  ],
  "original": "🛠️ Notas da atualização — 26/11/2026\n✨ Novidades\n• Cada liga da Ranqueada agora tem o seu emblema e a sua moldura, do Bronze ao Mestre, que brilha com coroas e cristais de ametista. A moldura envolve o seu cartão no perfil e na ficha.\n• As molduras são de cada temporada (S1, S2...) e ficam liberadas para sempre a cada liga alcançada, mesmo se você cair depois. Você começa a S1 com a da sua liga atual, até Diamante. Escolha qualquer uma delas, ou nenhuma, no Guarda-Roupa.\n• Quem chegar à liga Mestre a partir de agora ganha a moldura dela e o título Mestre PvP daquela temporada, para sempre. Use no Guarda-Roupa, em Títulos.\n• Em PVP > RANQUEADA, escolha até 6 Pokémon da sua equipe ou dos favoritos ★ do PC, na ordem da luta. Ao salvar, eles ganham a estrela e ficam protegidos de venda no Poké Mart e de troca. Quem vai para a creche, o laboratório ou o mercado sai dela, e o jogo avisa antes.\n🔧 Ajustes\n• As caixas Bronze, Silver, Gold, Platinum, Diamond e Gigantamax mostram tudo o que pode vir, do Comum ao Lendário. A lista aparece nos detalhes do item no MERCADO e na BOLSA, e na página de cada caixa na Poképédia.\n• A raridade sai da mesma tabela do sorteio: Comum vem com mais frequência, Lendário é o mais difícil. Cada caixa continua dando 1 prêmio.\n✅ Correções\n• Quem deu dano na invasão lendária de 25/11 e ficou sem a tentativa de captura por um erro do servidor ganha a tentativa ao entrar no jogo. Aparece o aviso Captura do lendário disponível: escolha a bola em BOSSES > RAIDS. Mesma chance de antes, uma tentativa por conta.",
  "impacto": null
 },
 {
  "id": "2026-11-25",
  "data": "2026-11-25",
  "titulo": "Contas vinculadas e oito castelos",
  "fonte": "#anuncios do pokeAFK, 25/11 às 09:08",
  "resumo": "Contas vinculadas, oito castelos em Kanto, ROTA AUTOMÁTICA em Hoenn e Pokémon de Hoenn valendo mais no Poké Mart.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Contas vinculadas",
    "texto": "No menu do treinador, em Contas vinculadas, junte até 4 contas suas. Entre elas você manda Pokémon do PC, itens, dinheiro, diamantes e gemas na hora, mesmo com a outra conta fora do jogo, e troca de conta com um clique em Jogar. Para vincular, gere o código numa conta e digite na outra: ele muda a cada 30 segundos. Ou toque em + e escreva o nome da outra conta: se ela tiver e-mail confirmado, o código chega lá. Não chegou? Olhe no Spam ou Lixo eletrônico, ou use o código na tela. O vínculo é para sempre, e cada conta entra em um grupo só. Nunca passe o seu código: quem digita o código de outra pessoa entra no grupo dela. Caiu num golpe? Fale com o suporte. Não podem ser enviados: Pokémon da equipe, Poké Bolas, itens de cura, itens restritos e os diamantes Gift. Só os diamantes comprados vão. Jogar troca de conta na mesma página. Na primeira vez em cada aparelho, ele pede a senha da outra conta uma vez. A troca com amigos continua como sempre.",
    "mudancas": [
     {
      "o": "Contas por grupo",
      "depois": "até 4"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Oito castelos",
    "texto": "A Guerra de Castelo agora tem oito castelos, um em cada cidade de ginásio de Kanto: Pewter, Cerulean, Vermilion, Celadon, Fuchsia, Saffron, Cinnabar e Viridian. A bandeira de cada cidade leva você ao castelo dela. Cada castelo tem a sua Sala do Tesouro, a sua caça, o seu Baú, o seu Criador e o seu Onix de Cristal."
   },
   {
    "cat": "novo",
    "titulo": "Página do Crystal Onix",
    "texto": "A POKÉPÉDIA ganhou a página do Crystal Onix: tipo Cristal, fraquezas e resistências, golpes, status, como conseguir e por que ele não evolui. Ele também aparece na página do Onix, como variante rara, na lista de Pokémon e na busca: procure por Crystal Onix ou por cristal."
   },
   {
    "cat": "novo",
    "titulo": "Skin Luffy Gear 5",
    "texto": "A nova skin do momento na loja de diamantes, em Outfits, Multiverso: o Luffy Gear 5, feito por um pixel artist, com arte própria para andar, correr, surfar, pescar e mergulhar. Custa 20 diamantes e é sua para sempre, no guarda-roupa. A cada poucos dias, uma skin nova ganha o destaque no topo do Multiverso. As que já passaram continuam à venda.",
    "mudancas": [
     {
      "o": "Preço",
      "depois": "20 diamantes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "ROTA AUTOMÁTICA em Hoenn",
    "texto": "No MAPA > NPCs, aba Hoenn, aperte ROTA AUTOMÁTICA: seu treinador corre de treinador em treinador e luta no automático, como em Kanto e Johto. Em Hoenn, cada treinador leva no mínimo 65 segundos, contando a caminhada e a luta. Preço por dia: Littleroot a Rustboro ₽79.800, Dewford e Granite Cave ₽84.300, Slateport a Verdanturf ₽89.600, Mt. Chimney a Fallarbor ₽94.700. Rota 118 a Fortree ₽574.800, Lilycove a Mossdeep ₽962.400, Sootopolis e os mares do sul ₽1.318.700, Victory Road ₽331.500. Hoenn inteira: ₽3.535.800. Johto inteira agora sai por ₽2.796.700. Quando a luta acaba antes dos 65 segundos, a faixa do topo mostra quanto falta para o próximo desafio. Os treinadores na água pedem o Surf e um Pokémon do tipo Água na equipe. Sem ele, a janela da rota avisa quantos ficam de fora antes de você pagar.",
    "mudancas": [
     {
      "o": "Hoenn inteira",
      "depois": "₽3.535.800 por dia"
     },
     {
      "o": "Johto inteira",
      "depois": "₽2.796.700 por dia"
     },
     {
      "o": "Tempo mínimo por treinador",
      "depois": "65 s"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Fan site chinês",
    "texto": "O jogador kumaa fez um fan site não oficial da Poképédia para a comunidade chinesa. Quem abre a Poképédia em chinês vê uma faixa vermelha no alto da página com o link para o site dele."
   },
   {
    "cat": "novo",
    "titulo": "Golpes com poder na Poképédia",
    "texto": "Na página de cada Pokémon, os golpes por nível e por TM mostram o poder, a precisão e o que cada golpe faz no combate. No celular, cada golpe vira um cartão, sem arrastar a tabela para o lado."
   },
   {
    "cat": "novo",
    "titulo": "Aviso da Toca Gigantamax",
    "texto": "Quando a Toca Gigantamax da sua guilda abre, uma janela avisa todo mundo da guilda que está online: o chefe do dia, a hora da luta, quantos já entraram e o FRACO CONTRA. É só clicar em ENTRAR NA TOCA. A contagem sobe ao vivo: \"Luta às 20:30 · 8 de 15 já entraram!\". O tipo que causa 4× de dano no chefe ganha o selo 4×, na janela e na aba RAID da guilda. A janela aparece uma vez por raid. \"Agora não\" fecha de vez e, se você estiver numa batalha, ela espera a luta acabar. Tem um som próprio, que dá para desligar em CONFIGURAÇÕES > ÁUDIO > Raid da guilda."
   },
   {
    "cat": "ajuste",
    "titulo": "Chat com tradução automática",
    "texto": "No MUNDO e no COMÉRCIO, todo mundo conversa junto, com tradução automática. O botão ao lado do campo deixa só o seu chat, e quem marcar você com @ ainda aparece. A aba INTERNACIONAL saiu; a AJUDA fica no seu idioma."
   },
   {
    "cat": "ajuste",
    "titulo": "RANKING refeito",
    "texto": "O RANKING foi refeito. O Hall da Glória mostra quem lidera cada disputa e a sua posição. Novos: Poder, Jornada, Pesca, Castelos, XP da semana e Força dos clãs. Os shinies agora são dos maiores colecionadores, com a vitrine de cada um."
   },
   {
    "cat": "ajuste",
    "titulo": "Cápsulas dos lendários",
    "texto": "Ao conseguir o item do chefe da Invasão Lendária, você recebe a cápsula daquela espécie. Cada um dos 17 lendários tem ícone e pilha próprios na bolsa e pode ser anunciado pelo nome no RMT."
   },
   {
    "cat": "ajuste",
    "titulo": "Bandeira aguenta 2.000 golpes",
    "texto": "Na Guerra de Castelo, a bandeira agora aguenta 2000 golpes, não mais 500. Cada golpe continua tirando 1. Um ataque em massa no último minuto não derruba mais a bandeira em segundos, e a defesa tem tempo de reagir. Quando uma guilda quebra a bandeira, todos os jogadores das outras guildas saem do castelo e descansam 2 minutos antes de poder voltar. O Retorno Rápido não encurta esse descanso.",
    "mudancas": [
     {
      "o": "Vida da bandeira",
      "antes": "500",
      "depois": "2.000"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Poképédia em 7 idiomas",
    "texto": "A Poképédia abre no idioma do jogo, ou no do navegador para quem ainda não escolheu, nas 7 línguas. Pokémon, golpes e lugares aparecem com o nome oficial de cada idioma, a busca acha pelo nome no seu idioma e o idioma também pode ser trocado no alto da página."
   },
   {
    "cat": "ajuste",
    "titulo": "Ginásios e missões na Poképédia",
    "texto": "Os ginásios mostram o time inteiro de cada líder, com a Elite dos Quatro e o Campeão. O guia de missões traz as 34 missões de Hoenn com os números novos, e entraram a caça dos castelos, a Raid só para quem contribuiu e a curva do treinador depois do 225."
   },
   {
    "cat": "ajuste",
    "titulo": "Rota mais rápida na China",
    "texto": "Quem joga da China continental agora se conecta por uma rota mais rápida, em Hong Kong, sem precisar fazer nada. Nos testes do horário de pico, a conexão ficou de 30% a 60% mais rápida e as travadas de vários segundos sumiram. Se a rota falhar, o jogo usa o caminho de antes na hora."
   },
   {
    "cat": "buff",
    "titulo": "Pokémon de Hoenn valem mais no Poké Mart",
    "tierList": true,
    "texto": "Os Pokémon de Hoenn que vêm no Nv. 15 e no Nv. 30, capturados a partir de agora, valem bem mais no Poké Mart: um Treecko, Torchic, Mudkip ou Bagon sai por ₽64 mil, e um Zigzagoon por ₽43 mil. Os que você já tinha seguem com o preço de antes. A captura continua igual.",
    "mudancas": [
     {
      "o": "Treecko, Torchic, Mudkip, Bagon",
      "depois": "₽64 mil"
     },
     {
      "o": "Zigzagoon",
      "depois": "₽43 mil"
     }
    ],
    "pokemon": [
     252,
     255,
     258,
     371,
     263
    ],
    "obs": "Vale para os capturados a partir de 25/11. Confere com os dados do jogo de hoje: piso de Hoenn de ₽135 mil (linhas fortes) e ₽90 mil, com 50% de repasse, dá ₽64 mil e ₽43 mil. O anúncio não diz o preço de antes, então o impacto não é calculado."
   },
   {
    "cat": "correcao",
    "titulo": "Missão 26 conta as sete caças",
    "texto": "Na missão 26, As brasas da Burned Tower, as caças de Magby e de Shuckle do subsolo não contavam. Agora todas as sete caças da Burned Tower contam para os 2.000 Pokémon, e as duas aparecem em ONDE CAÇAR."
   },
   {
    "cat": "correcao",
    "titulo": "Crystal Onix no Analisador",
    "texto": "Na ANÁLISE DA CAÇA, o Exp. Share e os Buffs dos Pokémon mostravam um Crystal Onix como um Onix comum. Agora aparecem a arte de cristal e o nome certo."
   },
   {
    "cat": "correcao",
    "titulo": "Painel da raid",
    "texto": "Com o mouse no menu de cima, o painel com a vida do chefe da raid descia atrasado e voltava aos pulos. Agora ele desce e sobe junto com o menu. A barrinha de CAPTURA e XP parou de tremer e fica parada no canto."
   },
   {
    "cat": "correcao",
    "titulo": "ROTA AUTOMÁTICA avisa da água",
    "texto": "Sem um Pokémon do tipo Água na equipe, o Surf não funciona, e a ROTA AUTOMÁTICA pulava sem explicação os treinadores do outro lado da água. Agora a janela da rota avisa quantos deles serão pulados, e o registro do jogo repete o aviso ao começar e ao terminar a rota."
   },
   {
    "cat": "correcao",
    "titulo": "ROTA AUTOMÁTICA continua depois de recarregar",
    "texto": "Se a página recarregar no meio da ROTA AUTOMÁTICA (um F5, ou a atualização do jogo), a rota continua sozinha do treinador em que estava. Antes ela parava e o treinador ficava parado no mapa. Uma batalha em andamento termina no automático e conta normalmente: vencida, a rota segue para o próximo; perdida, aquele treinador fica para outra tentativa. Nada é cobrado de novo: o trecho continua pago até a virada do dia."
   },
   {
    "cat": "correcao",
    "titulo": "Natureza traduzida",
    "texto": "Na ficha do Pokémon e no laboratório de natureza, a linha do que a natureza sobe e desce, como +Ataque · −At. esp., ficava em português. Em chinês, as plaquinhas da luta (ATQ, DEF, VEL...) também. Agora as duas aparecem na língua do jogo, como +攻击 · −特攻."
   }
  ],
  "original": "🛠️ Notas da atualização — 25/11/2026\n✨ Novidades\n• No menu do treinador, em Contas vinculadas, junte até 4 contas suas. Entre elas você manda Pokémon do PC, itens, dinheiro, diamantes e gemas na hora, mesmo com a outra conta fora do jogo, e troca de conta com um clique em Jogar.\n• Para vincular, gere o código numa conta e digite na outra: ele muda a cada 30 segundos. Ou toque em + e escreva o nome da outra conta: se ela tiver e-mail confirmado, o código chega lá. Não chegou? Olhe no Spam ou Lixo eletrônico, ou use o código na tela.\n• O vínculo é para sempre, e cada conta entra em um grupo só. Nunca passe o seu código: quem digita o código de outra pessoa entra no grupo dela. Caiu num golpe? Fale com o suporte.\n• Não podem ser enviados: Pokémon da equipe, Poké Bolas, itens de cura, itens restritos e os diamantes Gift. Só os diamantes comprados vão.\n• Jogar troca de conta na mesma página. Na primeira vez em cada aparelho, ele pede a senha da outra conta uma vez.\n• A troca com amigos continua como sempre.\n• A Guerra de Castelo agora tem oito castelos, um em cada cidade de ginásio de Kanto: Pewter, Cerulean, Vermilion, Celadon, Fuchsia, Saffron, Cinnabar e Viridian. A bandeira de cada cidade leva você ao castelo dela.\n• Cada castelo tem a sua Sala do Tesouro, a sua caça, o seu Baú, o seu Criador e o seu Onix de Cristal.\n• A POKÉPÉDIA ganhou a página do Crystal Onix: tipo Cristal, fraquezas e resistências, golpes, status, como conseguir e por que ele não evolui.\n• Ele também aparece na página do Onix, como variante rara, na lista de Pokémon e na busca: procure por Crystal Onix ou por cristal.\n• A nova skin do momento na loja de diamantes, em Outfits, Multiverso: o Luffy Gear 5, feito por um pixel artist, com arte própria para andar, correr, surfar, pescar e mergulhar. Custa 20 diamantes e é sua para sempre, no guarda-roupa.\n• A cada poucos dias, uma skin nova ganha o destaque no topo do Multiverso. As que já passaram continuam à venda.\n• No MAPA > NPCs, aba Hoenn, aperte ROTA AUTOMÁTICA: seu treinador corre de treinador em treinador e luta no automático, como em Kanto e Johto. Em Hoenn, cada treinador leva no mínimo 65 segundos, contando a caminhada e a luta.\n• Preço por dia: Littleroot a Rustboro ₽79.800, Dewford e Granite Cave ₽84.300, Slateport a Verdanturf ₽89.600, Mt. Chimney a Fallarbor ₽94.700.\n• Rota 118 a Fortree ₽574.800, Lilycove a Mossdeep ₽962.400, Sootopolis e os mares do sul ₽1.318.700, Victory Road ₽331.500. Hoenn inteira: ₽3.535.800. Johto inteira agora sai por ₽2.796.700.\n• Quando a luta acaba antes dos 65 segundos, a faixa do topo mostra quanto falta para o próximo desafio.\n• Os treinadores na água pedem o Surf e um Pokémon do tipo Água na equipe. Sem ele, a janela da rota avisa quantos ficam de fora antes de você pagar.\n• O jogador kumaa fez um fan site não oficial da Poképédia para a comunidade chinesa. Quem abre a Poképédia em chinês vê uma faixa vermelha no alto da página com o link para o site dele.\n• Na página de cada Pokémon, os golpes por nível e por TM mostram o poder, a precisão e o que cada golpe faz no combate. No celular, cada golpe vira um cartão, sem arrastar a tabela para o lado.\n• Quando a Toca Gigantamax da sua guilda abre, uma janela avisa todo mundo da guilda que está online: o chefe do dia, a hora da luta, quantos já entraram e o FRACO CONTRA. É só clicar em ENTRAR NA TOCA.\n• A contagem sobe ao vivo: \"Luta às 20:30 · 8 de 15 já entraram!\".\n• O tipo que causa 4× de dano no chefe ganha o selo 4×, na janela e na aba RAID da guilda.\n• A janela aparece uma vez por raid. \"Agora não\" fecha de vez e, se você estiver numa batalha, ela espera a luta acabar.\n• Tem um som próprio, que dá para desligar em CONFIGURAÇÕES > ÁUDIO > Raid da guilda.\n🔧 Ajustes\n• No MUNDO e no COMÉRCIO, todo mundo conversa junto, com tradução automática. O botão ao lado do campo deixa só o seu chat, e quem marcar você com @ ainda aparece. A aba INTERNACIONAL saiu; a AJUDA fica no seu idioma.\n• O RANKING foi refeito. O Hall da Glória mostra quem lidera cada disputa e a sua posição. Novos: Poder, Jornada, Pesca, Castelos, XP da semana e Força dos clãs. Os shinies agora são dos maiores colecionadores, com a vitrine de cada um.\n• Ao conseguir o item do chefe da Invasão Lendária, você recebe a cápsula daquela espécie. Cada um dos 17 lendários tem ícone e pilha próprios na bolsa e pode ser anunciado pelo nome no RMT.\n• Na Guerra de Castelo, a bandeira agora aguenta 2000 golpes, não mais 500. Cada golpe continua tirando 1. Um ataque em massa no último minuto não derruba mais a bandeira em segundos, e a defesa tem tempo de reagir.\n• Quando uma guilda quebra a bandeira, todos os jogadores das outras guildas saem do castelo e descansam 2 minutos antes de poder voltar. O Retorno Rápido não encurta esse descanso.\n• A Poképédia abre no idioma do jogo, ou no do navegador para quem ainda não escolheu, nas 7 línguas. Pokémon, golpes e lugares aparecem com o nome oficial de cada idioma, a busca acha pelo nome no seu idioma e o idioma também pode ser trocado no alto da página.\n• Os ginásios mostram o time inteiro de cada líder, com a Elite dos Quatro e o Campeão. O guia de missões traz as 34 missões de Hoenn com os números novos, e entraram a caça dos castelos, a Raid só para quem contribuiu e a curva do treinador depois do 225.\n• Quem joga da China continental agora se conecta por uma rota mais rápida, em Hong Kong, sem precisar fazer nada. Nos testes do horário de pico, a conexão ficou de 30% a 60% mais rápida e as travadas de vários segundos sumiram. Se a rota falhar, o jogo usa o caminho de antes na hora.\n• Os Pokémon de Hoenn que vêm no Nv. 15 e no Nv. 30, capturados a partir de agora, valem bem mais no Poké Mart: um Treecko, Torchic, Mudkip ou Bagon sai por ₽64 mil, e um Zigzagoon por ₽43 mil. Os que você já tinha seguem com o preço de antes. A captura continua igual.\n✅ Correções\n• Na missão 26, As brasas da Burned Tower, as caças de Magby e de Shuckle do subsolo não contavam. Agora todas as sete caças da Burned Tower contam para os 2.000 Pokémon, e as duas aparecem em ONDE CAÇAR.\n• Na ANÁLISE DA CAÇA, o Exp. Share e os Buffs dos Pokémon mostravam um Crystal Onix como um Onix comum. Agora aparecem a arte de cristal e o nome certo.\n• Com o mouse no menu de cima, o painel com a vida do chefe da raid descia atrasado e voltava aos pulos. Agora ele desce e sobe junto com o menu. A barrinha de CAPTURA e XP parou de tremer e fica parada no canto.\n• Sem um Pokémon do tipo Água na equipe, o Surf não funciona, e a ROTA AUTOMÁTICA pulava sem explicação os treinadores do outro lado da água. Agora a janela da rota avisa quantos deles serão pulados, e o registro do jogo repete o aviso ao começar e ao terminar a rota.\n• Se a página recarregar no meio da ROTA AUTOMÁTICA (um F5, ou a atualização do jogo), a rota continua sozinha do treinador em que estava. Antes ela parava e o treinador ficava parado no mapa.\n• Uma batalha em andamento termina no automático e conta normalmente: vencida, a rota segue para o próximo; perdida, aquele treinador fica para outra tentativa.\n• Nada é cobrado de novo: o trecho continua pago até a virada do dia.\n• Na ficha do Pokémon e no laboratório de natureza, a linha do que a natureza sobe e desce, como +Ataque · −At. esp., ficava em português. Em chinês, as plaquinhas da luta (ATQ, DEF, VEL...) também. Agora as duas aparecem na língua do jogo, como +攻击 · −特攻.",
  "impacto": {
   "calculado": false,
   "motivo": "O anúncio não diz como era antes, então não dá para medir quem mudou de tier."
  }
 },
 {
  "id": "2026-11-24",
  "data": "2026-11-24",
  "titulo": "Gemas e RMT",
  "fonte": "#anuncios do pokeAFK, 24/11",
  "resumo": "O Mercado passa a negociar em gemas, com depósito e saque em USDT; os treinadores de Hoenn pagam menos XP e o AUTO usa clima com 1 inimigo.",
  "nota": "O fim das Novidades veio cortado na cópia do Discord (texto do Crystal Onix).",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Diamantes com USDT",
    "texto": "Na LOJA DE DIAMANTES, Comprar diamantes com USDT continua com o mesmo endereço de antes. Cada 1 USDT recebido vira 10 diamantes. Esses diamantes servem só na loja: nunca viram gemas, não vão ao MERCADO, não podem ser sacados e não entram na migração. As gemas têm um endereço novo, em GEMAS > DEPOSITAR. Mande sempre para o endereço da tela que você abriu. A compra com cartão, em dólar ou euro, também dá diamantes: 100 diamantes por 11 USDT recebidos. Gemas nunca viram diamantes, e diamantes nunca viram gemas. A única exceção é a migração de diamantes para gemas, que abre uma vez só, por 36 horas.",
    "mudancas": [
     {
      "o": "1 USDT",
      "depois": "10 diamantes"
     },
     {
      "o": "Cartão",
      "depois": "100 diamantes por 11 USDT"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Comprar e vender gemas",
    "texto": "No MERCADO, o cartão Comprar ou vender gemas: venda suas gemas por ₽ ou compre gemas com ₽ de outros treinadores. Abre quando a migração de diamantes terminar. Vender: as gemas saem do seu saldo e ficam no anúncio. Comprar: o ₽ sai do seu saldo e fica na ordem. Cancele quando quiser: o que estava preso volta na hora. Quem recebe gemas paga 10% em gemas, que somem: compra 100, recebe 90. Quem recebe ₽ paga 5% em ₽. De 10 em 10 gemas, de 100 a 10.000 por anúncio. Dá para comprar ou vender só uma parte de um anúncio, a partir de 100 gemas ou o que sobrou.",
    "mudancas": [
     {
      "o": "Taxa de quem recebe gemas",
      "depois": "10%"
     },
     {
      "o": "Taxa de quem recebe ₽",
      "depois": "5%"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "25% de desconto em um boost",
    "texto": "Para comemorar o RMT, todo mundo ganha 25% de desconto em uma compra de boost na LOJA: XP, Drop, Captura ou Shiny, de 1 hora a 30 dias. O desconto vale por 24 horas e para uma única compra, então escolha com atenção."
   },
   {
    "cat": "novo",
    "titulo": "Gemas no Mercado, depósito e saque",
    "texto": "O MERCADO agora vende em ₽ ou em gemas. Gemas entram por depósito em USDT e saem pelo saque em USDT, com 10% de taxa e revisão da equipe. Diamantes ficam só para a loja. Nas primeiras 36 horas, peça a migração dos seus diamantes para gemas: a equipe confere cada conta. Migração: o selo MIGRAÇÃO, ao lado do AUTO, conta as 36 horas e abre a janela; ele só aparece para quem tem mais de um diamante que pode migrar. Até 500 por conta, a R$ 0,60 cada no dólar do dia (acima disso, marque Preciso de mais). Depois das 36 horas, ela não abre de novo. Depósito e saque em USDT, na rede que a tela mostrar (Solana ou BNB Smart Chain, BEP20). Saque a partir de 1.000 gemas, com 10% de taxa. Se o saque for pago ou recusado com você fora do jogo, o aviso aparece quando você entrar, e a decisão fica no histórico de SACAR. Conta com saque recusado pela equipe fica sem usar gemas até a equipe liberar: não compra nem faz oferta com gemas no MERCADO e não negocia gemas por ₽. Comprar itens e Pokémon em ₽ continua. As carteiras do projeto aparecem na janela GEMAS com o saldo em USDT, para qualquer um conferir no explorador. Não envie USDT para elas: só o endereço da sua conta, em DEPOSITAR, vira gemas. Gemas nunca viram diamantes, e diamantes nunca viram gemas: a migração é a única exceção. Diamantes se compram na LOJA DE DIAMANTES, por Pix, cartão ou Comprar diamantes com USDT, num endereço só de diamantes. No MERCADO, o preço em gemas vai de 20 a 99.999 por unidade, e quem vende paga 5% de taxa na moeda que o comprador escolher. Os Termos foram atualizados: gemas, saque, migração e o que é erro do jogo ou do jogador. Na primeira vez em DEPOSITAR ou SACAR, você aceita os Termos do pokeAFK e os da PayPlayer, a empresa que guarda o USDT.",
    "mudancas": [
     {
      "o": "Migração",
      "depois": "até 500 diamantes, a R$ 0,60 cada"
     },
     {
      "o": "Saque",
      "depois": "a partir de 1.000 gemas, 10% de taxa"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "PULAR PARA O FIM no Cassino",
    "texto": "No Cassino de Celadon, quando você joga vários giros seguidos, o botão PULAR PARA O FIM faz os giros que faltam sem a animação. No fim, uma tela mostra tudo o que você ganhou em todas as rodadas. Cada giro continua com o seu próprio sorteio e o seu prêmio. A tela de resultado mostra quanto você apostou, o dinheiro ganho, cada item com o seu valor e o resultado, e dá para vender os itens dali mesmo. Mil giros saem em poucos segundos, e o PARAR continua valendo durante o pulo. Nos giros seguidos, a máquina só para para comemorar prêmio raro e o pote. Os outros prêmios aparecem na linha embaixo da máquina, e a sequência continua sem esperar e mais leve."
   },
   {
    "cat": "novo",
    "titulo": "Crystal Onix do tipo Cristal",
    "texto": "O Crystal Onix capturado agora é do tipo Cristal, só dele, com golpes próprios e um card de cristal. A força continua a de um shiny: 1,5 vez a de um Onix.…",
    "mudancas": [
     {
      "o": "Força",
      "depois": "1,5× a de um Onix"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Castelo cheio mais leve",
    "texto": "Com o castelo cheio, você vê os 30 lutadores mais perto de você. Os golpes dos outros só aparecem quando vêm na sua direção. Assim a guerra fica mais leve, principalmente no celular."
   },
   {
    "cat": "nerf",
    "titulo": "Menos XP nos treinadores de Hoenn",
    "texto": "Os treinadores e os líderes de ginásio de Hoenn pagavam XP demais e deixavam a caça para trás. Agora pagam um pouco mais que os de Johto, e a caça volta a ser a principal forma de subir de nível. Cada líder de ginásio de Hoenn dá até 25% mais XP que o líder de Johto da mesma insígnia. Os outros treinadores de Hoenn dão cerca de 10% mais XP que os de Johto. O XP da Elite 4, do Campeão, das missões, de Kanto e de Johto não muda. Todos os treinadores continuam no mapa, e ninguém perde nível nem XP já ganho.",
    "mudancas": [
     {
      "o": "Líder de Hoenn",
      "depois": "até 25% acima do de Johto"
     },
     {
      "o": "Outros treinadores",
      "depois": "cerca de 10% acima dos de Johto"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Aba RAIDS refeita",
    "texto": "A aba RAIDS, o aviso da invasão e as telas de recompensas e de captura foram refeitas. Em SUAS RAIDS LENDÁRIAS, cada raid que você jogou mostra o lendário, a data, o seu dano e o resultado da captura, com o botão para ver as recompensas ou tentar capturar. Antes da invasão, o painel não mostra mais qual lendário vem: ele aparece na hora em que a invasão abre. Mecânicas, Poképédia e o aviso de 24 horas também guardam a surpresa."
   },
   {
    "cat": "buff",
    "titulo": "AUTO usa clima com 1 inimigo",
    "texto": "No AUTOMÁTICO, Rain Dance, Sunny Day, Sandstorm e Hail saem assim que a recarga acaba e o clima anterior termina, mesmo com 1 só inimigo. Antes, ele esperava 3 ou mais. Um Pokémon com Thunder, SolarBeam ou Weather Ball também usa o clima que ajuda esse golpe, mesmo sem ser do tipo.",
    "mudancas": [
     {
      "o": "Inimigos para usar clima",
      "antes": "3 ou mais",
      "depois": "1"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Prêmio do Crystal Onix",
    "texto": "Vencendo o Crystal Onix na Sala do Tesouro, 5 sorteados entre quem estava na luta ganham uma Platinum Box cada, a mesma caixa que do 9º ao 20º lugar ganham na Raid do Articuno. Abra na BOLSA ou venda no mercado. O prêmio não dá mais diamantes."
   },
   {
    "cat": "ajuste",
    "titulo": "Passos em pacote",
    "texto": "Quando muita gente anda no mesmo mapa, os passos dos outros treinadores chegam juntos, num pacote só. O jogo gasta bem menos internet e trava menos nos mapas lotados."
   },
   {
    "cat": "ajuste",
    "titulo": "Aviso do Relay Privado",
    "texto": "Quem entra pelo Safari do iPhone com o Relay Privado do iCloud ligado continua recusado, porque ele conta como VPN. Agora o aviso diz isso e mostra onde desligar, ou sugere abrir o jogo pelo Chrome."
   },
   {
    "cat": "correcao",
    "titulo": "Seletor do chat",
    "texto": "Depois da atualização, apareceu ao lado do campo de digitar do chat um seletor que era só da equipe e não fazia nada para os jogadores. Ele saiu da sua tela e o campo voltou a ocupar a linha inteira."
   },
   {
    "cat": "correcao",
    "titulo": "Tentativa de captura guardada",
    "texto": "Quem já tinha usado cinco tentativas de captura em raids anteriores podia perder a tentativa da raid nova. Agora ela fica guardada em BOSSES, aba RAIDS, até você usar."
   },
   {
    "cat": "correcao",
    "titulo": "Idioma do chat",
    "texto": "O chat não reconhecia o idioma de quem entrava e misturava o português com o chinês. Agora cada um fica no seu, e a aba mostra qual está aberto. O botão pequeno ao lado do campo liga o TODOS: você conversa com quem, do outro idioma, também ligou."
   },
   {
    "cat": "correcao",
    "titulo": "AFK Ball no Crystal Onix",
    "texto": "A AFK Ball não sai mais deformada ao ser jogada no Crystal Onix. Se a sua conexão cair nos 20 segundos da captura, ela volta com você. E o cartão só diz que a bola foi jogada quando ela foi mesmo. Se a bola não puder ser jogada, o cartão mostra o motivo e libera o botão enquanto houver tempo. Nenhuma bola é gasta. A chance de cada bola não mudou."
   },
   {
    "cat": "correcao",
    "titulo": "AUTO larga o alvo que não alcança",
    "texto": "Na caça dos Larvitar (Dark Cave), um Larvitar parava bem onde o seu Pokémon cairia ao pular uma terrinha e ficava acertando Earthquake de lá, com o seu Pokémon parado. Agora, no AUTO, depois de 8 segundos sem conseguir tirar vida do alvo, ele larga esse alvo e vai atrás de outro. Vale para todas as caças: o AUTO escolhe o selvagem que consegue alcançar andando, e não o mais perto em linha reta do outro lado de uma pedra.",
    "pokemon": [
     246
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Mercado no celular",
    "texto": "No celular e em telas menores, tocar num item do Mercado agora leva direto aos detalhes e às ofertas, com o botão Comprar à vista. Antes eles abriam embaixo da lista, fora da tela, e parecia que nada tinha acontecido. No MERCADO, na compra de itens, a lista agora tem a sua própria barra de rolagem e termina na altura dos detalhes. Escolher um item lá embaixo mostra os detalhes na hora, sem precisar subir a página. Na compra de um anúncio com várias unidades, os botões −, + e Todas mudam a quantidade sem a tela piscar."
   },
   {
    "cat": "correcao",
    "titulo": "Treinadores nas pontes",
    "texto": "Os treinadores que ficam nas pontes de Hoenn, como os ciclistas da Rota 110, apareciam escondidos embaixo delas. Agora aparecem em cima, onde dá para achar e batalhar. Os Pokémon que surgem numa ponte também não começam mais embaixo d'água."
   },
   {
    "cat": "correcao",
    "titulo": "Botão da raid com relógio atrasado",
    "texto": "Quem estava com o relógio do computador ou do celular atrasado via \"Em luta agora!\" na aba Raid, mas sem o botão Entrar na Toca, só o \"Eu vou!\". Agora a aba segue o relógio do jogo, e o botão aparece na hora certa para todos."
   }
  ],
  "original": "🛠️ Notas da atualização — 24/11/2026\n✨ Novidades\n• Na LOJA DE DIAMANTES, Comprar diamantes com USDT continua com o mesmo endereço de antes. Cada 1 USDT recebido vira 10 diamantes. Esses diamantes servem só na loja: nunca viram gemas, não vão ao MERCADO, não podem ser sacados e não entram na migração.\n• As gemas têm um endereço novo, em GEMAS > DEPOSITAR. Mande sempre para o endereço da tela que você abriu.\n• A compra com cartão, em dólar ou euro, também dá diamantes: 100 diamantes por 11 USDT recebidos.\n• Gemas nunca viram diamantes, e diamantes nunca viram gemas. A única exceção é a migração de diamantes para gemas, que abre uma vez só, por 36 horas.\n• No MERCADO, o cartão Comprar ou vender gemas: venda suas gemas por ₽ ou compre gemas com ₽ de outros treinadores. Abre quando a migração de diamantes terminar.\n• Vender: as gemas saem do seu saldo e ficam no anúncio. Comprar: o ₽ sai do seu saldo e fica na ordem. Cancele quando quiser: o que estava preso volta na hora.\n• Quem recebe gemas paga 10% em gemas, que somem: compra 100, recebe 90. Quem recebe ₽ paga 5% em ₽.\n• De 10 em 10 gemas, de 100 a 10.000 por anúncio. Dá para comprar ou vender só uma parte de um anúncio, a partir de 100 gemas ou o que sobrou.\n• Para comemorar o RMT, todo mundo ganha 25% de desconto em uma compra de boost na LOJA: XP, Drop, Captura ou Shiny, de 1 hora a 30 dias. O desconto vale por 24 horas e para uma única compra, então escolha com atenção.\n• O MERCADO agora vende em ₽ ou em gemas. Gemas entram por depósito em USDT e saem pelo saque em USDT, com 10% de taxa e revisão da equipe. Diamantes ficam só para a loja. Nas primeiras 36 horas, peça a migração dos seus diamantes para gemas: a equipe confere cada conta.\n• Migração: o selo MIGRAÇÃO, ao lado do AUTO, conta as 36 horas e abre a janela; ele só aparece para quem tem mais de um diamante que pode migrar. Até 500 por conta, a R$ 0,60 cada no dólar do dia (acima disso, marque Preciso de mais). Depois das 36 horas, ela não abre de novo.\n• Depósito e saque em USDT, na rede que a tela mostrar (Solana ou BNB Smart Chain, BEP20).\n• Saque a partir de 1.000 gemas, com 10% de taxa. Se o saque for pago ou recusado com você fora do jogo, o aviso aparece quando você entrar, e a decisão fica no histórico de SACAR.\n• Conta com saque recusado pela equipe fica sem usar gemas até a equipe liberar: não compra nem faz oferta com gemas no MERCADO e não negocia gemas por ₽. Comprar itens e Pokémon em ₽ continua.\n• As carteiras do projeto aparecem na janela GEMAS com o saldo em USDT, para qualquer um conferir no explorador. Não envie USDT para elas: só o endereço da sua conta, em DEPOSITAR, vira gemas.\n• Gemas nunca viram diamantes, e diamantes nunca viram gemas: a migração é a única exceção. Diamantes se compram na LOJA DE DIAMANTES, por Pix, cartão ou Comprar diamantes com USDT, num endereço só de diamantes.\n• No MERCADO, o preço em gemas vai de 20 a 99.999 por unidade, e quem vende paga 5% de taxa na moeda que o comprador escolher.\n• Os Termos foram atualizados: gemas, saque, migração e o que é erro do jogo ou do jogador.\n• Na primeira vez em DEPOSITAR ou SACAR, você aceita os Termos do pokeAFK e os da PayPlayer, a empresa que guarda o USDT.\n• No Cassino de Celadon, quando você joga vários giros seguidos, o botão PULAR PARA O FIM faz os giros que faltam sem a animação. No fim, uma tela mostra tudo o que você ganhou em todas as rodadas.\n• Cada giro continua com o seu próprio sorteio e o seu prêmio. A tela de resultado mostra quanto você apostou, o dinheiro ganho, cada item com o seu valor e o resultado, e dá para vender os itens dali mesmo.\n• Mil giros saem em poucos segundos, e o PARAR continua valendo durante o pulo.\n• Nos giros seguidos, a máquina só para para comemorar prêmio raro e o pote. Os outros prêmios aparecem na linha embaixo da máquina, e a sequência continua sem esperar e mais leve.\n• O Crystal Onix capturado agora é do tipo Cristal, só dele, com golpes próprios e um card de cristal. A força continua a de um shiny: 1,5 vez a de um Onix.…\n🔧 Ajustes\n• Com o castelo cheio, você vê os 30 lutadores mais perto de você. Os golpes dos outros só aparecem quando vêm na sua direção. Assim a guerra fica mais leve, principalmente no celular.\n• Os treinadores e os líderes de ginásio de Hoenn pagavam XP demais e deixavam a caça para trás. Agora pagam um pouco mais que os de Johto, e a caça volta a ser a principal forma de subir de nível.\n• Cada líder de ginásio de Hoenn dá até 25% mais XP que o líder de Johto da mesma insígnia.\n• Os outros treinadores de Hoenn dão cerca de 10% mais XP que os de Johto.\n• O XP da Elite 4, do Campeão, das missões, de Kanto e de Johto não muda. Todos os treinadores continuam no mapa, e ninguém perde nível nem XP já ganho.\n• A aba RAIDS, o aviso da invasão e as telas de recompensas e de captura foram refeitas. Em SUAS RAIDS LENDÁRIAS, cada raid que você jogou mostra o lendário, a data, o seu dano e o resultado da captura, com o botão para ver as recompensas ou tentar capturar.\n• Antes da invasão, o painel não mostra mais qual lendário vem: ele aparece na hora em que a invasão abre. Mecânicas, Poképédia e o aviso de 24 horas também guardam a surpresa.\n• No AUTOMÁTICO, Rain Dance, Sunny Day, Sandstorm e Hail saem assim que a recarga acaba e o clima anterior termina, mesmo com 1 só inimigo. Antes, ele esperava 3 ou mais.\n• Um Pokémon com Thunder, SolarBeam ou Weather Ball também usa o clima que ajuda esse golpe, mesmo sem ser do tipo.\n• Vencendo o Crystal Onix na Sala do Tesouro, 5 sorteados entre quem estava na luta ganham uma Platinum Box cada, a mesma caixa que do 9º ao 20º lugar ganham na Raid do Articuno. Abra na BOLSA ou venda no mercado.\n• O prêmio não dá mais diamantes.\n• Quando muita gente anda no mesmo mapa, os passos dos outros treinadores chegam juntos, num pacote só. O jogo gasta bem menos internet e trava menos nos mapas lotados.\n• Quem entra pelo Safari do iPhone com o Relay Privado do iCloud ligado continua recusado, porque ele conta como VPN. Agora o aviso diz isso e mostra onde desligar, ou sugere abrir o jogo pelo Chrome.\n✅ Correções\n• Depois da atualização, apareceu ao lado do campo de digitar do chat um seletor que era só da equipe e não fazia nada para os jogadores. Ele saiu da sua tela e o campo voltou a ocupar a linha inteira.\n• Quem já tinha usado cinco tentativas de captura em raids anteriores podia perder a tentativa da raid nova. Agora ela fica guardada em BOSSES, aba RAIDS, até você usar.\n• O chat não reconhecia o idioma de quem entrava e misturava o português com o chinês. Agora cada um fica no seu, e a aba mostra qual está aberto. O botão pequeno ao lado do campo liga o TODOS: você conversa com quem, do outro idioma, também ligou.\n• A AFK Ball não sai mais deformada ao ser jogada no Crystal Onix. Se a sua conexão cair nos 20 segundos da captura, ela volta com você. E o cartão só diz que a bola foi jogada quando ela foi mesmo.\n• Se a bola não puder ser jogada, o cartão mostra o motivo e libera o botão enquanto houver tempo. Nenhuma bola é gasta.\n• A chance de cada bola não mudou.\n• Na caça dos Larvitar (Dark Cave), um Larvitar parava bem onde o seu Pokémon cairia ao pular uma terrinha e ficava acertando Earthquake de lá, com o seu Pokémon parado. Agora, no AUTO, depois de 8 segundos sem conseguir tirar vida do alvo, ele larga esse alvo e vai atrás de outro.\n• Vale para todas as caças: o AUTO escolhe o selvagem que consegue alcançar andando, e não o mais perto em linha reta do outro lado de uma pedra.\n• No celular e em telas menores, tocar num item do Mercado agora leva direto aos detalhes e às ofertas, com o botão Comprar à vista. Antes eles abriam embaixo da lista, fora da tela, e parecia que nada tinha acontecido.\n• No MERCADO, na compra de itens, a lista agora tem a sua própria barra de rolagem e termina na altura dos detalhes. Escolher um item lá embaixo mostra os detalhes na hora, sem precisar subir a página.\n• Na compra de um anúncio com várias unidades, os botões −, + e Todas mudam a quantidade sem a tela piscar.\n• Os treinadores que ficam nas pontes de Hoenn, como os ciclistas da Rota 110, apareciam escondidos embaixo delas. Agora aparecem em cima, onde dá para achar e batalhar. Os Pokémon que surgem numa ponte também não começam mais embaixo d'água.\n• Quem estava com o relógio do computador ou do celular atrasado via \"Em luta agora!\" na aba Raid, mas sem o botão Entrar na Toca, só o \"Eu vou!\". Agora a aba segue o relógio do jogo, e o botão aparece na hora certa para todos.",
  "impacto": null
 },
 {
  "id": "2026-11-23",
  "data": "2026-11-23",
  "titulo": "Hoenn: mais XP por abate e ginásios com 6 Pokémon",
  "fonte": "#anuncios do pokeAFK, 23/11 às 09:14",
  "resumo": "As caças de Hoenn dão bem mais XP por abate, Hoenn abre em etapas e cada líder de ginásio luta com 6 Pokémon.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "História dos lendários de Hoenn",
    "texto": "Siga as pistas do meteorito e das orbes até o despertar dos lendários. Enfrente os ecos e reúna seus aliados para proteger Sootopolis. As batalhas têm arenas próprias de Hoenn. Observe as marcas no chão, desvie dos ataques carregados e lute no controle manual. Sua escolha entre Magma e Aqua muda o lado da história e os companheiros que entram com você no confronto final."
   },
   {
    "cat": "novo",
    "titulo": "Raid só para quem contribuiu",
    "texto": "O líder ou o vice-líder pode ligar, em GUILDA > Raid, a opção \"Só quem contribuiu entra na Toca\". Ligada, só entra na Raid Gigantamax quem colocou pelo menos 1 Baú na caixa desde a última raid vencida, inclusive o líder e o vice. Em dia de raid grátis, todo mundo entra."
   },
   {
    "cat": "novo",
    "titulo": "Bola na captura do Crystal Onix",
    "texto": "No cartão do fim da luta do Crystal Onix, você escolhe a bola, como na Raid: as cinco bolas lado a lado, cada uma com quantas você tem. Bola melhor tem mais chance e soma mais sorte acumulada. Com AFK Ball, o Crystal Onix sai em uns 30 dias em média, jogando uma bola por dia. Com Ultra Ball, uns 60 dias. A sorte acumulada vale para qualquer bola: cada bola errada deixa a próxima mais fácil.",
    "mudancas": [
     {
      "o": "AFK Ball",
      "depois": "cerca de 30 dias"
     },
     {
      "o": "Ultra Ball",
      "depois": "cerca de 60 dias"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Crystal Onix em cada castelo",
    "texto": "A guilda dona de dois ou três castelos invoca um Crystal Onix em cada um, uma vez por dia em cada castelo. Uma luta de cada vez: quando uma acaba, o Invocador do outro castelo chama o próximo. Na GUILDA > CASTELO, cada castelo tem o seu cartão do Crystal Onix, com o botão para ir ao Invocador daquele castelo."
   },
   {
    "cat": "buff",
    "titulo": "Caças de Hoenn com bem mais XP por abate",
    "texto": "As caças de Hoenn dão bem mais XP por abate, e o valor sobe com o nível da caça, do Zigzagoon ao Salamence. Nas caças difíceis, os Pokémon ficaram menos resistentes, para quem está no nível certo derrotar mais por hora. As caças de Pokémon frágeis, que qualquer time derrota rápido, pagam um pouco menos que as outras. Nenhuma caça de Hoenn paga menos XP do que pagava. Numa arena dividida, seu Pokémon só pega os selvagens de outro treinador dentro do seu próprio ritmo de caça, e parar e voltar a caçar não traz o próximo grupo mais cedo.",
    "regioes": [
     "Hoenn"
    ],
    "obs": "Confere com os dados do jogo de hoje: as 125 caças de Hoenn têm um alvo de XP de treinador por abate."
   },
   {
    "cat": "ajuste",
    "titulo": "Hoenn em etapas, sem nível mínimo",
    "texto": "Hoenn agora abre em etapas, como Kanto e Johto. Para entrar, basta o Passe de Hoenn: não há mais nível mínimo de treinador. Você começa em Littleroot Town e cada insígnia de Hoenn libera os teleportes e as caças da etapa seguinte. Cada caça mostra no MAPA a insígnia que falta."
   },
   {
    "cat": "nerf",
    "titulo": "Ginásios de Hoenn com 6 Pokémon",
    "texto": "Todo líder de ginásio de Hoenn agora luta com 6 Pokémon, todos do tipo do ginásio dele. A escada vai da Roxanne no Nv. 210 até o Juan no 268, e a Liga continua a partir do 270. Os ases: Roxanne 210, Brawly 217, Wattson 227, Flannery 237, Norman 240, Winona 244, Tate & Liza 261 e Juan 268. Os treinadores de cada ginásio subiram junto. Vencer um líder dá mais XP, porque o time é maior e mais forte. Os treinadores das rotas pagam o mesmo de antes.",
    "mudancas": [
     {
      "o": "Roxanne",
      "depois": "Nv. 210"
     },
     {
      "o": "Juan",
      "depois": "Nv. 268"
     },
     {
      "o": "Liga",
      "depois": "a partir do 270"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Missões de Hoenn pelo nível do líder",
    "texto": "Cada missão de Hoenn agora abre no nível do líder cuja insígnia ela pede, ou acima. Por isso algumas abrem alguns níveis mais tarde; o dinheiro e os itens delas não mudaram."
   },
   {
    "cat": "ajuste",
    "titulo": "Batalha contra vários treinadores",
    "texto": "Nas batalhas contra vários treinadores, todos aparecem no quadro de cima, com o nome de cada um, e os Pokémon deles vêm em lista, com nível e vida. O aliado fica logo abaixo do seu quadro."
   },
   {
    "cat": "ajuste",
    "titulo": "Insígnias em oito missões de Johto",
    "texto": "Oito missões de Johto (22, 23, 25, 27, 50, 51, 52 e 68) agora pedem as insígnias dos lugares para onde mandam você. Quem já aceitou continua."
   },
   {
    "cat": "ajuste",
    "titulo": "Terceiro mestre de oito clãs",
    "texto": "Em oito clãs, o terceiro mestre troca o Pokémon de Hoenn por um forte de Johto, como Kingdra, Crobat e Houndoom. Quem já estava na caça leva o progresso do antigo para o novo, e as outras espécies não mudam."
   },
   {
    "cat": "ajuste",
    "titulo": "Avisos do torneio",
    "texto": "Os avisos do torneio (TORNEIO AO VIVO, a chamada para a luta, a vitória por W.O. e as inscrições) ficam por baixo do Analisador e do AUTO, abertos ou fechados, e continuam com o × para fechar."
   },
   {
    "cat": "ajuste",
    "titulo": "Chat em chinês e em português",
    "texto": "O Mundo, o Comércio e a Ajuda agora têm dois chats: o chinês, para quem joga em chinês, e o português, para todos os outros. Para conversar com o outro idioma, ligue CONFIGURAÇÕES > INTERAÇÃO > Conversar com todos: você fala com quem também ligou, com tradução automática."
   },
   {
    "cat": "ajuste",
    "titulo": "Aba GUERRA DE GUILDAS",
    "texto": "A aba GUERRA DE GUILDAS, no PVP, ficou mais simples: embaixo dos castelos, só os objetivos da guerra. Do lado, os benefícios de quem tem um castelo, com ícones novos. Os benefícios do castelo: Sala do Tesouro, Hunt Exclusiva, Baú do Castelo, um segundo casal no Criador da sala e um Boss Diário com chance de captura. A guerra continua todo domingo, das 20h às 20h30, com Pewter, Viridian e Cerulean disputados ao mesmo tempo."
   },
   {
    "cat": "ajuste",
    "titulo": "Missões das equipes Magma e Aqua",
    "texto": "Visite as bases Magma e Aqua antes de escolher sua equipe. As missões levam você para dentro dos túneis, esconderijos e laboratórios de Hoenn. Recupere a carga da Devon, acompanhe o lançamento em Mossdeep e investigue a Câmara Selada. Os personagens reconhecem suas descobertas. Algumas missões pedem materiais do saque para preparar equipamentos, amuletos e expedições. Confira a lista antes de confirmar: os itens entregues são consumidos uma única vez nessa etapa. As expedições têm guias para entrar e voltar. Quem já começou uma missão mantém seu progresso e suas recompensas."
   },
   {
    "cat": "correcao",
    "titulo": "Ginásio da Flannery",
    "texto": "Os treinadores do ginásio da Flannery não ficam mais em cima dos buracos e jatos que ligam os dois andares."
   },
   {
    "cat": "correcao",
    "titulo": "RMT travando o canal",
    "texto": "Abrir o RMT às vezes travava o jogo de todo mundo no canal por quase um segundo. Agora a janela abre sem esperar o resto do servidor."
   },
   {
    "cat": "correcao",
    "titulo": "Caça mais leve no Chrome",
    "texto": "No Chrome, a caça pesava no computador e no celular: para mover a recarga da barra de golpes, o navegador refazia o visual de todo o painel do jogo a cada quadro. Agora a recarga anda sozinha, e o painel só é redesenhado quando algo muda nele. O jogo usa bem menos o processador na caça."
   },
   {
    "cat": "correcao",
    "titulo": "Criador da Sala do Tesouro",
    "texto": "O Criador da Sala do Tesouro agora guarda um casal em cada castelo da guilda: com dois castelos, são dois acasalamentos a mais por dia, além do Criador de Two Island. Antes, o casal de um castelo ocupava o Criador do outro."
   },
   {
    "cat": "correcao",
    "titulo": "Baú do Castelo de qualquer lugar",
    "texto": "O Baú do Castelo agora abre direto na GUILDA > CASTELO, em ABRIR O BAÚ DO DIA, de qualquer lugar. Continua um por dia em cada castelo da guilda."
   },
   {
    "cat": "correcao",
    "titulo": "Dano da raid sem arredondar para cima",
    "texto": "No histórico da Raid Gigantamax, a porcentagem de dano não arredonda mais para cima: quem deu 0,97% vê 0,9%, não 1,0%. Quem ficou sem Baú vê quanto dano faltou para chegar a 1%. A parte do dano nas raids nunca mais arredonda para cima: quem deu 0,97% vê 0,9% no histórico da Raid Gigantamax, e no fim da raid lendária do mundo 1,49% aparece 1,4%. Assim ninguém acha que chegou a 1% sem ter chegado."
   },
   {
    "cat": "correcao",
    "titulo": "MAPA no iPhone",
    "texto": "No iPhone deitado, o MAPA aberto com a caça atrás travava: o navegador refazia o visual da página inteira a cada quadro. Agora ele só refaz o que mudou, os nomes são desenhados no tamanho real da tela e os ícones da lista do MAPA ficam parados. O MAPA e a caça rodam bem mais lisos no celular."
   },
   {
    "cat": "correcao",
    "titulo": "Aviso no chat da guilda",
    "texto": "Com o chat da guilda aberto dentro do castelo, o aviso vermelho \"Saia da guerra de guildas\" aparecia sem parar. Agora ele não aparece mais."
   }
  ],
  "original": "🛠️ Notas da atualização — 23/11/2026\n✨ Novidades\n• Siga as pistas do meteorito e das orbes até o despertar dos lendários. Enfrente os ecos e reúna seus aliados para proteger Sootopolis.\n• As batalhas têm arenas próprias de Hoenn. Observe as marcas no chão, desvie dos ataques carregados e lute no controle manual.\n• Sua escolha entre Magma e Aqua muda o lado da história e os companheiros que entram com você no confronto final.\n• O líder ou o vice-líder pode ligar, em GUILDA > Raid, a opção \"Só quem contribuiu entra na Toca\". Ligada, só entra na Raid Gigantamax quem colocou pelo menos 1 Baú na caixa desde a última raid vencida, inclusive o líder e o vice. Em dia de raid grátis, todo mundo entra.\n• No cartão do fim da luta do Crystal Onix, você escolhe a bola, como na Raid: as cinco bolas lado a lado, cada uma com quantas você tem. Bola melhor tem mais chance e soma mais sorte acumulada.\n• Com AFK Ball, o Crystal Onix sai em uns 30 dias em média, jogando uma bola por dia. Com Ultra Ball, uns 60 dias.\n• A sorte acumulada vale para qualquer bola: cada bola errada deixa a próxima mais fácil.\n• A guilda dona de dois ou três castelos invoca um Crystal Onix em cada um, uma vez por dia em cada castelo. Uma luta de cada vez: quando uma acaba, o Invocador do outro castelo chama o próximo.\n• Na GUILDA > CASTELO, cada castelo tem o seu cartão do Crystal Onix, com o botão para ir ao Invocador daquele castelo.\n🔧 Ajustes\n• As caças de Hoenn dão bem mais XP por abate, e o valor sobe com o nível da caça, do Zigzagoon ao Salamence. Nas caças difíceis, os Pokémon ficaram menos resistentes, para quem está no nível certo derrotar mais por hora.\n• As caças de Pokémon frágeis, que qualquer time derrota rápido, pagam um pouco menos que as outras. Nenhuma caça de Hoenn paga menos XP do que pagava.\n• Numa arena dividida, seu Pokémon só pega os selvagens de outro treinador dentro do seu próprio ritmo de caça, e parar e voltar a caçar não traz o próximo grupo mais cedo.\n• Hoenn agora abre em etapas, como Kanto e Johto. Para entrar, basta o Passe de Hoenn: não há mais nível mínimo de treinador. Você começa em Littleroot Town e cada insígnia de Hoenn libera os teleportes e as caças da etapa seguinte. Cada caça mostra no MAPA a insígnia que falta.\n• Todo líder de ginásio de Hoenn agora luta com 6 Pokémon, todos do tipo do ginásio dele. A escada vai da Roxanne no Nv. 210 até o Juan no 268, e a Liga continua a partir do 270.\n• Os ases: Roxanne 210, Brawly 217, Wattson 227, Flannery 237, Norman 240, Winona 244, Tate & Liza 261 e Juan 268. Os treinadores de cada ginásio subiram junto.\n• Vencer um líder dá mais XP, porque o time é maior e mais forte. Os treinadores das rotas pagam o mesmo de antes.\n• Cada missão de Hoenn agora abre no nível do líder cuja insígnia ela pede, ou acima. Por isso algumas abrem alguns níveis mais tarde; o dinheiro e os itens delas não mudaram.\n• Nas batalhas contra vários treinadores, todos aparecem no quadro de cima, com o nome de cada um, e os Pokémon deles vêm em lista, com nível e vida. O aliado fica logo abaixo do seu quadro.\n• Oito missões de Johto (22, 23, 25, 27, 50, 51, 52 e 68) agora pedem as insígnias dos lugares para onde mandam você. Quem já aceitou continua.\n• Em oito clãs, o terceiro mestre troca o Pokémon de Hoenn por um forte de Johto, como Kingdra, Crobat e Houndoom. Quem já estava na caça leva o progresso do antigo para o novo, e as outras espécies não mudam.\n• Os avisos do torneio (TORNEIO AO VIVO, a chamada para a luta, a vitória por W.O. e as inscrições) ficam por baixo do Analisador e do AUTO, abertos ou fechados, e continuam com o × para fechar.\n• O Mundo, o Comércio e a Ajuda agora têm dois chats: o chinês, para quem joga em chinês, e o português, para todos os outros. Para conversar com o outro idioma, ligue CONFIGURAÇÕES > INTERAÇÃO > Conversar com todos: você fala com quem também ligou, com tradução automática.\n• A aba GUERRA DE GUILDAS, no PVP, ficou mais simples: embaixo dos castelos, só os objetivos da guerra. Do lado, os benefícios de quem tem um castelo, com ícones novos.\n• Os benefícios do castelo: Sala do Tesouro, Hunt Exclusiva, Baú do Castelo, um segundo casal no Criador da sala e um Boss Diário com chance de captura.\n• A guerra continua todo domingo, das 20h às 20h30, com Pewter, Viridian e Cerulean disputados ao mesmo tempo.\n• Visite as bases Magma e Aqua antes de escolher sua equipe. As missões levam você para dentro dos túneis, esconderijos e laboratórios de Hoenn.\n• Recupere a carga da Devon, acompanhe o lançamento em Mossdeep e investigue a Câmara Selada. Os personagens reconhecem suas descobertas.\n• Algumas missões pedem materiais do saque para preparar equipamentos, amuletos e expedições. Confira a lista antes de confirmar: os itens entregues são consumidos uma única vez nessa etapa.\n• As expedições têm guias para entrar e voltar. Quem já começou uma missão mantém seu progresso e suas recompensas.\n✅ Correções\n• Os treinadores do ginásio da Flannery não ficam mais em cima dos buracos e jatos que ligam os dois andares.\n• Abrir o RMT às vezes travava o jogo de todo mundo no canal por quase um segundo. Agora a janela abre sem esperar o resto do servidor.\n• No Chrome, a caça pesava no computador e no celular: para mover a recarga da barra de golpes, o navegador refazia o visual de todo o painel do jogo a cada quadro. Agora a recarga anda sozinha, e o painel só é redesenhado quando algo muda nele. O jogo usa bem menos o processador na caça.\n• O Criador da Sala do Tesouro agora guarda um casal em cada castelo da guilda: com dois castelos, são dois acasalamentos a mais por dia, além do Criador de Two Island. Antes, o casal de um castelo ocupava o Criador do outro.\n• O Baú do Castelo agora abre direto na GUILDA > CASTELO, em ABRIR O BAÚ DO DIA, de qualquer lugar. Continua um por dia em cada castelo da guilda.\n• No histórico da Raid Gigantamax, a porcentagem de dano não arredonda mais para cima: quem deu 0,97% vê 0,9%, não 1,0%. Quem ficou sem Baú vê quanto dano faltou para chegar a 1%.\n• No iPhone deitado, o MAPA aberto com a caça atrás travava: o navegador refazia o visual da página inteira a cada quadro. Agora ele só refaz o que mudou, os nomes são desenhados no tamanho real da tela e os ícones da lista do MAPA ficam parados. O MAPA e a caça rodam bem mais lisos no celular.\n• Com o chat da guilda aberto dentro do castelo, o aviso vermelho \"Saia da guerra de guildas\" aparecia sem parar. Agora ele não aparece mais.\n• A parte do dano nas raids nunca mais arredonda para cima: quem deu 0,97% vê 0,9% no histórico da Raid Gigantamax, e no fim da raid lendária do mundo 1,49% aparece 1,4%. Assim ninguém acha que chegou a 1% sem ter chegado.",
  "impacto": null
 },
 {
  "id": "2026-11-22",
  "data": "2026-11-22",
  "titulo": "Sala do Tesouro e três castelos",
  "fonte": "#anuncios do pokeAFK, 22/11 às 05:16",
  "resumo": "A guerra passa a ter três castelos, cada um com Sala do Tesouro, e o Magcargo da Burned Tower fica menos resistente.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Sala do Tesouro",
    "texto": "Quem vence a Guerra de Castelo de domingo ganha a Sala do Tesouro daquele castelo até o próximo domingo: um salão do Battle Palace, com um Baú do Castelo por dia para cada membro, um segundo acasalamento e uma caça só da guilda. Entre pela bandeira da cidade, fora da guerra, ou pela GUILDA > CASTELO, em ENTRAR NA SALA. O tapete dourado leva de volta para a bandeira. Cada castelo tem a sua sala, e cada sala tem o seu Baú: uma guilda com os três castelos abre três baús por dia. O Criador da sala aceita um segundo casal. Com o Criador de Two Island, são dois acasalamentos por dia. Se a guilda perder o castelo, o casal espera em Two Island. A caça exclusiva fica no castelo, no nível 100, nos três castelos. Ela aparece no topo da lista de Kanto no MAPA, e em GUILDA > CASTELO, em CAÇAR NO CASTELO, só para a guilda dona. A sala fecha 5 minutos antes da guerra de domingo e abre de novo às 20h30, para a guilda que vencer. O bônus de +10% de captura do castelo acabou."
   },
   {
    "cat": "novo",
    "titulo": "Três castelos: Viridian, Cerulean e Pewter",
    "texto": "A Guerra de Castelo agora tem três castelos ao mesmo tempo, todo domingo, das 20h às 20h30: Viridian, Cerulean e Pewter. Cada um tem a sua bandeira e a sua dona, e você entra pela bandeira da cidade. A guerra agora dura 30 minutos: começa às 20h e acaba às 20h30. Quem estiver com a bandeira às 20h30 fica com o castelo. O Boost da Guilda continua zerando às 21h. Cerulean e Pewter ganharam castelo próprio, com a cara da cidade. O guarda perto da bandeira explica a disputa. Só Viridian, Cerulean e Pewter têm a bandeira grande agora: ela é a entrada do castelo. As outras cidades ficaram sem bandeira. Cada castelo tem o seu pátio: em Cerulean os caminhos curvam para oeste, em Pewter para leste, e Viridian segue simétrico. Atacar e defender muda de um castelo para o outro. A janela da guerra (PVP e GUILDA > CASTELO) tem uma aba para cada castelo, com a dona e quem está em guerra. Uma guilda pode ter mais de um castelo: cada castelo tem a sua Sala do Tesouro e o seu Baú do dia. Descanso, habilidades do líder e convocação valem para a sua conta: trocar de castelo não renova nada. A aba GUERRA DE GUILDAS, no PVP, mostra os três castelos lado a lado, cada um com a sua arte e a guilda dona no estandarte. Do lado, os benefícios de quem tem um castelo. Pewter, Viridian e Cerulean são disputados ao mesmo tempo, todo domingo, das 20h às 20h30. Cada castelo mostra o brasão da guilda que está com ele. Os benefícios de cada castelo, até o próximo domingo: a Sala do Tesouro, a caça exclusiva nível 100, o Baú do Castelo por dia, o Criador da sala e o Crystal Onix. Durante a guerra, toque num castelo para ver a vida da bandeira dele e quem está no ataque e na defesa.",
    "mudancas": [
     {
      "o": "Duração da guerra",
      "antes": "1 h",
      "depois": "30 min"
     }
    ],
    "obs": "A duração antiga é a do anúncio de 12/11."
   },
   {
    "cat": "novo",
    "titulo": "Pagamento em yuan",
    "texto": "Com o jogo em chinês, a loja de diamantes mostra o yuan primeiro. Ele abre o Pix do jogo com o passo a passo para pagar com o WeChat ou o Alipay: o app lê o QR Code, converte o yuan em reais e paga. O preço também aparece em yuan, pela cotação do dia, como referência."
   },
   {
    "cat": "novo",
    "titulo": "Caixas da Raid do Articuno",
    "texto": "Na Raid do Articuno, quem causa dano ganha uma caixa pela posição no ranking de dano: Diamond do 1º ao 8º, Platinum até o 20º, Gold até o 60º, Silver até o 130º e Bronze para o resto. Todo mundo ganha também de 5 a 30 AFK Balls. Se ele fugir, ninguém ganha caixa.",
    "mudancas": [
     {
      "o": "Diamond",
      "depois": "1º ao 8º"
     },
     {
      "o": "Platinum",
      "depois": "até o 20º"
     },
     {
      "o": "Gold",
      "depois": "até o 60º"
     },
     {
      "o": "Silver",
      "depois": "até o 130º"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Boost da guilda pelo tamanho",
    "texto": "A partir de domingo, 22/11, às 21h, o gold do Boost da guilda acompanha o tamanho da guilda. Uma guilda de 55 membros paga até ₽100 milhões pelo +10%, e uma menor paga proporcional aos membros, contando no mínimo 10. O gold continua zerando todo domingo, às 21h.",
    "mudancas": [
     {
      "o": "+10% (guilda de 55)",
      "depois": "até ₽100 mi"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Painel da raid no celular",
    "texto": "No celular, o painel da raid da guilda ficou menor e mais organizado, sem cobrir metade da tela. Agora também dá para recolher o painel pela setinha no canto: fica só o nome, a fase, o tempo e a vida do chefe, e o aviso do golpe final continua aparecendo."
   },
   {
    "cat": "ajuste",
    "titulo": "Avisos do torneio",
    "texto": "Todos os avisos do torneio agora têm o X para fechar: TORNEIO AO VIVO, o aviso da sua luta antes de começar e a vitória por W.O. Fechar o aviso da sua luta não tira você dela: na hora, você é levado à luta do mesmo jeito. No celular os avisos ficaram mais compactos."
   },
   {
    "cat": "ajuste",
    "titulo": "Outrage, Thrash e Petal Dance no manual",
    "texto": "No MANUAL, Outrage, Thrash e Petal Dance alcançam o alvo escolhido a até 2 quadrados, para qualquer lado, e os 3 golpes vão só nele. Sem ninguém ao alcance, o golpe não sai, e o Pokémon não fica travado nem confuso à toa. O ataque básico do manual também alcança 2 quadrados. No AUTO, nada muda.",
    "obs": "No AUTO, nada muda."
   },
   {
    "cat": "buff",
    "titulo": "Magcargo da Burned Tower menos resistente",
    "texto": "Os Magcargo da caça da Burned Tower, em Johto, ficaram menos resistentes. Quem caça lá com Golem e outros Pokémon de Terra passa a render o mesmo XP que no Tyranitar.",
    "pokemon": [
     219
    ],
    "obs": "Confere com os dados do jogo de hoje: resistência ×0,72 nessa caça. O anúncio não diz o valor de antes."
   },
   {
    "cat": "nerf",
    "titulo": "Limite de Pokémon no PC",
    "texto": "Com mais de 3.000 Pokémon na caixa do PC, você não consegue trocar de Pokémon entre a equipe e o PC. Com mais de 5.000, a caça para de jogar Poké Bola. Vender Pokémon do PC libera tudo de novo, e o aviso vermelho na tela diz quantos vender. Se o Pokémon da frente desmaiar, o próximo da equipe entra sozinho, como sempre. Vender no Market, anunciar no mercado e favoritar continuam funcionando com o PC cheio.",
    "mudancas": [
     {
      "o": "Sem troca entre equipe e PC",
      "depois": "mais de 3.000"
     },
     {
      "o": "Caça sem Poké Bola",
      "depois": "mais de 5.000"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Raid só de Gigantamax",
    "texto": "A Raid Gigantamax da guilda agora é só de Gigantamax: as Megas saíram do sorteio. A partir do próximo sorteio, à meia-noite, o chefe do dia é sempre um dos 11 Gigantamax brilhantes: Venusaur, Charizard, Blastoise, Butterfree, Pikachu, Meowth, Machamp, Gengar, Lapras, Eevee e Snorlax."
   },
   {
    "cat": "ajuste",
    "titulo": "Aba TORNEIO",
    "texto": "A aba TORNEIO abre sempre com as duas Copas lado a lado. O resultado de cada uma fica no botão Últimos vencedores, e a chave em Ver a chave."
   },
   {
    "cat": "correcao",
    "titulo": "Aviso de chat silenciado",
    "texto": "O aviso de chat silenciado ficava por cima do Poké Market, do Centro Pokémon e dos botões do canto direito, e eles não abriam. Agora ele tem o botão ENTENDI, que tira o aviso da tela, e o campo do chat mostra \"Chat silenciado.\" enquanto durar."
   },
   {
    "cat": "correcao",
    "titulo": "Canais na volta da atualização",
    "texto": "Quando o jogo volta de uma atualização, os canais agora esperam a vez de ligar em vez de cair. A volta fica mais rápida e sem canais fora do ar."
   },
   {
    "cat": "correcao",
    "titulo": "Direcional duplo no celular",
    "texto": "Nas raids e nas caças pelo celular, às vezes apareciam dois direcionais, um grande e um antigo e pequeno atrás dele. Agora é sempre um só, no tamanho e no visual novos, também no modo MANUAL."
   },
   {
    "cat": "correcao",
    "titulo": "Um canal por castelo",
    "texto": "Na Guerra de Castelo, cada castelo fica num canal: Viridian no Canal 6, Cerulean no Canal 5 e Pewter no Canal 4. Quem clica na bandeira e em ENTRAR estando em outro canal troca de canal sozinho e já entra no castelo. Com a guerra dividida, cada canal fica mais leve e a luta engasga menos. Quem já está no canal do castelo entra sem trocar de canal. Quando a guerra acaba, quem veio de outro canal volta sozinho para o seu canal. Durante a guerra, quem sai do castelo ou cai fica no canal do castelo e entra de novo pela bandeira dali. Durante a luta, o castelo não espera mais o banco do jogo para gravar: a guerra não para quando outro canal está salvando. Trocar de canal não renova as habilidades do líder."
   },
   {
    "cat": "correcao",
    "titulo": "XP devolvido da hunt de Heracross",
    "texto": "Na atualização de 21/11, a caça de Heracross mudou de mapa, e quem caçava lá ficou parado no Centro Pokémon. Na caça offline, o tempo fora foi zerado. Recebemos o relato e achamos 12 jogadores afetados. Cada um recebe de volta o XP perdido, no próprio ritmo de caça."
   }
  ],
  "original": "🛠️ Notas da atualização — 22/11/2026\n✨ Novidades\n• Quem vence a Guerra de Castelo de domingo ganha a Sala do Tesouro daquele castelo até o próximo domingo: um salão do Battle Palace, com um Baú do Castelo por dia para cada membro, um segundo acasalamento e uma caça só da guilda.\n• Entre pela bandeira da cidade, fora da guerra, ou pela GUILDA > CASTELO, em ENTRAR NA SALA. O tapete dourado leva de volta para a bandeira.\n• Cada castelo tem a sua sala, e cada sala tem o seu Baú: uma guilda com os três castelos abre três baús por dia.\n• O Criador da sala aceita um segundo casal. Com o Criador de Two Island, são dois acasalamentos por dia. Se a guilda perder o castelo, o casal espera em Two Island.\n• A caça exclusiva fica no castelo, no nível 100, nos três castelos. Ela aparece no topo da lista de Kanto no MAPA, e em GUILDA > CASTELO, em CAÇAR NO CASTELO, só para a guilda dona.\n• A sala fecha 5 minutos antes da guerra de domingo e abre de novo às 20h30, para a guilda que vencer. O bônus de +10% de captura do castelo acabou.\n• A Guerra de Castelo agora tem três castelos ao mesmo tempo, todo domingo, das 20h às 20h30: Viridian, Cerulean e Pewter. Cada um tem a sua bandeira e a sua dona, e você entra pela bandeira da cidade.\n• A guerra agora dura 30 minutos: começa às 20h e acaba às 20h30. Quem estiver com a bandeira às 20h30 fica com o castelo. O Boost da Guilda continua zerando às 21h.\n• Cerulean e Pewter ganharam castelo próprio, com a cara da cidade. O guarda perto da bandeira explica a disputa.\n• Só Viridian, Cerulean e Pewter têm a bandeira grande agora: ela é a entrada do castelo. As outras cidades ficaram sem bandeira.\n• Cada castelo tem o seu pátio: em Cerulean os caminhos curvam para oeste, em Pewter para leste, e Viridian segue simétrico. Atacar e defender muda de um castelo para o outro.\n• A janela da guerra (PVP e GUILDA > CASTELO) tem uma aba para cada castelo, com a dona e quem está em guerra.\n• Uma guilda pode ter mais de um castelo: cada castelo tem a sua Sala do Tesouro e o seu Baú do dia.\n• Descanso, habilidades do líder e convocação valem para a sua conta: trocar de castelo não renova nada.\n• A aba GUERRA DE GUILDAS, no PVP, mostra os três castelos lado a lado, cada um com a sua arte e a guilda dona no estandarte. Do lado, os benefícios de quem tem um castelo.\n• Pewter, Viridian e Cerulean são disputados ao mesmo tempo, todo domingo, das 20h às 20h30. Cada castelo mostra o brasão da guilda que está com ele.\n• Os benefícios de cada castelo, até o próximo domingo: a Sala do Tesouro, a caça exclusiva nível 100, o Baú do Castelo por dia, o Criador da sala e o Crystal Onix.\n• Durante a guerra, toque num castelo para ver a vida da bandeira dele e quem está no ataque e na defesa.\n• Com o jogo em chinês, a loja de diamantes mostra o yuan primeiro. Ele abre o Pix do jogo com o passo a passo para pagar com o WeChat ou o Alipay: o app lê o QR Code, converte o yuan em reais e paga. O preço também aparece em yuan, pela cotação do dia, como referência.\n• Na Raid do Articuno, quem causa dano ganha uma caixa pela posição no ranking de dano: Diamond do 1º ao 8º, Platinum até o 20º, Gold até o 60º, Silver até o 130º e Bronze para o resto. Todo mundo ganha também de 5 a 30 AFK Balls. Se ele fugir, ninguém ganha caixa.\n🔧 Ajustes\n• A partir de domingo, 22/11, às 21h, o gold do Boost da guilda acompanha o tamanho da guilda. Uma guilda de 55 membros paga até ₽100 milhões pelo +10%, e uma menor paga proporcional aos membros, contando no mínimo 10. O gold continua zerando todo domingo, às 21h.\n• No celular, o painel da raid da guilda ficou menor e mais organizado, sem cobrir metade da tela. Agora também dá para recolher o painel pela setinha no canto: fica só o nome, a fase, o tempo e a vida do chefe, e o aviso do golpe final continua aparecendo.\n• Todos os avisos do torneio agora têm o X para fechar: TORNEIO AO VIVO, o aviso da sua luta antes de começar e a vitória por W.O. Fechar o aviso da sua luta não tira você dela: na hora, você é levado à luta do mesmo jeito. No celular os avisos ficaram mais compactos.\n• No MANUAL, Outrage, Thrash e Petal Dance alcançam o alvo escolhido a até 2 quadrados, para qualquer lado, e os 3 golpes vão só nele. Sem ninguém ao alcance, o golpe não sai, e o Pokémon não fica travado nem confuso à toa. O ataque básico do manual também alcança 2 quadrados. No AUTO, nada muda.\n• Os Magcargo da caça da Burned Tower, em Johto, ficaram menos resistentes. Quem caça lá com Golem e outros Pokémon de Terra passa a render o mesmo XP que no Tyranitar.\n• Com mais de 3.000 Pokémon na caixa do PC, você não consegue trocar de Pokémon entre a equipe e o PC. Com mais de 5.000, a caça para de jogar Poké Bola. Vender Pokémon do PC libera tudo de novo, e o aviso vermelho na tela diz quantos vender.\n• Se o Pokémon da frente desmaiar, o próximo da equipe entra sozinho, como sempre.\n• Vender no Market, anunciar no mercado e favoritar continuam funcionando com o PC cheio.\n• A Raid Gigantamax da guilda agora é só de Gigantamax: as Megas saíram do sorteio. A partir do próximo sorteio, à meia-noite, o chefe do dia é sempre um dos 11 Gigantamax brilhantes: Venusaur, Charizard, Blastoise, Butterfree, Pikachu, Meowth, Machamp, Gengar, Lapras, Eevee e Snorlax.\n• A aba TORNEIO abre sempre com as duas Copas lado a lado. O resultado de cada uma fica no botão Últimos vencedores, e a chave em Ver a chave.\n✅ Correções\n• O aviso de chat silenciado ficava por cima do Poké Market, do Centro Pokémon e dos botões do canto direito, e eles não abriam. Agora ele tem o botão ENTENDI, que tira o aviso da tela, e o campo do chat mostra \"Chat silenciado.\" enquanto durar.\n• Quando o jogo volta de uma atualização, os canais agora esperam a vez de ligar em vez de cair. A volta fica mais rápida e sem canais fora do ar.\n• Nas raids e nas caças pelo celular, às vezes apareciam dois direcionais, um grande e um antigo e pequeno atrás dele. Agora é sempre um só, no tamanho e no visual novos, também no modo MANUAL.\n• Na Guerra de Castelo, cada castelo fica num canal: Viridian no Canal 6, Cerulean no Canal 5 e Pewter no Canal 4. Quem clica na bandeira e em ENTRAR estando em outro canal troca de canal sozinho e já entra no castelo. Com a guerra dividida, cada canal fica mais leve e a luta engasga menos.\n• Quem já está no canal do castelo entra sem trocar de canal.\n• Quando a guerra acaba, quem veio de outro canal volta sozinho para o seu canal.\n• Durante a guerra, quem sai do castelo ou cai fica no canal do castelo e entra de novo pela bandeira dali.\n• Durante a luta, o castelo não espera mais o banco do jogo para gravar: a guerra não para quando outro canal está salvando.\n• Trocar de canal não renova as habilidades do líder.\n• Na atualização de 21/11, a caça de Heracross mudou de mapa, e quem caçava lá ficou parado no Centro Pokémon. Na caça offline, o tempo fora foi zerado. Recebemos o relato e achamos 12 jogadores afetados. Cada um recebe de volta o XP perdido, no próprio ritmo de caça.",
  "impacto": null
 },
 {
  "id": "2026-11-21",
  "data": "2026-11-21",
  "titulo": "Copa nível 100, Hyper Beam e caças de Johto",
  "fonte": "#anuncios do pokeAFK, 21/11",
  "resumo": "Copa de sábado com todos no nível 100, Hyper Beam recarregando em 10 s e as caças fortes de Johto rendendo mais XP por hora.",
  "dados": [],
  "reverter": [
   {
    "op": "golpe",
    "campos": {
     "cd": 12
    },
    "id": 63
   }
  ],
  "impactoMetodo": "Estimativa com os dados de hoje: o \"antes\" volta a recarga do Hyper Beam para 12 s, como diz o anúncio.",
  "itens": [
   {
    "cat": "novo",
    "titulo": "Copa de sábado no nível 100",
    "texto": "Todo sábado às 20h tem uma Copa em que todos os Pokémon lutam no nível 100, com os golpes que já sabem. Shiny, Mega e Laboratório lutam como Pokémon normal, e os itens X e o bônus de clã não valem: quem começou hoje luta de igual para igual com quem joga desde o início. A inscrição vai até as 19h. Às 19h50 a chave é sorteada só com quem estiver no jogo. Do 1º ao 8º lugar, de 150 a 20 diamantes vinculados, que entram na conta sozinhos quando a final acaba.",
    "mudancas": [
     {
      "o": "Prêmios",
      "depois": "150 a 20 diamantes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Caixas da raid",
    "texto": "Derrotou o Articuno? Cada um ganha uma caixa pela sua parte do dano: Diamond, Platinum, Gold, Silver ou Bronze, mais 5 a 30 AFK Balls. Na Raid Gigantamax, todo Baú traz uma Gigantamax Box. Abra na BOLSA para sortear um prêmio, ou venda a caixa no mercado."
   },
   {
    "cat": "novo",
    "titulo": "11 Gigantamax brilhantes",
    "texto": "A Raid Gigantamax da guilda agora também sorteia 11 Gigantamax brilhantes junto das 36 Megas: Venusaur, Charizard, Blastoise, Butterfree, Pikachu, Meowth, Machamp, Gengar, Lapras, Eevee e Snorlax. Eles andam pelo mapa no estilo GBA, com a arte de shadowurshifu."
   },
   {
    "cat": "novo",
    "titulo": "Apagar conversa",
    "texto": "Em Amigos > Conversas, cada conversa tem agora uma lixeira. Ela some só da sua lista: a outra pessoa continua com a dela. Se a pessoa mandar outra mensagem, a conversa volta só com o que veio depois."
   },
   {
    "cat": "novo",
    "titulo": "Teclas configuráveis",
    "texto": "Em Configurações, na aba Controles, você escolhe a tecla de cada janela, ação e golpe: clique nela e aperte a nova. Dá para abrir a Poképédia, a Bolsa, o PC e as outras janelas pelo teclado. As teclas de sempre continuam iguais, e o jogo pergunta antes de trocar uma tecla que já é usada."
   },
   {
    "cat": "novo",
    "titulo": "Filtro de fraqueza no MAPA",
    "texto": "Em Tipos, no MAPA, escolha o tipo do seu Pokémon e a lista mostra as hunts que levam dano extra dele. Cada hunt mostra quanto: Dano 2× ou, quando os dois tipos do Pokémon são fracos contra ele, Dano 4×. O filtro de antes continua a um clique, em É do tipo, para achar os Pokémon de um tipo que você quer capturar."
   },
   {
    "cat": "novo",
    "titulo": "Mostrar no chat",
    "texto": "Na ficha do Pokémon, o botão Mostrar no chat agora pergunta onde mostrar: Mundo, Guilda (só os membros veem), Ajuda ou Mensagem para um treinador. Em Mensagem para, os amigos online vêm primeiro, com quem você conversou por último em cima, e um clique já manda. Cada lugar tem a sua própria espera."
   },
   {
    "cat": "novo",
    "titulo": "Raid Gigantamax grátis neste sábado",
    "texto": "Neste sábado, 21/11, toda guilda com o Altar liberado faz a Raid Gigantamax sem comprar Baús. Os Baús que estão na caixa ficam guardados para os próximos dias."
   },
   {
    "cat": "buff",
    "titulo": "Caças acima do Crobat rendem mais",
    "texto": "As caças acima do Crobat agora rendem um pouco mais de XP por hora que ele. Em Typhlosion, Politoed, Blissey, Magcargo, Kingdra, Tyranitar e Scizor os Pokémon caem mais rápido; Magcargo e Qwilfish também dão mais XP por abate. O loot de cada abate não muda.",
    "pokemon": [
     157,
     186,
     242,
     219,
     230,
     248,
     212,
     211
    ],
    "obs": "Confere com os dados do jogo de hoje: essas 7 caças de Johto têm resistência reduzida (de ×0,51 a ×0,9), e Magcargo e Qwilfish dão mais XP por abate (×1,49 e ×1,8)."
   },
   {
    "cat": "ajuste",
    "titulo": "Análise da caça separa o Exp. Share",
    "texto": "Na Análise da caça, a XP Pokémon mostra só o Pokémon que caça, com o XP por hora dele. Logo abaixo, cada Pokémon com Exp. Share aparece com o próprio XP por hora. O número grande não soma mais a XP do Exp. Share."
   },
   {
    "cat": "ajuste",
    "titulo": "Regras do chat",
    "texto": "Os Termos de Uso agora têm regras para o chat do jogo e o Discord: nada de reclamação repetida no chat geral (para isso existe o suporte), flood, ofensa, ataque pessoal ou incentivo para outros saírem do jogo. Quem descumprir pode ser silenciado e, nos casos graves ou de reincidência, banido."
   },
   {
    "cat": "buff",
    "titulo": "Mini TM Box e Doce Dourado no Baú",
    "texto": "A Mini TM Box e o Doce Dourado saem do Baú Gigantamax com mais que o dobro de frequência. O resto do Baú continua igual: os itens de sempre e no máximo um item bom por Baú."
   },
   {
    "cat": "ajuste",
    "titulo": "Barrinha de bônus",
    "texto": "O aviso de bônus (como o +10% de XP do fim de semana) não fica mais em cima do relógio da batalha. Agora ele é uma barrinha ao lado do AUTO, com o bônus e o tempo que falta; no último dia o tempo vai caindo minuto a minuto: 23:59, 23:58... Quer em outro lugar? Segure e arraste a barrinha para onde quiser, com o mouse ou com o dedo, e o jogo guarda o lugar. Dois cliques e ela volta para o lado do AUTO. Deixando o mouse parado em cima dela, ou com um toque no celular, aparece o aviso inteiro, com o dia e a hora em que o bônus acaba. Ideia de um jogador: valeu!"
   },
   {
    "cat": "ajuste",
    "titulo": "Favoritos do Mercado",
    "texto": "No Mercado, o coração agora guarda só o anúncio em que você clicou, e não todos os Pokémon da mesma espécie. Meus favoritos mostra exatamente os anúncios que você marcou. Quando um deles é vendido ou sai do mercado, ele sai dos favoritos sozinho. As espécies favoritadas antes saíram da lista. Os itens favoritos continuam como estavam."
   },
   {
    "cat": "ajuste",
    "titulo": "Raid Gigantamax: nível da guilda",
    "texto": "Na Raid Gigantamax, a linha do nível da guilda agora diz que é bônus de drop a partir do nível 15: a raid não pede nível da guilda. O Ovo Gigantamax aparece como Drop único, porque ele nunca traz Pokémon lendário."
   },
   {
    "cat": "ajuste",
    "titulo": "Hunt de Heracross na Berry Forest",
    "texto": "A hunt de Heracross saiu do Ilex Forest e agora fica na Berry Forest. Os Heracross nascem um de cada vez e mais espalhados, longe uns dos outros, em vez de em grupos. Para compensar a caminhada, a XP por abate subiu um pouco.",
    "pokemon": [
     214
    ],
    "obs": "Nos dados do jogo de hoje, a caça johto-heracross tem XP ×0,85. O anúncio diz que subiu um pouco, mas não diz de quanto."
   },
   {
    "cat": "buff",
    "titulo": "Hyper Beam recarrega mais rápido",
    "tierList": true,
    "texto": "O Hyper Beam agora recarrega em 10 segundos, e não mais em 12. Poder 150, precisão e a parada de 1,5 segundo depois do acerto continuam iguais. Vale para todo Pokémon que usa o golpe, inclusive selvagens como Snorlax e Dragonite e os treinadores.",
    "mudancas": [
     {
      "o": "Recarga",
      "antes": "12 s",
      "depois": "10 s"
     }
    ],
    "golpe": 63,
    "obs": "Poder 150, precisão e a parada de 1,5 s continuam. Vale também para selvagens e treinadores. Confere com os dados do jogo de hoje."
   },
   {
    "cat": "ajuste",
    "titulo": "Você na lista do PvP",
    "texto": "Na aba Desafiar do PvP, você agora aparece na lista de treinadores, na altura do seu ELO, com o selo VOCÊ. O botão Ver ranking leva ao Ranking de ELO, onde fica a sua posição entre todos os treinadores."
   },
   {
    "cat": "nerf",
    "titulo": "Raid Gigantamax: XP só na vitória",
    "texto": "A Raid Gigantamax agora dá XP só quando a guilda vence. No fim da luta, a tela mostra tudo o que você ganhou: os itens + a EXP."
   },
   {
    "cat": "ajuste",
    "titulo": "Últimos shinies no Ranking",
    "texto": "No RANKING > Shinies, a caixinha À venda deixa na lista só os shinies que estão no Mercado; clique de novo para ver todos. Em cima da lista agora aparecem os últimos shinies tirados no jogo, com quem tirou, qual Pokémon e há quanto tempo. Clicando num dos últimos shinies, o ranking vai até ele e escurece os outros por um momento, para você achar na hora. Se ele estiver no Ver mais, a coleção do treinador já abre nele."
   },
   {
    "cat": "ajuste",
    "titulo": "Duas Copas no sábado",
    "texto": "A aba TORNEIO do PVP agora mostra as duas Copas Anti-AFK do sábado lado a lado: a das 16h, sem limite de nível, e a das 20h, no nível 100. Cada uma tem a sua inscrição, a sua chave e o seu botão Últimos vencedores. Os diamantes do 2º ao 8º lugar das 16h agora entram na conta sozinhos quando a final acaba. As duas Copas fecham as inscrições uma hora antes, às 15h e às 19h, e sorteiam a chave 10 minutos antes, só com quem estiver no jogo. Quem não estiver fica de fora. A inscrição das duas não é devolvida em nenhum caso, nem a quem não comparece."
   },
   {
    "cat": "correcao",
    "titulo": "Botão MECÂNICAS em telas médias",
    "texto": "Em telas de até 1000 px, como tablet em pé ou janela estreita no PC, o botão MECÂNICAS ficava em cima do ANALISADOR e ele sumia. Agora o MECÂNICAS fica logo acima do ANALISADOR, como nas telas grandes. Abaixo de 700 px, os dois ficam lado a lado, ao lado do chat."
   },
   {
    "cat": "correcao",
    "titulo": "Toca Gigantamax mais leve",
    "texto": "Na Toca Gigantamax, cada golpe de cada Pokémon ia para a tela de todo mundo, e a janela da raid chegava várias vezes por segundo. Agora você vê só os golpes e os números do seu Pokémon e os golpes do Gigantamax, e a janela se atualiza uma vez por segundo. A vida dele continua descendo na hora."
   },
   {
    "cat": "correcao",
    "titulo": "Guerra de Castelo sem travar",
    "texto": "Com muita gente no castelo, cada golpe fazia o servidor checar as guildas de novo e a guerra travava. Agora a guerra aguenta bem mais lutadores sem engasgar. A lista com os times de todos chega a quem abre a janela da guerra. E o castelo não espera mais o servidor gravar: o estado da bandeira e a convocação do líder seguem na hora, mesmo quando outro canal está salvando, sem as paradas de meio segundo no meio da luta."
   },
   {
    "cat": "correcao",
    "titulo": "Janela GUILDA",
    "texto": "Enquanto você caçava, a janela GUILDA era desenhada de novo a cada segundo, e rolar a aba Nível travava, principalmente no celular e em guildas grandes. Agora ela só muda quando algo na guilda muda, e o seu gold é atualizado sozinho."
   },
   {
    "cat": "correcao",
    "titulo": "MAPA gasta menos memória",
    "texto": "O MAPA gasta bem menos memória: a figura da região chega em pedaços prontos, só os que aparecem na tela, e no celular tudo é devolvido ao fechar o MAPA. Menos chance de o jogo fechar ao abrir o MAPA, principalmente no iPhone. O mapa continua igual, com os mesmos detalhes no zoom. No computador ele também fica mais leve."
   },
   {
    "cat": "correcao",
    "titulo": "Baús quando a guilda perde",
    "texto": "Se a guilda perder a Raid Gigantamax, os Baús continuam na caixa para o dia seguinte. Se vencer, só saem os Baús entregues, e os que sobram ficam na caixa."
   },
   {
    "cat": "correcao",
    "titulo": "Raid lotada mais leve",
    "texto": "Na raid lotada, cada golpe de cada jogador ia para a tela de todo mundo, e o jogo engasgava. Agora você vê só os golpes e os números do seu Pokémon. A vida do chefe continua descendo e os golpes dele continuam aparecendo para todos. Com a arena cheia, você vê os 30 treinadores mais perto de você, cada um com o seu Pokémon, e não todos que estão lá. O ranking, a vida do chefe e os avisos dos golpes dele continuam iguais. Quando muita gente desmaiava de uma vez no golpe do chefe, ou quando o chefe caía e todos recebiam os prêmios, o servidor parava para gravar e a raid travava. Agora isso acontece aos poucos e a luta fica bem mais lisa. Quando o golpe em área do chefe derruba muita gente de uma vez, os derrubados saem da raid um instante depois, aos poucos, em vez de todos no mesmo momento: a luta não para para quem continua de pé."
   },
   {
    "cat": "correcao",
    "titulo": "Togepi do ovo de Johto evolui",
    "texto": "O Togepi que nasce do ovo da missão Bem-vindo a Johto não conseguia evoluir sem Doce Dourado: a amizade não chegava ao que a evolução pede antes do nível 100. Agora ele nasce com mais amizade e evolui para Togetic 10 níveis depois, no nível 75. Quem já tem esse Togepi também foi corrigido. No nível 75 ou acima, ele evolui para Togetic quando você entra no jogo. Abaixo do 75, ele evolui ao chegar no 75. Os outros Togepi, das caçadas e dos ovos, continuam como estavam. O shiny e o IV do ovo não mudaram.",
    "mudancas": [
     {
      "o": "Evolui para Togetic",
      "depois": "no Nv. 75"
     }
    ],
    "pokemon": [
     175
    ]
   }
  ],
  "original": "🛠️ Notas da atualização — 21/11/2026\n✨ Novidades\n• Todo sábado às 20h tem uma Copa em que todos os Pokémon lutam no nível 100, com os golpes que já sabem. Shiny, Mega e Laboratório lutam como Pokémon normal, e os itens X e o bônus de clã não valem: quem começou hoje luta de igual para igual com quem joga desde o início.\n• A inscrição vai até as 19h. Às 19h50 a chave é sorteada só com quem estiver no jogo. Do 1º ao 8º lugar, de 150 a 20 diamantes vinculados, que entram na conta sozinhos quando a final acaba.\n• Derrotou o Articuno? Cada um ganha uma caixa pela sua parte do dano: Diamond, Platinum, Gold, Silver ou Bronze, mais 5 a 30 AFK Balls. Na Raid Gigantamax, todo Baú traz uma Gigantamax Box. Abra na BOLSA para sortear um prêmio, ou venda a caixa no mercado.\n• A Raid Gigantamax da guilda agora também sorteia 11 Gigantamax brilhantes junto das 36 Megas: Venusaur, Charizard, Blastoise, Butterfree, Pikachu, Meowth, Machamp, Gengar, Lapras, Eevee e Snorlax. Eles andam pelo mapa no estilo GBA, com a arte de shadowurshifu.\n• Em Amigos > Conversas, cada conversa tem agora uma lixeira. Ela some só da sua lista: a outra pessoa continua com a dela. Se a pessoa mandar outra mensagem, a conversa volta só com o que veio depois.\n• Em Configurações, na aba Controles, você escolhe a tecla de cada janela, ação e golpe: clique nela e aperte a nova. Dá para abrir a Poképédia, a Bolsa, o PC e as outras janelas pelo teclado. As teclas de sempre continuam iguais, e o jogo pergunta antes de trocar uma tecla que já é usada.\n• Em Tipos, no MAPA, escolha o tipo do seu Pokémon e a lista mostra as hunts que levam dano extra dele. Cada hunt mostra quanto: Dano 2× ou, quando os dois tipos do Pokémon são fracos contra ele, Dano 4×.\n• O filtro de antes continua a um clique, em É do tipo, para achar os Pokémon de um tipo que você quer capturar.\n• Na ficha do Pokémon, o botão Mostrar no chat agora pergunta onde mostrar: Mundo, Guilda (só os membros veem), Ajuda ou Mensagem para um treinador. Em Mensagem para, os amigos online vêm primeiro, com quem você conversou por último em cima, e um clique já manda. Cada lugar tem a sua própria espera.\n• Neste sábado, 21/11, toda guilda com o Altar liberado faz a Raid Gigantamax sem comprar Baús. Os Baús que estão na caixa ficam guardados para os próximos dias.\n🔧 Ajustes\n• As caças acima do Crobat agora rendem um pouco mais de XP por hora que ele. Em Typhlosion, Politoed, Blissey, Magcargo, Kingdra, Tyranitar e Scizor os Pokémon caem mais rápido; Magcargo e Qwilfish também dão mais XP por abate. O loot de cada abate não muda.\n• Na Análise da caça, a XP Pokémon mostra só o Pokémon que caça, com o XP por hora dele. Logo abaixo, cada Pokémon com Exp. Share aparece com o próprio XP por hora. O número grande não soma mais a XP do Exp. Share.\n• Os Termos de Uso agora têm regras para o chat do jogo e o Discord: nada de reclamação repetida no chat geral (para isso existe o suporte), flood, ofensa, ataque pessoal ou incentivo para outros saírem do jogo. Quem descumprir pode ser silenciado e, nos casos graves ou de reincidência, banido.\n• A Mini TM Box e o Doce Dourado saem do Baú Gigantamax com mais que o dobro de frequência. O resto do Baú continua igual: os itens de sempre e no máximo um item bom por Baú.\n• O aviso de bônus (como o +10% de XP do fim de semana) não fica mais em cima do relógio da batalha. Agora ele é uma barrinha ao lado do AUTO, com o bônus e o tempo que falta; no último dia o tempo vai caindo minuto a minuto: 23:59, 23:58...\n• Quer em outro lugar? Segure e arraste a barrinha para onde quiser, com o mouse ou com o dedo, e o jogo guarda o lugar. Dois cliques e ela volta para o lado do AUTO.\n• Deixando o mouse parado em cima dela, ou com um toque no celular, aparece o aviso inteiro, com o dia e a hora em que o bônus acaba. Ideia de um jogador: valeu!\n• No Mercado, o coração agora guarda só o anúncio em que você clicou, e não todos os Pokémon da mesma espécie. Meus favoritos mostra exatamente os anúncios que você marcou. Quando um deles é vendido ou sai do mercado, ele sai dos favoritos sozinho.\n• As espécies favoritadas antes saíram da lista. Os itens favoritos continuam como estavam.\n• Na Raid Gigantamax, a linha do nível da guilda agora diz que é bônus de drop a partir do nível 15: a raid não pede nível da guilda. O Ovo Gigantamax aparece como Drop único, porque ele nunca traz Pokémon lendário.\n• A hunt de Heracross saiu do Ilex Forest e agora fica na Berry Forest. Os Heracross nascem um de cada vez e mais espalhados, longe uns dos outros, em vez de em grupos. Para compensar a caminhada, a XP por abate subiu um pouco.\n• O Hyper Beam agora recarrega em 10 segundos, e não mais em 12. Poder 150, precisão e a parada de 1,5 segundo depois do acerto continuam iguais. Vale para todo Pokémon que usa o golpe, inclusive selvagens como Snorlax e Dragonite e os treinadores.\n• Na aba Desafiar do PvP, você agora aparece na lista de treinadores, na altura do seu ELO, com o selo VOCÊ. O botão Ver ranking leva ao Ranking de ELO, onde fica a sua posição entre todos os treinadores.\n• A Raid Gigantamax agora dá XP só quando a guilda vence. No fim da luta, a tela mostra tudo o que você ganhou: os itens + a EXP.\n• No RANKING > Shinies, a caixinha À venda deixa na lista só os shinies que estão no Mercado; clique de novo para ver todos. Em cima da lista agora aparecem os últimos shinies tirados no jogo, com quem tirou, qual Pokémon e há quanto tempo.\n• Clicando num dos últimos shinies, o ranking vai até ele e escurece os outros por um momento, para você achar na hora. Se ele estiver no Ver mais, a coleção do treinador já abre nele.\n• A aba TORNEIO do PVP agora mostra as duas Copas Anti-AFK do sábado lado a lado: a das 16h, sem limite de nível, e a das 20h, no nível 100. Cada uma tem a sua inscrição, a sua chave e o seu botão Últimos vencedores.\n• Os diamantes do 2º ao 8º lugar das 16h agora entram na conta sozinhos quando a final acaba.\n• As duas Copas fecham as inscrições uma hora antes, às 15h e às 19h, e sorteiam a chave 10 minutos antes, só com quem estiver no jogo. Quem não estiver fica de fora.\n• A inscrição das duas não é devolvida em nenhum caso, nem a quem não comparece.\n✅ Correções\n• Em telas de até 1000 px, como tablet em pé ou janela estreita no PC, o botão MECÂNICAS ficava em cima do ANALISADOR e ele sumia. Agora o MECÂNICAS fica logo acima do ANALISADOR, como nas telas grandes. Abaixo de 700 px, os dois ficam lado a lado, ao lado do chat.\n• Na Toca Gigantamax, cada golpe de cada Pokémon ia para a tela de todo mundo, e a janela da raid chegava várias vezes por segundo. Agora você vê só os golpes e os números do seu Pokémon e os golpes do Gigantamax, e a janela se atualiza uma vez por segundo. A vida dele continua descendo na hora.\n• Com muita gente no castelo, cada golpe fazia o servidor checar as guildas de novo e a guerra travava. Agora a guerra aguenta bem mais lutadores sem engasgar. A lista com os times de todos chega a quem abre a janela da guerra.\n• E o castelo não espera mais o servidor gravar: o estado da bandeira e a convocação do líder seguem na hora, mesmo quando outro canal está salvando, sem as paradas de meio segundo no meio da luta.\n• Enquanto você caçava, a janela GUILDA era desenhada de novo a cada segundo, e rolar a aba Nível travava, principalmente no celular e em guildas grandes. Agora ela só muda quando algo na guilda muda, e o seu gold é atualizado sozinho.\n• O MAPA gasta bem menos memória: a figura da região chega em pedaços prontos, só os que aparecem na tela, e no celular tudo é devolvido ao fechar o MAPA. Menos chance de o jogo fechar ao abrir o MAPA, principalmente no iPhone.\n• O mapa continua igual, com os mesmos detalhes no zoom. No computador ele também fica mais leve.\n• Se a guilda perder a Raid Gigantamax, os Baús continuam na caixa para o dia seguinte. Se vencer, só saem os Baús entregues, e os que sobram ficam na caixa.\n• Na raid lotada, cada golpe de cada jogador ia para a tela de todo mundo, e o jogo engasgava. Agora você vê só os golpes e os números do seu Pokémon. A vida do chefe continua descendo e os golpes dele continuam aparecendo para todos.\n• Com a arena cheia, você vê os 30 treinadores mais perto de você, cada um com o seu Pokémon, e não todos que estão lá. O ranking, a vida do chefe e os avisos dos golpes dele continuam iguais.\n• Quando muita gente desmaiava de uma vez no golpe do chefe, ou quando o chefe caía e todos recebiam os prêmios, o servidor parava para gravar e a raid travava. Agora isso acontece aos poucos e a luta fica bem mais lisa.\n• Quando o golpe em área do chefe derruba muita gente de uma vez, os derrubados saem da raid um instante depois, aos poucos, em vez de todos no mesmo momento: a luta não para para quem continua de pé.\n• O Togepi que nasce do ovo da missão Bem-vindo a Johto não conseguia evoluir sem Doce Dourado: a amizade não chegava ao que a evolução pede antes do nível 100. Agora ele nasce com mais amizade e evolui para Togetic 10 níveis depois, no nível 75.\n• Quem já tem esse Togepi também foi corrigido. No nível 75 ou acima, ele evolui para Togetic quando você entra no jogo. Abaixo do 75, ele evolui ao chegar no 75.\n• Os outros Togepi, das caçadas e dos ovos, continuam como estavam. O shiny e o IV do ovo não mudaram.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 249,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 146,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    }
   ],
   "metodo": "Estimativa com os dados de hoje: o \"antes\" volta a recarga do Hyper Beam para 12 s, como diz o anúncio."
  }
 },
 {
  "id": "2026-11-20",
  "data": "2026-11-20",
  "titulo": "Raid Gigantamax e Hoenn mais forte",
  "fonte": "#anuncios do pokeAFK, 20/11 às 06:29",
  "resumo": "Raid Gigantamax diária da guilda, guilda até o nível 30 e selvagens de Hoenn do 200 ao 300.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Raid Gigantamax da guilda",
    "texto": "Toda guilda enfrenta junta uma Mega brilhante por dia. Cada Baú comprado (₽2 mi e 1 Pokémon do PC Nv. 30+) vai para a caixa da guilda. Comprar não garante Baú: eles só são entregues se a guilda vencer o Gigantamax, para quem deu mais dano. Quem luta ganha XP de treinador, até 5 mi.",
    "mudancas": [
     {
      "o": "Baú",
      "depois": "₽2 mi e 1 Pokémon Nv. 30+"
     },
     {
      "o": "XP de treinador",
      "depois": "até 5 mi"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Nível da guilda até 30",
    "texto": "A guilda sobe de nível sozinha, até o 30: até o nível 10 só com o XP dos membros, e do 11 ao 30 com o XP e o gold doado na aba Nível, que é queimado na doação. Os níveis 15, 20, 25 e 30 dão moldura e título. Cada guilda manteve o nível e a barra que tinha."
   },
   {
    "cat": "novo",
    "titulo": "Vice-líder e recrutadores",
    "texto": "A guilda ganhou um vice-líder, que assume se o líder sair, e até 3 recrutadores, que convidam e aceitam pedidos. O líder e o vice publicam o anúncio da guilda. As vagas agora só aumentam subindo de nível: 55 no nível 10 e até 85 no nível 30.",
    "mudancas": [
     {
      "o": "Vagas",
      "depois": "55 no nível 10, até 85 no 30"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Selvagens de Hoenn do 200 ao 300",
    "texto": "Os Pokémon selvagens das caças de Hoenn agora vão do nível 200 ao 300: da Rota 102, no 200, até o Salamence, que chega ao 300. Eles têm mais HP, batem mais forte e aguentam mais golpes.",
    "mudancas": [
     {
      "o": "Nível dos selvagens",
      "antes": "175 a 275",
      "depois": "200 a 300"
     }
    ],
    "regioes": [
     "Hoenn"
    ],
    "obs": "A faixa antiga é a do anúncio de 08/11. Confere com os dados do jogo de hoje: as caças de Hoenn vão de 175 a 275 no mapa, e o combate soma 25 (200 a 300)."
   },
   {
    "cat": "ajuste",
    "titulo": "Vitórias em ginásio fora do chat",
    "texto": "As vitórias em ginásio não aparecem mais no chat de todos, para a conversa ficar livre. Quem vence continua vendo a insígnia ganha nas próprias mensagens. No chat ficam só os novos campeões de cada Liga, quando entram para o Hall da Fama."
   },
   {
    "cat": "nerf",
    "titulo": "Reator pede Poeira Estelar",
    "texto": "Aceitar a missão Consertar o reator pede 100 Poeira Estelar além dos ₽10 mi. Cada tentativa do +11 ao +15 também consome Poeira Estelar, mesmo quando falha: 100, 125, 160, 200 e 250. O Técnico do laboratório tem um ícone sobre a cabeça depois que você libera o refino. A Poképédia também mostra a Poeira Estelar da missão do reator e de cada tentativa do +11 ao +15. Ela se perde na falha.",
    "mudancas": [
     {
      "o": "Aceitar a missão",
      "antes": "₽10 mi",
      "depois": "₽10 mi e 100 Poeira Estelar"
     },
     {
      "o": "Tentativas do +11 ao +15",
      "depois": "100, 125, 160, 200 e 250 Poeira Estelar"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Líder atual em Líderes de Clã",
    "texto": "Em Líderes de Clã, veja o líder atual com a força e os Pokémon dele acima do Pódio de Poder. A janela também mostra quantos times da lista têm mais poder que o dele."
   },
   {
    "cat": "nerf",
    "titulo": "Boost de gold da guilda mais caro",
    "texto": "A partir de domingo, 22/11, às 21h, os três últimos degraus do boost de gold da guilda ficam mais caros: +8% de XP com ₽45 mi doados na semana, +9% com ₽70 mi e +10% com ₽100 mi. Os sete primeiros não mudam.",
    "mudancas": [
     {
      "o": "+8%",
      "depois": "₽45 mi na semana"
     },
     {
      "o": "+9%",
      "depois": "₽70 mi"
     },
     {
      "o": "+10%",
      "antes": "₽10 mi",
      "depois": "₽100 mi"
     }
    ],
    "obs": "O preço antigo do +10% é o do anúncio de 07/11."
   },
   {
    "cat": "correcao",
    "titulo": "Equipe volta a responder depois da batalha",
    "texto": "Depois de uma batalha, como a luta contra um líder de ginásio, os Pokémon da equipe no cartão às vezes paravam de responder ao clique até atualizar a página. Agora a equipe responde assim que a batalha acaba, e um clique durante a batalha diz por que a troca de principal ainda não pode ser feita."
   },
   {
    "cat": "correcao",
    "titulo": "Borda dos mapas",
    "texto": "Perto da borda de muitos mapas de Kanto e Hoenn, o cenário terminava numa linha reta, com uma faixa de árvores ou de montanha cortando a tela. Agora a paisagem continua além da borda e se encerra naturalmente, como no resto do jogo."
   },
   {
    "cat": "correcao",
    "titulo": "Bônus do clã é de combate",
    "texto": "O bônus do clã é de combate: ataque e defesa dos seus Pokémon dos tipos do clã, em toda batalha. Ele não muda XP nem drop. A janela do clã agora mostra assim, por exemplo \"+15% em combate\". Cada mestre vencido na base dá +5% em combate, até +20%. O líder do clã ganha mais +5%. Vale em caças, treinadores, PvP, Ranqueada, torneio e guerra de guildas, só para os Pokémon dos tipos do clã.",
    "mudancas": [
     {
      "o": "Por mestre vencido",
      "depois": "+5% em combate, até +20%"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Impulso do Discord no Analisador",
    "texto": "O impulso no servidor do Discord não aparecia em BOOSTS DA SESSÃO, na ANÁLISE DA CAÇA. Agora a linha Aparição Shiny mostra +5% com 1 impulso ou +10% com 2, e os shinies vistos e capturados enquanto ele estava ativo."
   },
   {
    "cat": "correcao",
    "titulo": "Alfinete da missão no MAPA",
    "texto": "No MAPA de uma missão, clicar no alfinete do personagem podia escolher a caçada desenhada embaixo dele, e o ENTRAR levava para a caçada. Agora o alfinete, e também a etiqueta da missão no canto, abre um cartão próprio com Ver no mapa e Ir até lá, que leva até o personagem."
   }
  ],
  "original": "🛠️ Notas da atualização — 20/11/2026\n✨ Novidades\n• Toda guilda enfrenta junta uma Mega brilhante por dia. Cada Baú comprado (₽2 mi e 1 Pokémon do PC Nv. 30+) vai para a caixa da guilda. Comprar não garante Baú: eles só são entregues se a guilda vencer o Gigantamax, para quem deu mais dano. Quem luta ganha XP de treinador, até 5 mi.\n• A guilda sobe de nível sozinha, até o 30: até o nível 10 só com o XP dos membros, e do 11 ao 30 com o XP e o gold doado na aba Nível, que é queimado na doação. Os níveis 15, 20, 25 e 30 dão moldura e título. Cada guilda manteve o nível e a barra que tinha.\n• A guilda ganhou um vice-líder, que assume se o líder sair, e até 3 recrutadores, que convidam e aceitam pedidos. O líder e o vice publicam o anúncio da guilda. As vagas agora só aumentam subindo de nível: 55 no nível 10 e até 85 no nível 30.\n• Os Pokémon selvagens das caças de Hoenn agora vão do nível 200 ao 300: da Rota 102, no 200, até o Salamence, que chega ao 300. Eles têm mais HP, batem mais forte e aguentam mais golpes.\n🔧 Ajustes\n• As vitórias em ginásio não aparecem mais no chat de todos, para a conversa ficar livre. Quem vence continua vendo a insígnia ganha nas próprias mensagens. No chat ficam só os novos campeões de cada Liga, quando entram para o Hall da Fama.\n• Aceitar a missão Consertar o reator pede 100 Poeira Estelar além dos ₽10 mi. Cada tentativa do +11 ao +15 também consome Poeira Estelar, mesmo quando falha: 100, 125, 160, 200 e 250.\n• O Técnico do laboratório tem um ícone sobre a cabeça depois que você libera o refino. A Poképédia também mostra a Poeira Estelar da missão do reator e de cada tentativa do +11 ao +15. Ela se perde na falha.\n• Em Líderes de Clã, veja o líder atual com a força e os Pokémon dele acima do Pódio de Poder. A janela também mostra quantos times da lista têm mais poder que o dele.\n• A partir de domingo, 22/11, às 21h, os três últimos degraus do boost de gold da guilda ficam mais caros: +8% de XP com ₽45 mi doados na semana, +9% com ₽70 mi e +10% com ₽100 mi. Os sete primeiros não mudam.\n✅ Correções\n• Depois de uma batalha, como a luta contra um líder de ginásio, os Pokémon da equipe no cartão às vezes paravam de responder ao clique até atualizar a página. Agora a equipe responde assim que a batalha acaba, e um clique durante a batalha diz por que a troca de principal ainda não pode ser feita.\n• Perto da borda de muitos mapas de Kanto e Hoenn, o cenário terminava numa linha reta, com uma faixa de árvores ou de montanha cortando a tela. Agora a paisagem continua além da borda e se encerra naturalmente, como no resto do jogo.\n• O bônus do clã é de combate: ataque e defesa dos seus Pokémon dos tipos do clã, em toda batalha. Ele não muda XP nem drop. A janela do clã agora mostra assim, por exemplo \"+15% em combate\".\n• Cada mestre vencido na base dá +5% em combate, até +20%. O líder do clã ganha mais +5%.\n• Vale em caças, treinadores, PvP, Ranqueada, torneio e guerra de guildas, só para os Pokémon dos tipos do clã.\n• O impulso no servidor do Discord não aparecia em BOOSTS DA SESSÃO, na ANÁLISE DA CAÇA. Agora a linha Aparição Shiny mostra +5% com 1 impulso ou +10% com 2, e os shinies vistos e capturados enquanto ele estava ativo.\n• No MAPA de uma missão, clicar no alfinete do personagem podia escolher a caçada desenhada embaixo dele, e o ENTRAR levava para a caçada. Agora o alfinete, e também a etiqueta da missão no canto, abre um cartão próprio com Ver no mapa e Ir até lá, que leva até o personagem.",
  "impacto": null
 },
 {
  "id": "2026-11-19",
  "data": "2026-11-19",
  "titulo": "Reator: Boost até +15 e três mentas",
  "fonte": "#anuncios do pokeAFK, 19/11 às 02:33",
  "resumo": "A missão do reator libera o Boost do +11 ao +15, a Ranqueada passa a ser por fila e a estufa vende três mentas.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Missão do reator: Boost até +15",
    "texto": "No laboratório de Johto, a missão Consertar o reator (treinador Nv. 170, ₽10 mi para começar) expulsa a Equipe Rocket e libera o Boost do +11 ao +15. Cada etapa acima do +10 custa de ₽10 mi a ₽50 mi e de 350 a 450 do material, com 60% de chance de sucesso. Na falha, o gold e o material se perdem e há 30% de chance de voltar um nível, nunca abaixo do +10. Acima do +10, cada etapa vale meio IV. Nas lutas entre jogadores, o Boost conta no máximo +10.",
    "mudancas": [
     {
      "o": "Chance de sucesso",
      "depois": "60%"
     },
     {
      "o": "Custo por etapa",
      "depois": "₽10 mi a ₽50 mi e 350 a 450 de material"
     },
     {
      "o": "Cada etapa acima do +10",
      "depois": "½ IV"
     },
     {
      "o": "Boost no PvP",
      "depois": "conta até +10"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Janela CANAIS",
    "texto": "A janela CANAIS ficou mais clara: o canal em que você está aparece em destaque no topo, cada canal tem o número numa placa, a barra de lotação e o selo dos amigos que estão lá, e o botão Trocar ficou azul, com ícone."
   },
   {
    "cat": "novo",
    "titulo": "Lupa nos itens de missão",
    "texto": "Nas missões, cada item pedido ganhou uma lupa, também nas escolhas do que entregar. Toque nela para abrir a página do item na Poképédia, com onde conseguir e quem deixa cair."
   },
   {
    "cat": "novo",
    "titulo": "NPCs no MAPA do celular",
    "texto": "Em qualquer celular e no tablet, o MAPA agora mostra os NPCs: toque em NPCs para ver os treinadores no mapa e na lista, buscar, ver quem você já venceu hoje e se teleportar até eles. No MAPA só com a lista, os NPCs têm uma aba própria."
   },
   {
    "cat": "novo",
    "titulo": "Ranqueada por fila",
    "texto": "Agora só luta quem está na fila. Entre uma vez e o seu time luta sozinho uma vez por hora, mesmo com o jogo fechado, contra alguém da fila com ELO parecido. Saia quando quiser. Em toda luta o que um ganha o outro perde, e o time luta na ordem que você montou. Lutar agora começa a luta na hora quando o seu time já descansou da última. Faixas novas: Ouro a partir de 1300, Diamante a partir de 1550 e Mestre a partir de 1800. Do Diamante para cima, quem fica 24 horas sem lutar e fora da fila perde 15 de ELO por dia. GM não participa da Ranqueada.",
    "mudancas": [
     {
      "o": "Ouro",
      "depois": "1300"
     },
     {
      "o": "Diamante",
      "depois": "1550"
     },
     {
      "o": "Mestre",
      "depois": "1800"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Selo MOD",
    "texto": "Os moderadores do jogo agora têm o selo MOD amarelo ao lado do nome, no chat e no perfil. Quem ganha o cargo de Moderador no Discord recebe o selo sozinho, como o de Helper."
   },
   {
    "cat": "ajuste",
    "titulo": "Ícone do CLÃ",
    "texto": "O botão CLÃ do menu ganhou um ícone próprio: o estandarte vermelho do clã, no mesmo estilo dos outros ícones da barra."
   },
   {
    "cat": "ajuste",
    "titulo": "Desvincular Twitch e Kick",
    "texto": "No Bônus de live, a lixeira ao lado da conta desvincula a Twitch ou a Kick, 7 dias depois de vincular. Antes disso, ela mostra quanto tempo falta."
   },
   {
    "cat": "ajuste",
    "titulo": "Fim do aviso de Johto em construção",
    "texto": "O aviso de que Johto estava em construção não aparece mais ao chegar na região. Bom jogo por Johto!"
   },
   {
    "cat": "buff",
    "titulo": "Três mentas na estufa",
    "texto": "A estufa de Goldenrod agora vende três mentas. A Menta da Natureza sorteia 1 natureza, a Menta Especial 3 e a Menta Suprema 5, sempre diferentes da atual. Na retirada, você escolhe uma delas ou mantém a natureza que o Pokémon já tem: ele nunca piora. Menta da Natureza ₽5.000.000 (1 em 24 de vir uma natureza exata), Menta Especial ₽18.000.000 (1 em 8) e Menta Suprema ₽32.000.000 (1 em 4,8). O sorteio acontece quando o Pokémon entra na máquina, fica guardado e não muda ao reabrir a tela. Todas levam 12 horas ou 1 Acelerador de Partícula, e a menta é gasta de qualquer jeito: cada uma é um sorteio novo.",
    "mudancas": [
     {
      "o": "Menta da Natureza",
      "depois": "₽5 mi (1 em 24 de vir a natureza exata)"
     },
     {
      "o": "Menta Especial",
      "depois": "₽18 mi (1 em 8)"
     },
     {
      "o": "Menta Suprema",
      "depois": "₽32 mi (1 em 4,8)"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Botão AUTO na batalha",
    "texto": "Na batalha contra treinador, no celular deitado e em telas menores do computador, o botão AUTO ficava por cima do nome do treinador adversário. Agora, no celular, ele fica ao lado do botão de menu; no computador, os cartões da batalha ficam logo abaixo dele."
   },
   {
    "cat": "correcao",
    "titulo": "Time do clã ao vender",
    "texto": "Se um Pokémon do time do clã for vendido ou enviado, só ele sai do time e o poder cai: o líder continua no posto. O posto só fica vago se nenhum sobrar ou se o líder sair do clã. E agora dá para desafiar o líder mesmo com ele em outro canal."
   },
   {
    "cat": "correcao",
    "titulo": "Twitch e Kick no celular",
    "texto": "No celular, os botões da Twitch e da Kick sumiam do cartão do treinador por falta de espaço. Agora o Bônus de live, onde você vincula as contas, aparece no Menu do treinador."
   },
   {
    "cat": "correcao",
    "titulo": "Janela do Discord",
    "texto": "No celular deitado, a janela do Discord ficava desalinhada e a lixeira era pequena, colada no botão Abrir, que abria o Discord no toque. Agora a janela fica como no computador e a lixeira é um botão maior e separado."
   },
   {
    "cat": "correcao",
    "titulo": "Pokémon preso na quina",
    "texto": "Na caça, o seu Pokémon parava na quina de uma parede, na diagonal do selvagem, e ficava só no auto ataque, porque dali os golpes batiam na parede. Agora ele vai para o lado do selvagem e usa os golpes."
   },
   {
    "cat": "correcao",
    "titulo": "Chance de shiny em Boosts",
    "texto": "Em MECÂNICAS, Boosts, o Shiny mostrava ×1 mesmo com impulso no servidor do Discord. Agora mostra a chance que o jogo usa, com o Boost, os impulsos e o Buff de mundo. O card da caça no mapa também. Boost e impulsos vão até ×2,2, e o Buff de mundo conta por cima.",
    "mudancas": [
     {
      "o": "Boost e impulsos",
      "depois": "até ×2,2"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Mercado mostra o Pokémon inteiro",
    "texto": "No anúncio, na compra, na edição e nas ofertas, o mercado agora mostra o Boost do laboratório (+12, e quanto vale no PvP), se é macho ou fêmea, o Doce Dourado, a natureza, os IVs e os golpes. Assim ninguém compra ou vende sem ver o Pokémon inteiro."
   },
   {
    "cat": "correcao",
    "titulo": "Vitória contra treinador em 3 minutos",
    "texto": "Nas batalhas contra treinadores, como rotas, ginásios e Liga, só vence quem derruba o time inteiro antes dos 3 minutos. Se o tempo acabar e o treinador ainda tiver Pokémon de pé, a vitória é dele."
   },
   {
    "cat": "correcao",
    "titulo": "Placar do cassino",
    "texto": "No Seu placar do cassino, um giro que deu itens aparecia com ₽0 no grátis e −₽5.000 no pago, mesmo quando os itens valiam mais que a aposta. Agora cada giro soma o que os itens valem na venda, e os giros somados batem com o Resultado."
   }
  ],
  "original": "🛠️ Notas da atualização — 19/11/2026\n✨ Novidades\n• No laboratório de Johto, a missão Consertar o reator (treinador Nv. 170, ₽10 mi para começar) expulsa a Equipe Rocket e libera o Boost do +11 ao +15.\n• Cada etapa acima do +10 custa de ₽10 mi a ₽50 mi e de 350 a 450 do material, com 60% de chance de sucesso. Na falha, o gold e o material se perdem e há 30% de chance de voltar um nível, nunca abaixo do +10.\n• Acima do +10, cada etapa vale meio IV. Nas lutas entre jogadores, o Boost conta no máximo +10.\n• A janela CANAIS ficou mais clara: o canal em que você está aparece em destaque no topo, cada canal tem o número numa placa, a barra de lotação e o selo dos amigos que estão lá, e o botão Trocar ficou azul, com ícone.\n• Nas missões, cada item pedido ganhou uma lupa, também nas escolhas do que entregar. Toque nela para abrir a página do item na Poképédia, com onde conseguir e quem deixa cair.\n• Em qualquer celular e no tablet, o MAPA agora mostra os NPCs: toque em NPCs para ver os treinadores no mapa e na lista, buscar, ver quem você já venceu hoje e se teleportar até eles. No MAPA só com a lista, os NPCs têm uma aba própria.\n• Agora só luta quem está na fila. Entre uma vez e o seu time luta sozinho uma vez por hora, mesmo com o jogo fechado, contra alguém da fila com ELO parecido. Saia quando quiser. Em toda luta o que um ganha o outro perde, e o time luta na ordem que você montou.\n• Lutar agora começa a luta na hora quando o seu time já descansou da última.\n• Faixas novas: Ouro a partir de 1300, Diamante a partir de 1550 e Mestre a partir de 1800.\n• Do Diamante para cima, quem fica 24 horas sem lutar e fora da fila perde 15 de ELO por dia. GM não participa da Ranqueada.\n• Os moderadores do jogo agora têm o selo MOD amarelo ao lado do nome, no chat e no perfil. Quem ganha o cargo de Moderador no Discord recebe o selo sozinho, como o de Helper.\n🔧 Ajustes\n• O botão CLÃ do menu ganhou um ícone próprio: o estandarte vermelho do clã, no mesmo estilo dos outros ícones da barra.\n• No Bônus de live, a lixeira ao lado da conta desvincula a Twitch ou a Kick, 7 dias depois de vincular. Antes disso, ela mostra quanto tempo falta.\n• O aviso de que Johto estava em construção não aparece mais ao chegar na região. Bom jogo por Johto!\n• A estufa de Goldenrod agora vende três mentas. A Menta da Natureza sorteia 1 natureza, a Menta Especial 3 e a Menta Suprema 5, sempre diferentes da atual. Na retirada, você escolhe uma delas ou mantém a natureza que o Pokémon já tem: ele nunca piora.\n• Menta da Natureza ₽5.000.000 (1 em 24 de vir uma natureza exata), Menta Especial ₽18.000.000 (1 em 8) e Menta Suprema ₽32.000.000 (1 em 4,8).\n• O sorteio acontece quando o Pokémon entra na máquina, fica guardado e não muda ao reabrir a tela. Todas levam 12 horas ou 1 Acelerador de Partícula, e a menta é gasta de qualquer jeito: cada uma é um sorteio novo.\n✅ Correções\n• Na batalha contra treinador, no celular deitado e em telas menores do computador, o botão AUTO ficava por cima do nome do treinador adversário. Agora, no celular, ele fica ao lado do botão de menu; no computador, os cartões da batalha ficam logo abaixo dele.\n• Se um Pokémon do time do clã for vendido ou enviado, só ele sai do time e o poder cai: o líder continua no posto. O posto só fica vago se nenhum sobrar ou se o líder sair do clã. E agora dá para desafiar o líder mesmo com ele em outro canal.\n• No celular, os botões da Twitch e da Kick sumiam do cartão do treinador por falta de espaço. Agora o Bônus de live, onde você vincula as contas, aparece no Menu do treinador.\n• No celular deitado, a janela do Discord ficava desalinhada e a lixeira era pequena, colada no botão Abrir, que abria o Discord no toque. Agora a janela fica como no computador e a lixeira é um botão maior e separado.\n• Na caça, o seu Pokémon parava na quina de uma parede, na diagonal do selvagem, e ficava só no auto ataque, porque dali os golpes batiam na parede. Agora ele vai para o lado do selvagem e usa os golpes.\n• Em MECÂNICAS, Boosts, o Shiny mostrava ×1 mesmo com impulso no servidor do Discord. Agora mostra a chance que o jogo usa, com o Boost, os impulsos e o Buff de mundo. O card da caça no mapa também. Boost e impulsos vão até ×2,2, e o Buff de mundo conta por cima.\n• No anúncio, na compra, na edição e nas ofertas, o mercado agora mostra o Boost do laboratório (+12, e quanto vale no PvP), se é macho ou fêmea, o Doce Dourado, a natureza, os IVs e os golpes. Assim ninguém compra ou vende sem ver o Pokémon inteiro.\n• Nas batalhas contra treinadores, como rotas, ginásios e Liga, só vence quem derruba o time inteiro antes dos 3 minutos. Se o tempo acabar e o treinador ainda tiver Pokémon de pé, a vitória é dele.\n• No Seu placar do cassino, um giro que deu itens aparecia com ₽0 no grátis e −₽5.000 no pago, mesmo quando os itens valiam mais que a aposta. Agora cada giro soma o que os itens valem na venda, e os giros somados batem com o Resultado.",
  "impacto": null
 },
 {
  "id": "2026-11-18-2",
  "data": "2026-11-18",
  "titulo": "Hotfix: Articuno, Hoenn e clãs",
  "fonte": "#anuncios do pokeAFK, Max (Administrador), 18/11 às 15:49",
  "resumo": "O Articuno assume a Invasão Lendária, cada caça de Hoenn ganha recompensa própria e os clãs ganham regras novas.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Invasão Lendária: Articuno",
    "texto": "Hoje às 20h, o Articuno toma o lugar do Moltres na Invasão Lendária. Os prêmios saem pela posição na contribuição, até o 100º colocado. O palco ganhou rio de gelo, ataques de gelo e pedras comuns no lugar da lava.",
    "mudancas": [
     {
      "o": "Vida do chefe",
      "depois": "1.000.000"
     }
    ],
    "pokemon": [
     144
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Hoenn: quem encara mais, ganha mais",
    "texto": "Cada caça de Hoenn tem agora a própria recompensa de loot e de XP, medida pela dificuldade real. Kanto e Johto continuam iguais.",
    "regioes": [
     "Hoenn"
    ],
    "obs": "Confere com os dados do jogo de hoje: as 125 caças de Hoenn têm cada uma o seu ajuste."
   },
   {
    "cat": "ajuste",
    "titulo": "Clãs: regras novas",
    "texto": "Time do clã: só 1 Pokémon de cada espécie; times com espécie repetida precisam ser registrados de novo. Desafio ao líder: ₽10.000.000, cobrados só quando a batalha acontece, 1 vez por dia. Sair do clã: a taxa do seu nível e 7 dias para entrar em outro, ou 5 vezes a taxa para entrar na hora. Ao sair, o progresso no clã recomeça no primeiro mestre."
   },
   {
    "cat": "ajuste",
    "titulo": "Canais",
    "texto": "Ao voltar para o jogo, se o seu último canal estiver bem mais cheio que os outros, você entra direto no canal mais vazio."
   }
  ],
  "original": "Hotfix 18/11\n\nInvasão Lendária: Articuno\n\nHoje às 20h, o Articuno toma o lugar do Moltres na Invasão Lendária.\nO chefe agora tem 1.000.000 de vida.\nOs prêmios saem pela posição na contribuição, até o 100º colocado.\nO palco ganhou rio de gelo, ataques de gelo e pedras comuns no lugar da lava.\n\nHoenn: quem encara mais, ganha mais\nCada caça de Hoenn tem agora a própria recompensa de loot e de XP, medida pela dificuldade real.\nKanto e Johto continuam iguais.\n\nClãs: regras novas\nTime do clã: só 1 Pokémon de cada espécie. Times registrados com espécie repetida deixam de valer: registre de novo para disputar a liderança.\nDesafio ao líder: custa ₽10.000.000, cobrados só quando a batalha acontece, e vale 1 vez por dia, vencendo ou perdendo.\nSair do clã: pague a taxa do seu nível e espere 7 dias para entrar em outro, ou pague 5 vezes a taxa e entre em outro clã na hora.\nAo sair, o progresso no clã recomeça: quem entrar de novo, nele ou em outro, volta ao primeiro mestre.\n\nCanais\nAo voltar para o jogo, se o seu último canal estiver bem mais cheio que os outros, você entra direto no canal mais vazio.",
  "impacto": null
 },
 {
  "id": "2026-11-18-1",
  "data": "2026-11-18",
  "titulo": "Clãs e Ranqueada automática",
  "fonte": "#anuncios do pokeAFK, 18/11 às 15:37",
  "resumo": "Chegam os clãs, com quatro mestres e bônus para os tipos do clã, e a Ranqueada passa a ser automática.",
  "nota": "O fim das Novidades veio cortado na cópia do Discord (\"Em Líderes d…\").",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Clãs",
    "texto": "A partir do nível 80, com Kanto completo, escolha um clã em CLÃ. Cada clã treina os Pokémon de um elemento e tem emblema, uniforme, base e arena próprios. A Sede dos Clãs fica na Trainer Tower de Seven Island: lá, o representante de cada clã, diante do seu estandarte, abre a base. Na base ficam quatro mestres: o primeiro na entrada, o segundo à esquerda, o terceiro à direita e o Mestre do clã no centro, com os Pokémon de guarda em volta. Cada luta acontece na arena do clã. Vencer o primeiro mestre é entrar no clã. Os outros abrem nos níveis 150, 200 e 250. Cada mestre pede 500 abates de cada espécie que ele indicar, contados a partir do aceite, os itens que esses Pokémon deixam cair e as pedras do clã, um Pokémon de uma espécie certa com IV Tier 2 e, no terceiro e no quarto, um ovo da creche. Depois, ele luta com seis Pokémon do clã: do nível 80 ao 90 no primeiro, de 135 a 150 no segundo, de 180 a 200 no terceiro e de 225 a 250 no Mestre. Cada mestre vencido dá +5% de bônus aos seus Pokémon dos tipos do clã, até +20%, e o título aparece no seu perfil. Só o representante do clã, na Sede dos Clãs, abre a base: fale com ele para entrar. A saída da base traz você de volta para a frente dele. Líderes de Clã: registre de 1 a 6 Pokémon do clã. Para tirar o líder, o seu time precisa ter mais poder que o dele e vencer a batalha automática. O líder ganha a coroa, o título e mais +5% de bônus. Dá para trocar de clã, mas outro clã só abre 7 dias depois. Para voltar a um clã cujo primeiro mestre você já venceu, use Voltar ao clã, em CLÃ: você recupera os níveis que conquistou nele.",
    "mudancas": [
     {
      "o": "Primeiro mestre",
      "depois": "Nv. 80"
     },
     {
      "o": "Outros mestres",
      "depois": "Nv. 150, 200 e 250"
     },
     {
      "o": "Bônus por mestre vencido",
      "depois": "+5%, até +20%"
     },
     {
      "o": "Líder do clã",
      "depois": "mais +5%"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Ranqueada automática",
    "texto": "Em PVP, na RANQUEADA, toque em Procurar partida: o jogo acha alguém com ELO parecido e o seu time luta sozinho, sem parar a sua caça. Você pode assistir ao vivo ou só esperar o aviso com o resultado e os pontos. Os dois lados lutam com a mesma inteligência. Se ninguém aparecer em 45 segundos, você enfrenta o time salvo de um treinador fora da fila. Toda luta fica salva: em Suas batalhas e em Destaques, Assistir mostra o replay, com pausa e velocidade. Quando o seu time é escolhido enquanto você está fora, a luta aparece em Defesas. Se o seu time perder, você perde só metade do ELO, e no máximo 40 por dia. Se ele vencer, você ganha metade, desde que tenha buscado uma luta nas últimas 24 horas. São 15 lutas valendo ELO por dia, e as que você não usar ficam guardadas até 45. Vitórias seguidas valem mais, e a faixa alcançada fica garantida até o fim da temporada. O prêmio da temporada pede 10 lutas em que você buscou partida. Cada mês é uma temporada. As 5 primeiras lutas valem mais, e no fim do mês sai o prêmio por faixa: emblema e diamantes. Desafiar um treinador pelo nome continua, agora como duelo amistoso, sem ELO.",
    "mudancas": [
     {
      "o": "Lutas com ELO por dia",
      "depois": "15, acumulando até 45"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Coleção Marvel",
    "texto": "Chegou a Coleção Marvel na Loja de Diamantes, em Outfits, aba Multiverso: Capitão América, Homem de Ferro, Homem-Aranha, Hulk e Viúva Negra, visuais permanentes que andam, correm, pescam, surfam e mergulham. Cada um custa 15 diamantes, e os cinco juntos saem por 60."
   },
   {
    "cat": "novo",
    "titulo": "Cartão do clã",
    "texto": "Quem faz parte de um clã agora tem o perfil e a ficha do treinador na cor do clã, com um efeito animado do elemento: brasas no Brasaforte, neve no Marégelo, raios no Trovarde. O treinador aparece na sala do trono do clã. Uma placa mostra o emblema, o seu título no clã, o nível (de 1 a 4) e os tipos do clã. O líder do clã ganha a coroa e a borda dourada. O brilho do cartão cresce conforme você sobe de nível no clã. No perfil e na ficha, o treinador aparece sempre como o personagem do mapa, em qualquer roupa."
   },
   {
    "cat": "novo",
    "titulo": "Janela CLÃ",
    "texto": "Na janela CLÃ, cada clã mostra a própria base, com o Mestre sob o estandarte e os Pokémon de guarda. Clique num clã e você vai à entrada da Sede dos Clãs, em Seven Island. Lá dentro, o representante do clã é o único que abre a base. Só o representante do clã abre a base. A janela CLÃ e o botão IR ATÉ das missões levam você até a Sede dos Clãs. Em Meu Clã, os quatro mestres aparecem com o retrato de cada um. Em Líderes d…"
   },
   {
    "cat": "nerf",
    "titulo": "Acasalamento: IV e ovo shiny",
    "texto": "Até 180 de IV total, o filhote continua subindo com as gerações. Acima de 180 é sorte: ele nasce com 181 e às vezes ganha mais pontos. De dois pais 100%, outro 100% sai em 5% dos ovos. O ovo brilhante agora é 0,1%, só com a Ração Premium. O filhote nunca passa do IV total do pai mais fraco mais 1: de dois 181 sai no máximo um 182. Os ovos que já saíram continuam como estão. A tabela completa fica em COMO FUNCIONA, na janela do Acasalamento.",
    "mudancas": [
     {
      "o": "Ovo shiny",
      "antes": "1% a 3% (com ração)",
      "depois": "0,1% (só Ração Premium)"
     },
     {
      "o": "100% de dois pais 100%",
      "depois": "5% dos ovos"
     }
    ],
    "obs": "A chance antiga de shiny é a do anúncio de 07/11."
   },
   {
    "cat": "ajuste",
    "titulo": "XP e loot por bônus registrados",
    "texto": "O jogo passa a guardar, em cada caça, quanto da XP e do loot veio do VIP e de cada bônus, e quanto valeram os itens extras do Boost de Drop. Na sua tela nada muda: é para a equipe comparar o ritmo das caças com e sem bônus."
   },
   {
    "cat": "ajuste",
    "titulo": "Calculadora de Captura",
    "texto": "A Calculadora de Captura mostra o que vale para a sua caçada: o Pokémon comum e o shiny. Saiu a escolha de classe de IV, que não dava para mirar, e o histórico conta todas as capturas da espécie. Um selvagem de IV raro continua aparecendo por sorte, um achado especial!"
   },
   {
    "cat": "ajuste",
    "titulo": "Mapas mais leves",
    "texto": "As figuras dos mapas ficaram quase com metade do peso, de 36 MB para 19 MB no total, sem mudar nenhum pixel. Cada lugar novo carrega mais rápido, principalmente no celular e em internet lenta. Nada muda no desenho: rotas, cidades, cavernas, bases dos clãs e arenas são exatamente os mesmos, só gravados de um jeito mais compacto.",
    "mudancas": [
     {
      "o": "Peso das figuras",
      "antes": "36 MB",
      "depois": "19 MB"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Preço em Meus anúncios",
    "texto": "Em Meus anúncios, no celular e em telas menores, o preço de cada Pokémon aparece embaixo do nome, em ₽ e em diamantes. Não precisa mais abrir Editar para conferir."
   },
   {
    "cat": "ajuste",
    "titulo": "Aba Shinies do Ranking",
    "texto": "A aba Shinies do Ranking agora tem uma linha por treinador, com os shinies que ele tem hoje, inclusive os trocados e os à venda. O empate é decidido pelos IVs (veja o “i”). Dá para filtrar por região, abrir a coleção inteira, escolher a vitrine e ver o último shiny do jogo."
   },
   {
    "cat": "correcao",
    "titulo": "Ranking de shinies mais leve",
    "texto": "O RANKING de SHINIES agora é montado aos poucos, sem pesar no jogo de quem está caçando. Quem está online aparece na hora; os shinies de quem está offline entram em poucos minutos."
   },
   {
    "cat": "correcao",
    "titulo": "Segurança dos canais",
    "texto": "Reforçamos a segurança dos canais: o personagem fica sempre em um canal só, mesmo quando um canal trava e volta, e a entrada confere de novo onde você está antes de abrir o jogo."
   },
   {
    "cat": "correcao",
    "titulo": "Acasalamento da família Nidoran",
    "texto": "O Acasalamento recusava Nidorino com Nidorina por serem espécies diferentes. Agora a família Nidoran acasala no mesmo estágio (Nidoran♂ com Nidoran♀, Nidorino com Nidorina, Nidoking com Nidoqueen), e do ovo nasce um Nidoran♂ ou uma Nidoran♀."
   },
   {
    "cat": "correcao",
    "titulo": "Modo escuro",
    "texto": "No modo escuro, algumas partes sumiam no fundo: o selo GM no chat e nos perfis, o nome do chefe em BOSSES, os pontinhos da Central de eventos, os botões desligados das CONFIGURAÇÕES e as caixinhas do MAPA. Agora todas aparecem com o mesmo contraste do modo claro."
   },
   {
    "cat": "correcao",
    "titulo": "Portas do Indigo Plateau",
    "texto": "O clique do mouse não entrava no Indigo Plateau: no vidro da porta da frente não acontecia nada, e no corredor escuro do fundo do Centro Pokémon, que leva à Liga, o treinador parava na entrada sem passar. Agora o clique entra nas duas portas, como andar para cima já fazia."
   },
   {
    "cat": "correcao",
    "titulo": "Histórico do mercado",
    "texto": "O Histórico geral do mercado mostrava só as 100 vendas mais recentes, menos de um dia de negociações. Agora o botão Carregar mais vendas, no fim da lista, traz as anteriores, até a primeira venda do mercado."
   },
   {
    "cat": "correcao",
    "titulo": "Cross Chop e Rolling Kick no AUTO",
    "texto": "Nas batalhas contra treinadores, o Pokémon com Cross Chop no automático parava a 3 casas do inimigo, num lugar onde o golpe em X não acerta, e ficava ali sem atacar. Agora ele só para onde o golpe acerta e, se precisar, chega mais perto. O Rolling Kick também foi corrigido."
   },
   {
    "cat": "correcao",
    "titulo": "Clique em NPC na água",
    "texto": "Clicar em um treinador ou NPC dentro da água não fazia nada: era preciso clicar na água ao lado primeiro. Agora o clique leva você surfando até ele e abre a conversa, saindo da terra ou de dentro da água. Para surfar, continua valendo a insígnia e um Pokémon de Água na equipe."
   },
   {
    "cat": "correcao",
    "titulo": "Confirmação de compra grande",
    "texto": "No celular, um toque na barra de quantidade podia marcar milhares de itens de uma vez. Agora, quando a compra leva metade do seu dinheiro ou mais, ou mil unidades ou mais, o Poké Mart mostra o total e pergunta antes: SIM, COMPRAR ou NÃO. Compras pequenas continuam com um toque só."
   },
   {
    "cat": "correcao",
    "titulo": "Limite de anúncios ativos",
    "texto": "O limite de anúncios do Mercado agora conta só os anúncios ativos. Vendido, retirado ou com o prazo encerrado libera a vaga na hora, mesmo antes de o Pokémon ou o item voltar para você. As vagas compradas em Mais vagas continuam valendo."
   },
   {
    "cat": "correcao",
    "titulo": "Passe de Batalha abre no dia certo",
    "texto": "O Passe de Batalha abria sempre no Dia 1, e era preciso rolar até o dia certo. Agora ele abre direto no próximo dia com recompensa para resgatar, e os dias já resgatados ficam para trás. Vale para a trilha da Visão geral e para a lista de Recompensas. Se o PREMIUM de algum dia anterior estiver esperando, o Passe abre no primeiro deles."
   },
   {
    "cat": "correcao",
    "titulo": "Poképédia conferida",
    "texto": "A Poképédia foi conferida com o jogo: a Ranqueada automática, a aba SHINIES do ranking, as vagas da guilda, o preço mínimo de captura em Johto e Hoenn, as incubadoras de Goldenrod, a busca do IV perfeito e os prêmios dos cassinos."
   },
   {
    "cat": "correcao",
    "titulo": "Contador do Referral",
    "texto": "Na janela de Referral, o número ao lado de Seus indicados parava em 50, mesmo para quem já tinha mais. Agora ele mostra todos os treinadores que entraram pelo seu link. A lista continua com os 50 mais recentes. Os ganhos de referral sempre contaram todos."
   },
   {
    "cat": "correcao",
    "titulo": "Janela de TROCA",
    "texto": "No computador, a janela de TROCA tinha ficado estreita, com as ofertas apertadas e a lista em duas colunas. Ela voltou ao tamanho normal, com a lista de Pokémon em várias colunas. A janela de esquecer golpe também voltou à largura certa."
   }
  ],
  "original": "🛠️ Notas da atualização — 18/11/2026\n✨ Novidades\n• A partir do nível 80, com Kanto completo, escolha um clã em CLÃ. Cada clã treina os Pokémon de um elemento e tem emblema, uniforme, base e arena próprios. A Sede dos Clãs fica na Trainer Tower de Seven Island: lá, o representante de cada clã, diante do seu estandarte, abre a base.\n• Na base ficam quatro mestres: o primeiro na entrada, o segundo à esquerda, o terceiro à direita e o Mestre do clã no centro, com os Pokémon de guarda em volta. Cada luta acontece na arena do clã.\n• Vencer o primeiro mestre é entrar no clã. Os outros abrem nos níveis 150, 200 e 250.\n• Cada mestre pede 500 abates de cada espécie que ele indicar, contados a partir do aceite, os itens que esses Pokémon deixam cair e as pedras do clã, um Pokémon de uma espécie certa com IV Tier 2 e, no terceiro e no quarto, um ovo da creche.\n• Depois, ele luta com seis Pokémon do clã: do nível 80 ao 90 no primeiro, de 135 a 150 no segundo, de 180 a 200 no terceiro e de 225 a 250 no Mestre.\n• Cada mestre vencido dá +5% de bônus aos seus Pokémon dos tipos do clã, até +20%, e o título aparece no seu perfil.\n• Só o representante do clã, na Sede dos Clãs, abre a base: fale com ele para entrar. A saída da base traz você de volta para a frente dele.\n• Líderes de Clã: registre de 1 a 6 Pokémon do clã. Para tirar o líder, o seu time precisa ter mais poder que o dele e vencer a batalha automática. O líder ganha a coroa, o título e mais +5% de bônus.\n• Dá para trocar de clã, mas outro clã só abre 7 dias depois. Para voltar a um clã cujo primeiro mestre você já venceu, use Voltar ao clã, em CLÃ: você recupera os níveis que conquistou nele.\n• Em PVP, na RANQUEADA, toque em Procurar partida: o jogo acha alguém com ELO parecido e o seu time luta sozinho, sem parar a sua caça. Você pode assistir ao vivo ou só esperar o aviso com o resultado e os pontos.\n• Os dois lados lutam com a mesma inteligência. Se ninguém aparecer em 45 segundos, você enfrenta o time salvo de um treinador fora da fila.\n• Toda luta fica salva: em Suas batalhas e em Destaques, Assistir mostra o replay, com pausa e velocidade.\n• Quando o seu time é escolhido enquanto você está fora, a luta aparece em Defesas. Se o seu time perder, você perde só metade do ELO, e no máximo 40 por dia. Se ele vencer, você ganha metade, desde que tenha buscado uma luta nas últimas 24 horas.\n• São 15 lutas valendo ELO por dia, e as que você não usar ficam guardadas até 45. Vitórias seguidas valem mais, e a faixa alcançada fica garantida até o fim da temporada. O prêmio da temporada pede 10 lutas em que você buscou partida.\n• Cada mês é uma temporada. As 5 primeiras lutas valem mais, e no fim do mês sai o prêmio por faixa: emblema e diamantes.\n• Desafiar um treinador pelo nome continua, agora como duelo amistoso, sem ELO.\n• Chegou a Coleção Marvel na Loja de Diamantes, em Outfits, aba Multiverso: Capitão América, Homem de Ferro, Homem-Aranha, Hulk e Viúva Negra, visuais permanentes que andam, correm, pescam, surfam e mergulham. Cada um custa 15 diamantes, e os cinco juntos saem por 60.\n• Quem faz parte de um clã agora tem o perfil e a ficha do treinador na cor do clã, com um efeito animado do elemento: brasas no Brasaforte, neve no Marégelo, raios no Trovarde. O treinador aparece na sala do trono do clã.\n• Uma placa mostra o emblema, o seu título no clã, o nível (de 1 a 4) e os tipos do clã. O líder do clã ganha a coroa e a borda dourada.\n• O brilho do cartão cresce conforme você sobe de nível no clã.\n• No perfil e na ficha, o treinador aparece sempre como o personagem do mapa, em qualquer roupa.\n• Na janela CLÃ, cada clã mostra a própria base, com o Mestre sob o estandarte e os Pokémon de guarda. Clique num clã e você vai à entrada da Sede dos Clãs, em Seven Island. Lá dentro, o representante do clã é o único que abre a base.\n• Só o representante do clã abre a base. A janela CLÃ e o botão IR ATÉ das missões levam você até a Sede dos Clãs.\n• Em Meu Clã, os quatro mestres aparecem com o retrato de cada um.\n• Em Líderes d…\n🔧 Ajustes\n• Até 180 de IV total, o filhote continua subindo com as gerações. Acima de 180 é sorte: ele nasce com 181 e às vezes ganha mais pontos. De dois pais 100%, outro 100% sai em 5% dos ovos. O ovo brilhante agora é 0,1%, só com a Ração Premium.\n• O filhote nunca passa do IV total do pai mais fraco mais 1: de dois 181 sai no máximo um 182.\n• Os ovos que já saíram continuam como estão. A tabela completa fica em COMO FUNCIONA, na janela do Acasalamento.\n• O jogo passa a guardar, em cada caça, quanto da XP e do loot veio do VIP e de cada bônus, e quanto valeram os itens extras do Boost de Drop. Na sua tela nada muda: é para a equipe comparar o ritmo das caças com e sem bônus.\n• A Calculadora de Captura mostra o que vale para a sua caçada: o Pokémon comum e o shiny. Saiu a escolha de classe de IV, que não dava para mirar, e o histórico conta todas as capturas da espécie. Um selvagem de IV raro continua aparecendo por sorte, um achado especial!\n• As figuras dos mapas ficaram quase com metade do peso, de 36 MB para 19 MB no total, sem mudar nenhum pixel. Cada lugar novo carrega mais rápido, principalmente no celular e em internet lenta.\n• Nada muda no desenho: rotas, cidades, cavernas, bases dos clãs e arenas são exatamente os mesmos, só gravados de um jeito mais compacto.\n• Em Meus anúncios, no celular e em telas menores, o preço de cada Pokémon aparece embaixo do nome, em ₽ e em diamantes. Não precisa mais abrir Editar para conferir.\n• A aba Shinies do Ranking agora tem uma linha por treinador, com os shinies que ele tem hoje, inclusive os trocados e os à venda. O empate é decidido pelos IVs (veja o “i”). Dá para filtrar por região, abrir a coleção inteira, escolher a vitrine e ver o último shiny do jogo.\n✅ Correções\n• O RANKING de SHINIES agora é montado aos poucos, sem pesar no jogo de quem está caçando. Quem está online aparece na hora; os shinies de quem está offline entram em poucos minutos.\n• Reforçamos a segurança dos canais: o personagem fica sempre em um canal só, mesmo quando um canal trava e volta, e a entrada confere de novo onde você está antes de abrir o jogo.\n• O Acasalamento recusava Nidorino com Nidorina por serem espécies diferentes. Agora a família Nidoran acasala no mesmo estágio (Nidoran♂ com Nidoran♀, Nidorino com Nidorina, Nidoking com Nidoqueen), e do ovo nasce um Nidoran♂ ou uma Nidoran♀.\n• No modo escuro, algumas partes sumiam no fundo: o selo GM no chat e nos perfis, o nome do chefe em BOSSES, os pontinhos da Central de eventos, os botões desligados das CONFIGURAÇÕES e as caixinhas do MAPA. Agora todas aparecem com o mesmo contraste do modo claro.\n• O clique do mouse não entrava no Indigo Plateau: no vidro da porta da frente não acontecia nada, e no corredor escuro do fundo do Centro Pokémon, que leva à Liga, o treinador parava na entrada sem passar. Agora o clique entra nas duas portas, como andar para cima já fazia.\n• O Histórico geral do mercado mostrava só as 100 vendas mais recentes, menos de um dia de negociações. Agora o botão Carregar mais vendas, no fim da lista, traz as anteriores, até a primeira venda do mercado.\n• Nas batalhas contra treinadores, o Pokémon com Cross Chop no automático parava a 3 casas do inimigo, num lugar onde o golpe em X não acerta, e ficava ali sem atacar. Agora ele só para onde o golpe acerta e, se precisar, chega mais perto. O Rolling Kick também foi corrigido.\n• Clicar em um treinador ou NPC dentro da água não fazia nada: era preciso clicar na água ao lado primeiro. Agora o clique leva você surfando até ele e abre a conversa, saindo da terra ou de dentro da água. Para surfar, continua valendo a insígnia e um Pokémon de Água na equipe.\n• No celular, um toque na barra de quantidade podia marcar milhares de itens de uma vez. Agora, quando a compra leva metade do seu dinheiro ou mais, ou mil unidades ou mais, o Poké Mart mostra o total e pergunta antes: SIM, COMPRAR ou NÃO. Compras pequenas continuam com um toque só.\n• O limite de anúncios do Mercado agora conta só os anúncios ativos. Vendido, retirado ou com o prazo encerrado libera a vaga na hora, mesmo antes de o Pokémon ou o item voltar para você. As vagas compradas em Mais vagas continuam valendo.\n• O Passe de Batalha abria sempre no Dia 1, e era preciso rolar até o dia certo. Agora ele abre direto no próximo dia com recompensa para resgatar, e os dias já resgatados ficam para trás.\n• Vale para a trilha da Visão geral e para a lista de Recompensas.\n• Se o PREMIUM de algum dia anterior estiver esperando, o Passe abre no primeiro deles.\n• A Poképédia foi conferida com o jogo: a Ranqueada automática, a aba SHINIES do ranking, as vagas da guilda, o preço mínimo de captura em Johto e Hoenn, as incubadoras de Goldenrod, a busca do IV perfeito e os prêmios dos cassinos.\n• Na janela de Referral, o número ao lado de Seus indicados parava em 50, mesmo para quem já tinha mais. Agora ele mostra todos os treinadores que entraram pelo seu link. A lista continua com os 50 mais recentes. Os ganhos de referral sempre contaram todos.\n• No computador, a janela de TROCA tinha ficado estreita, com as ofertas apertadas e a lista em duas colunas. Ela voltou ao tamanho normal, com a lista de Pokémon em várias colunas. A janela de esquecer golpe também voltou à largura certa.",
  "impacto": null
 },
 {
  "id": "2026-11-16-2",
  "data": "2026-11-16",
  "titulo": "Menos gold em 13 hunts e Liga de Johto mais difícil",
  "fonte": "#anuncios do pokeAFK, 16/11",
  "resumo": "13 hunts de Johto que davam gold demais dropam 40% menos itens de venda, a Liga de Johto ganha IV 100% e Boost +10, e o Boost de shiny fica mais caro.",
  "dados": [],
  "reverter": [
   {
    "op": "corte",
    "cacas": [
     "johto-heracross",
     "johto-miltank",
     "johto-stantler",
     "johto-yanma",
     "johto-aipom",
     "johto-mantine",
     "johto-delibird",
     "johto-dunsparce",
     "johto-unown",
     "johto-shuckle",
     "johto-smeargle",
     "johto-sneasel",
     "johto-gligar"
    ],
    "valor": 1
   }
  ],
  "impactoMetodo": "Medido com a regra de loot do jogo: o corte de 40% dessas 13 caças está no código do jogo (corte por caça). O \"antes\" tira esse corte.",
  "itens": [
   {
    "cat": "novo",
    "titulo": "Desafiar a Liga pelo MECÂNICAS",
    "texto": "Em MECÂNICAS, Indigo Plateau, o botão Desafiar leva você direto para a frente da Liga da região escolhida, como o Ir dos GINÁSIOS. Ele aparece quando a Liga está aberta para você. Na Economia de bateria, ele abre os GINÁSIOS para você caminhar até lá."
   },
   {
    "cat": "buff",
    "titulo": "Castelo dá captura também offline",
    "texto": "A guilda dona do castelo de Viridian tem +10% de chance de captura para todos os membros, também caçando offline, enquanto for a dona. O bônus agora aparece na aba Boost da guilda, no Analisador e na loja de diamantes."
   },
   {
    "cat": "nerf",
    "titulo": "13 hunts com 40% menos itens de venda",
    "tierList": true,
    "texto": "As hunts que davam gold demais para o nível delas agora dropam 40% menos itens de venda: Heracross, Miltank, Stantler, Yanma, Aipom, Mantine, Delibird, Dunsparce, Unown, Shuckle, Smeargle, Sneasel e Gligar. O XP continua igual, e o boost de loot vale como antes.",
    "mudancas": [
     {
      "o": "Itens de venda",
      "antes": "100%",
      "depois": "60%"
     },
     {
      "o": "XP",
      "depois": "sem mudança"
     }
    ],
    "pokemon": [
     214,
     241,
     234,
     193,
     190,
     226,
     225,
     206,
     201,
     213,
     235,
     215,
     207
    ],
    "obs": "São as caças de Johto desses Pokémon. Confere com o código do jogo: corte de loot ×0,6 nessas 13 caças."
   },
   {
    "cat": "ajuste",
    "titulo": "Diário de missões mais leve",
    "texto": "O servidor não refaz mais o diário de missões inteiro a cada Pokémon derrotado ou capturado quando nada nele mudou. Com muita gente caçando, o jogo fica mais leve, e isso ajuda a diminuir as travadas. O diário mostra exatamente o mesmo de antes."
   },
   {
    "cat": "nerf",
    "titulo": "Liga de Johto com IV 100% e Boost +10",
    "texto": "Todos os Pokémon de Will, Koga, Bruno, Karen e Lance agora têm IV 100% e Boost +10 do Laboratório. A Liga de Johto ficou mais difícil. Os três Dragonite do Lance são o maior desafio: golpes de Gelo causam 4 vezes o dano neles."
   },
   {
    "cat": "ajuste",
    "titulo": "Treinadores de caverna numa espada só",
    "texto": "Os treinadores de dentro de cavernas e prédios agora aparecem numa espada só, na porta, com o número de quantos faltam vencer hoje. Na Victory Road, eram várias espadas empilhadas. Cada clique na espada leva ao próximo treinador dali, e o nome mostra a posição, como 3/10. Na ordem XP, o primeiro clique vai para o que dá mais XP e segue do maior para o menor. Ao vencer um, o número diminui e o clique começa pelo próximo que dá mais XP."
   },
   {
    "cat": "ajuste",
    "titulo": "Oferta por unidade",
    "texto": "Numa oferta por várias unidades, você vê o preço do seu anúncio ao lado do valor de cada unidade, quanto ela fica abaixo ou acima (₽1.000 a menos por unidade, 10% abaixo) e o bruto, a taxa e o líquido de cada uma. A tela de aceitar resume a venda numa frase."
   },
   {
    "cat": "ajuste",
    "titulo": "Servidor mais leve",
    "texto": "O servidor passou a fazer menos trabalho a cada segundo e a dividir o resto ao longo do segundo, em vez de fazer tudo de uma vez. Com muita gente online, o jogo trava menos."
   },
   {
    "cat": "correcao",
    "titulo": "HP errado depois de subir de nível",
    "texto": "Em casos raros, o HP do Pokémon em batalha ficava errado depois de subir de nível, evoluir ou mudar os golpes. Isso foi corrigido."
   },
   {
    "cat": "correcao",
    "titulo": "Pokémon caído com Reviver",
    "texto": "Um erro raro com o Reviver podia deixar um Pokémon caído em campo na caça, sem desmaiar nem trocar. Isso foi corrigido."
   },
   {
    "cat": "nerf",
    "titulo": "Boost de shiny 50% mais caro",
    "texto": "Na loja de diamantes, o Boost de shiny agora custa 50% a mais que os outros boosts: de 9 diamantes por 1 hora a 1.935 por 30 dias. O Combo Shiny Hunter passa a 125 (24 horas), 750 (7 dias) e 2.500 (30 dias), ainda mais barato que os dois boosts separados. Boosts já comprados seguem valendo.",
    "mudancas": [
     {
      "o": "1 hora",
      "depois": "9 diamantes"
     },
     {
      "o": "30 dias",
      "depois": "1.935 diamantes"
     },
     {
      "o": "Combo Shiny Hunter",
      "depois": "125 (24 h), 750 (7 dias), 2.500 (30 dias)"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Captura automática com Só os que faltam",
    "texto": "Com Só os que faltam ligado, a captura automática não joga mais bola em outro Pokémon da mesma espécie enquanto a primeira bola ainda balança. Antes, ela gastava uma bola a mais da bolsa e podia pegar um segundo."
   },
   {
    "cat": "correcao",
    "titulo": "MAPA em lista no celular",
    "texto": "No celular em que o jogo fechou com o MAPA aberto, o MAPA passa a abrir só com a lista: hunts, Lugares e NPCs, com busca, filtros, ENTRAR e teleporte. Ele não carrega a figura da região, que pesa na memória do aparelho. O botão Ver o mapa, no aviso amarelo, traz a figura de volta. Se o jogo fechar de novo com ela aberta, o MAPA volta a abrir em lista. No computador nada muda."
   },
   {
    "cat": "correcao",
    "titulo": "Chance de shiny em MECÂNICAS",
    "texto": "Em MECÂNICAS, Captura, a linha do shiny agora conta com a bola que você escolheu para shiny na captura automática. A chance da próxima bola aparece inteira, igual ao Gerenciar captura. Antes, o shiny contava com a bola dos comuns e mostrava menos de 0,1% onde o Gerenciar captura mostrava 0,13%. A média de bolas também muda com a bola certa.",
    "mudancas": [
     {
      "o": "Chance mostrada",
      "antes": "menos de 0,1%",
      "depois": "0,13%"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Quadro Como escolhemos",
    "texto": "Em Caças, o quadro Como escolhemos ficou do tamanho dos outros."
   },
   {
    "cat": "correcao",
    "titulo": "CRIAR ANÚNCIO com PC cheio",
    "texto": "Abrir CRIAR ANÚNCIO, ou VENDER NO RMT pelo PC, travava o jogo de quem tem o PC cheio, principalmente com muitos Pokémon de Tier 1 e 2. Agora a lista abre leve: as cores do Tier continuam, sem o brilho animado em cada linha."
   },
   {
    "cat": "correcao",
    "titulo": "Shiny de ovo no chat",
    "texto": "Quando um ovo da Creche ou o Ovo Misterioso choca um shiny, todo mundo vê em MUNDO: \"Fulano chocou um ovo shiny: nasceu um SEEL BRILHANTE!\", com o card do shiny no canto da tela. Antes, esses shinies iam para o Hall da Fama sem aviso no chat."
   }
  ],
  "original": "🛠️ Notas da atualização — 16/11/2026\n✨ Novidades\n• Em MECÂNICAS, Indigo Plateau, o botão Desafiar leva você direto para a frente da Liga da região escolhida, como o Ir dos GINÁSIOS.\n• Ele aparece quando a Liga está aberta para você. Na Economia de bateria, ele abre os GINÁSIOS para você caminhar até lá.\n🔧 Ajustes\n• A guilda dona do castelo de Viridian tem +10% de chance de captura para todos os membros, também caçando offline, enquanto for a dona. O bônus agora aparece na aba Boost da guilda, no Analisador e na loja de diamantes.\n• As hunts que davam gold demais para o nível delas agora dropam 40% menos itens de venda: Heracross, Miltank, Stantler, Yanma, Aipom, Mantine, Delibird, Dunsparce, Unown, Shuckle, Smeargle, Sneasel e Gligar. O XP continua igual, e o boost de loot vale como antes.\n• O servidor não refaz mais o diário de missões inteiro a cada Pokémon derrotado ou capturado quando nada nele mudou. Com muita gente caçando, o jogo fica mais leve, e isso ajuda a diminuir as travadas. O diário mostra exatamente o mesmo de antes.\n• Todos os Pokémon de Will, Koga, Bruno, Karen e Lance agora têm IV 100% e Boost +10 do Laboratório. A Liga de Johto ficou mais difícil.\n• Os três Dragonite do Lance são o maior desafio: golpes de Gelo causam 4 vezes o dano neles.\n• Os treinadores de dentro de cavernas e prédios agora aparecem numa espada só, na porta, com o número de quantos faltam vencer hoje. Na Victory Road, eram várias espadas empilhadas.\n• Cada clique na espada leva ao próximo treinador dali, e o nome mostra a posição, como 3/10. Na ordem XP, o primeiro clique vai para o que dá mais XP e segue do maior para o menor. Ao vencer um, o número diminui e o clique começa pelo próximo que dá mais XP.\n• Numa oferta por várias unidades, você vê o preço do seu anúncio ao lado do valor de cada unidade, quanto ela fica abaixo ou acima (₽1.000 a menos por unidade, 10% abaixo) e o bruto, a taxa e o líquido de cada uma. A tela de aceitar resume a venda numa frase.\n• O servidor passou a fazer menos trabalho a cada segundo e a dividir o resto ao longo do segundo, em vez de fazer tudo de uma vez. Com muita gente online, o jogo trava menos.\n• Em casos raros, o HP do Pokémon em batalha ficava errado depois de subir de nível, evoluir ou mudar os golpes. Isso foi corrigido.\n• Um erro raro com o Reviver podia deixar um Pokémon caído em campo na caça, sem desmaiar nem trocar. Isso foi corrigido.\n• Na loja de diamantes, o Boost de shiny agora custa 50% a mais que os outros boosts: de 9 diamantes por 1 hora a 1.935 por 30 dias. O Combo Shiny Hunter passa a 125 (24 horas), 750 (7 dias) e 2.500 (30 dias), ainda mais barato que os dois boosts separados. Boosts já comprados seguem valendo.\n✅ Correções\n• Com Só os que faltam ligado, a captura automática não joga mais bola em outro Pokémon da mesma espécie enquanto a primeira bola ainda balança. Antes, ela gastava uma bola a mais da bolsa e podia pegar um segundo.\n• No celular em que o jogo fechou com o MAPA aberto, o MAPA passa a abrir só com a lista: hunts, Lugares e NPCs, com busca, filtros, ENTRAR e teleporte. Ele não carrega a figura da região, que pesa na memória do aparelho.\n• O botão Ver o mapa, no aviso amarelo, traz a figura de volta. Se o jogo fechar de novo com ela aberta, o MAPA volta a abrir em lista. No computador nada muda.\n• Em MECÂNICAS, Captura, a linha do shiny agora conta com a bola que você escolheu para shiny na captura automática. A chance da próxima bola aparece inteira, igual ao Gerenciar captura.\n• Antes, o shiny contava com a bola dos comuns e mostrava menos de 0,1% onde o Gerenciar captura mostrava 0,13%. A média de bolas também muda com a bola certa.\n• Em Caças, o quadro Como escolhemos ficou do tamanho dos outros.\n• Abrir CRIAR ANÚNCIO, ou VENDER NO RMT pelo PC, travava o jogo de quem tem o PC cheio, principalmente com muitos Pokémon de Tier 1 e 2. Agora a lista abre leve: as cores do Tier continuam, sem o brilho animado em cada linha.\n• Quando um ovo da Creche ou o Ovo Misterioso choca um shiny, todo mundo vê em MUNDO: \"Fulano chocou um ovo shiny: nasceu um SEEL BRILHANTE!\", com o card do shiny no canto da tela. Antes, esses shinies iam para o Hall da Fama sem aviso no chat.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [],
   "metodo": "Medido com a regra de loot do jogo: o corte de 40% dessas 13 caças está no código do jogo (corte por caça). O \"antes\" tira esse corte."
  }
 },
 {
  "id": "2026-11-16-1",
  "data": "2026-11-16",
  "titulo": "Cassino paga mais",
  "fonte": "#anuncios do pokeAFK, 16/11 às 05:58",
  "resumo": "A missão 24 abre no 150, o Cassino paga melhor e o velho do Sexto Pokémon muda de casa.",
  "nota": "O título do anúncio diz 15/11, mas ele saiu em 16/11 às 05:58.",
  "dados": [],
  "itens": [
   {
    "cat": "ajuste",
    "titulo": "Missão 24 abre no Nv. 150",
    "texto": "A missão 24 conta abates em caças que só abrem com a 5ª a 8ª insígnia de Johto, por isso agora abre no treinador Nv. 150. Quem já aceitou continua com a contagem e pode concluir normalmente."
   },
   {
    "cat": "buff",
    "titulo": "Cassino paga mais",
    "texto": "No Cassino de Celadon, três símbolos iguais agora pagam sempre pelo menos o valor do giro de ₽5.000. Os prêmios do dia a dia ficaram maiores: 80 Ultra Balls, 45 Hiperpoções, 5 Poeiras Estelares ou 7 Reviver. Os prêmios de ₽10.000 a ₽50.000 e os de 2, 5 e 10 Pepitas saem com mais frequência, e há um prêmio novo de ₽100.000. Os prêmios raros e o pote continuam iguais. A tabela de Chances da máquina mostra a chance e o valor de cada prêmio.",
    "mudancas": [
     {
      "o": "Três símbolos iguais",
      "depois": "pelo menos ₽5.000"
     },
     {
      "o": "Prêmio novo",
      "depois": "₽100.000"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "O Sexto Pokémon do Velho em Azalea",
    "texto": "O velho de O Sexto Pokémon do Velho agora está na casa ao sul do Poké Mart de Azalea, em Johto. Quem já começou ou concluiu mantém o progresso e as recompensas recebidas."
   }
  ],
  "original": "🛠️ Notas da atualização — 15/11/2026\n🔧 Ajustes\n• A missão 24 conta abates em caças que só abrem com a 5ª a 8ª insígnia de Johto, por isso agora abre no treinador Nv. 150. Quem já aceitou continua com a contagem e pode concluir normalmente.\n• No Cassino de Celadon, três símbolos iguais agora pagam sempre pelo menos o valor do giro de ₽5.000. Os prêmios do dia a dia ficaram maiores: 80 Ultra Balls, 45 Hiperpoções, 5 Poeiras Estelares ou 7 Reviver.\n• Os prêmios de ₽10.000 a ₽50.000 e os de 2, 5 e 10 Pepitas saem com mais frequência, e há um prêmio novo de ₽100.000.\n• Os prêmios raros e o pote continuam iguais. A tabela de Chances da máquina mostra a chance e o valor de cada prêmio.\n• O velho de O Sexto Pokémon do Velho agora está na casa ao sul do Poké Mart de Azalea, em Johto. Quem já começou ou concluiu mantém o progresso e as recompensas recebidas.",
  "impacto": null
 },
 {
  "id": "2026-11-15-1",
  "data": "2026-11-15",
  "titulo": "Goldenrod, estufa de natureza e hunts maiores",
  "fonte": "#anuncios do pokeAFK, 15/11 às 04:31",
  "resumo": "Torres e lojas novas em Johto, troca de natureza na estufa, Acelerador de Partícula mais caro e 53 hunts em lugares maiores.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Ruins of Alph",
    "texto": "Cada uma das quatro câmaras das Ruins of Alph agora tem uma passagem na parede do fundo. Ela leva a uma sala com a réplica do Pokémon antigo, e de lá um buraco no chão cai numa sala com uma mensagem dos Unown escrita no piso. Dessa sala, outro buraco leva de volta ao salão dos Unown."
   },
   {
    "cat": "novo",
    "titulo": "Tin Tower completa",
    "texto": "A Tin Tower de Ecruteak City agora sobe do 1F até o telhado, como no Crystal. São 8 andares com degraus de salto que só se descem num sentido, painéis de teleporte do 7F ao 9F e Pokémon selvagens, até a passarela no alto do telhado."
   },
   {
    "cat": "novo",
    "titulo": "6F da loja de Goldenrod",
    "texto": "A loja de departamentos de Goldenrod City ganhou o 6F, com as máquinas de bebida e mesas para descansar, e o terraço no alto do prédio. A escada da esquerda do 5F sobe até lá, e o elevador do 6F leva a qualquer andar."
   },
   {
    "cat": "novo",
    "titulo": "Radio Tower",
    "texto": "A Radio Tower de Goldenrod City agora sobe do 1F ao 5F, com a rádio funcionando: produtores, locutoras, a técnica de som e o diretor no último andar. O saguão ganhou cara de rádio, com a luz de ON AIR na parede."
   },
   {
    "cat": "novo",
    "titulo": "BUSCAR JOGADOR",
    "texto": "Na janela AMIGOS, NOVA CONVERSA virou BUSCAR JOGADOR: digite o nome para abrir o perfil de qualquer treinador, online ou não, com a equipe (se ele não a esconder), sem precisar adicionar. Para conversar sem adicionar, use o botão MENSAGEM do perfil."
   },
   {
    "cat": "novo",
    "titulo": "Radar do Discord",
    "texto": "No canal #radar do Discord do pokeAFK, o bot do jogo anuncia cada shiny capturado, com um card dourado, e o campeão do torneio de sábado, com quantos entraram e o vice-campeão."
   },
   {
    "cat": "novo",
    "titulo": "Estufa: troca de natureza",
    "texto": "A floricultura de Goldenrod virou uma estufa. É só entrar pela porta: lá dentro tem uma máquina que troca a natureza de um Pokémon. Use uma Menta da Natureza e, em 12 horas ou com um Acelerador de Partícula, ele sai com outra natureza sorteada, nunca a mesma. A Menta da Natureza custa ₽5.000.000 com o técnico da estufa e pode ser vendida no MERCADO e trocada. Para liberar a máquina, faça a missão 69, O Laboratório Natural, com a florista da estufa. A estufa também está nos Lugares do MAPA.",
    "mudancas": [
     {
      "o": "Menta da Natureza",
      "depois": "₽5.000.000"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Poképédia dentro do jogo",
    "texto": "A Poképédia agora abre numa janela do próprio jogo, como a Bolsa, sem trocar de aba. Na Bolsa, no Mercado e na Pokédex, o botão POKÉPÉDIA abre direto a página daquele item ou Pokémon: onde cai, em qual caça e para que serve. O ✕, o Esc ou um clique fora da janela voltam para onde você estava."
   },
   {
    "cat": "ajuste",
    "titulo": "Cavernas de Johto",
    "texto": "O Mt. Mortar e as Whirl Islands ganharam profundidade: a rocha escurece longe do caminho. A Union Cave e as Tohjo Falls têm rocha própria, e a água do Slowpoke Well ficou parada e turva. No Ice Path, o campo de gelo do B2F agora tem beira. As casas que eram o mesmo quarto trocaram janelas, quadros e vasos de lugar, cada uma do seu jeito."
   },
   {
    "cat": "ajuste",
    "titulo": "Acelerador à venda no 5º andar",
    "texto": "O Acelerador de Partícula agora também é vendido por ₽1.000.000 no balcão de eletrônicos do 5º andar, em Celadon e em Goldenrod, ao lado das calculadoras de captura. O técnico da estufa de Goldenrod também vende, como o do Laboratório de Boost. Na loja do 5º andar, ele fica na seção Para os laboratórios. Na estufa, o técnico vende um por vez, enquanto um Pokémon espera na máquina e você não tem nenhum na bolsa. O Acelerador conclui na hora a espera de 12 horas, no Laboratório de Boost ou na estufa, e é consumido."
   },
   {
    "cat": "nerf",
    "titulo": "Acelerador e material do Boost mais caros",
    "texto": "O Acelerador de Partícula agora custa ₽1.000.000 em todo lugar que vende. No Boost do laboratório, o material cresce a cada etapa: 100 no +1, 125 no +2, 150 no +3 e assim por diante, até 325 no +10. O ₽1.000.000 de cada etapa não muda.",
    "mudancas": [
     {
      "o": "Acelerador de Partícula",
      "antes": "₽250.000",
      "depois": "₽1.000.000"
     },
     {
      "o": "Material no +1",
      "antes": "100",
      "depois": "100"
     },
     {
      "o": "Material no +10",
      "antes": "100",
      "depois": "325"
     }
    ],
    "obs": "O preço antigo do Acelerador e os 100 materiais por etapa são os do anúncio de 09/11."
   },
   {
    "cat": "ajuste",
    "titulo": "Hunt do Charizard no Ruby Path",
    "texto": "A hunt do Charizard foi para a sala larga do Ruby Path, no Mt. Ember, com espaço para os Charizards correrem. Os níveis e o loot continuam iguais.",
    "pokemon": [
     6
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "52 hunts em lugares maiores",
    "texto": "52 hunts que ficavam num matinho apertado foram para lugares maiores da mesma região, como o Steelix no Mt. Mortar, o Togetic na Rota 32 e o Duskull no New Mauville. Os níveis e o loot continuam iguais."
   },
   {
    "cat": "ajuste",
    "titulo": "Favoritos fora das entregas",
    "texto": "Pokémon favorito, com a estrela no PC, não entra mais na entrega de missões. Se só um favorito serve, a missão avisa: tire a estrela no PC para entregar. O botão de entregar também ficou protegido contra clique duplo: um segundo clique logo em seguida não confirma a entrega, para ninguém entregar um Pokémon sem querer."
   },
   {
    "cat": "ajuste",
    "titulo": "Oferta mostra o total",
    "texto": "Ao mandar uma oferta no Mercado, fica claro que o valor é o total: o preço anunciado aparece com o total da quantidade, e uma faixa diz quanto sai cada unidade enquanto você digita. Seu saldo só é cobrado no aceite."
   },
   {
    "cat": "ajuste",
    "titulo": "Filtro de IV no computador",
    "texto": "No computador, as FAIXAS ganharam o IV total, De e Até (0 a 186), na lista e na página da espécie."
   },
   {
    "cat": "ajuste",
    "titulo": "Limite de anúncios",
    "texto": "Em MEUS ANÚNCIOS, o botão avisa quando você já anunciou ou chegou ao limite do dia, com a hora em que libera."
   },
   {
    "cat": "ajuste",
    "titulo": "NPCs ordenados por XP",
    "texto": "No computador, a aba NPCs do MAPA tem a escolha de ordem: Lugar, como antes, ou XP, com quem dá mais XP primeiro. A lista e o Faltam contam como disponível quem pode ser enfrentado hoje, revanche ou primeira vez. Os vencidos de hoje voltam à meia-noite, horário de Brasília."
   },
   {
    "cat": "ajuste",
    "titulo": "Troca de golpe mostra o dano",
    "texto": "Ao relembrar um golpe com a Escama Coração, a tela que pergunta qual golpe esquecer mostra, embaixo de cada um, quanto o Pokémon ganha ou perde de dano com a troca, como no NOVO GOLPE e no TM."
   },
   {
    "cat": "ajuste",
    "titulo": "Ir para o Cassino",
    "texto": "Na seção do Cassino em MECÂNICAS, o botão Ir para o Cassino leva direto à entrada do Cassino de Celadon. Ele precisa da 3ª insígnia de Kanto e não funciona em batalha nem em troca."
   },
   {
    "cat": "ajuste",
    "titulo": "Mercado com todos os anúncios",
    "texto": "O mercado de Pokémon mostra todos os anúncios, não só os 500 mais novos. A busca, os filtros e as páginas agora rodam no servidor, e abrir o mercado ficou mais leve."
   },
   {
    "cat": "correcao",
    "titulo": "Tema escuro na entrada e no chat",
    "texto": "No tema escuro, o título, o nome do treinador, o botão Criar treinador e os avisos da tela de entrada estavam escritos em azul-marinho sobre o fundo escuro. Agora aparecem claros e fáceis de ler. O tema Claro não mudou. No tema escuro, a linha do chat que marca você ficava amarela clara e o texto sumia. Agora ela tem um brilho âmbar escuro com a faixa laranja ao lado, e o texto aparece como nas outras linhas. O tema Claro continua igual."
   },
   {
    "cat": "correcao",
    "titulo": "Missão dos fósseis explicada",
    "texto": "A missão agora explica o caminho: capture um casal (macho e fêmea) de Kabutops e um de Omastar na Victory Road, deixe cada casal na creche de Two Island e leve os ovos à Paleontóloga Cora, em Pewter, sem chocar. O cadeado das caças de Kabuto e Omanyte diz o mesmo."
   },
   {
    "cat": "correcao",
    "titulo": "Entrada da hunt na Cratera de Outland",
    "texto": "Ao entrar numa hunt, você não cai mais num corredor onde os selvagens ficavam todos numa linha só, como acontecia na Cratera de Outland East."
   },
   {
    "cat": "correcao",
    "titulo": "Shinies no Hall da Fama",
    "texto": "Todo shiny entra no Hall da Fama na hora da captura ou do nascimento, mesmo se for trocado, vendido ou anunciado logo em seguida. Antes, alguns ficavam de fora. Os shinies antigos que tinham ficado de fora e estão nos registros do jogo voltam ao Hall, com a data da primeira captura. A ficha do shiny mostra se ele veio de Pokébola ou de ovo."
   },
   {
    "cat": "correcao",
    "titulo": "AUTO chega ao alcance do golpe",
    "texto": "Em batalha contra treinadores, o AUTO vai até o alcance do golpe que vai usar em seguida: um Gyarados com Mordida e golpes de longe encosta para morder, em vez de ficar parado esperando a recarga. Na caça, o recuo só acontece com um golpe de longe pronto."
   },
   {
    "cat": "correcao",
    "titulo": "Gravação a cada 2 minutos",
    "texto": "O servidor passou a gravar o progresso de todos a cada 2 minutos, em vez de a cada 30 segundos, o que causava travadinhas de meio segundo. Trocas, Mercado, itens e capturas shiny ou raras continuam gravando na hora."
   }
  ],
  "original": "🛠️ Notas da atualização — 15/11/2026\n✨ Novidades\n• Cada uma das quatro câmaras das Ruins of Alph agora tem uma passagem na parede do fundo. Ela leva a uma sala com a réplica do Pokémon antigo, e de lá um buraco no chão cai numa sala com uma mensagem dos Unown escrita no piso. Dessa sala, outro buraco leva de volta ao salão dos Unown.\n• A Tin Tower de Ecruteak City agora sobe do 1F até o telhado, como no Crystal. São 8 andares com degraus de salto que só se descem num sentido, painéis de teleporte do 7F ao 9F e Pokémon selvagens, até a passarela no alto do telhado.\n• A loja de departamentos de Goldenrod City ganhou o 6F, com as máquinas de bebida e mesas para descansar, e o terraço no alto do prédio. A escada da esquerda do 5F sobe até lá, e o elevador do 6F leva a qualquer andar.\n• A Radio Tower de Goldenrod City agora sobe do 1F ao 5F, com a rádio funcionando: produtores, locutoras, a técnica de som e o diretor no último andar. O saguão ganhou cara de rádio, com a luz de ON AIR na parede.\n• Na janela AMIGOS, NOVA CONVERSA virou BUSCAR JOGADOR: digite o nome para abrir o perfil de qualquer treinador, online ou não, com a equipe (se ele não a esconder), sem precisar adicionar. Para conversar sem adicionar, use o botão MENSAGEM do perfil.\n• No canal #radar do Discord do pokeAFK, o bot do jogo anuncia cada shiny capturado, com um card dourado, e o campeão do torneio de sábado, com quantos entraram e o vice-campeão.\n• A floricultura de Goldenrod virou uma estufa. É só entrar pela porta: lá dentro tem uma máquina que troca a natureza de um Pokémon. Use uma Menta da Natureza e, em 12 horas ou com um Acelerador de Partícula, ele sai com outra natureza sorteada, nunca a mesma.\n• A Menta da Natureza custa ₽5.000.000 com o técnico da estufa e pode ser vendida no MERCADO e trocada. Para liberar a máquina, faça a missão 69, O Laboratório Natural, com a florista da estufa. A estufa também está nos Lugares do MAPA.\n• A Poképédia agora abre numa janela do próprio jogo, como a Bolsa, sem trocar de aba. Na Bolsa, no Mercado e na Pokédex, o botão POKÉPÉDIA abre direto a página daquele item ou Pokémon: onde cai, em qual caça e para que serve. O ✕, o Esc ou um clique fora da janela voltam para onde você estava.\n🔧 Ajustes\n• O Mt. Mortar e as Whirl Islands ganharam profundidade: a rocha escurece longe do caminho. A Union Cave e as Tohjo Falls têm rocha própria, e a água do Slowpoke Well ficou parada e turva.\n• No Ice Path, o campo de gelo do B2F agora tem beira. As casas que eram o mesmo quarto trocaram janelas, quadros e vasos de lugar, cada uma do seu jeito.\n• O Acelerador de Partícula agora também é vendido por ₽1.000.000 no balcão de eletrônicos do 5º andar, em Celadon e em Goldenrod, ao lado das calculadoras de captura. O técnico da estufa de Goldenrod também vende, como o do Laboratório de Boost.\n• Na loja do 5º andar, ele fica na seção Para os laboratórios. Na estufa, o técnico vende um por vez, enquanto um Pokémon espera na máquina e você não tem nenhum na bolsa. O Acelerador conclui na hora a espera de 12 horas, no Laboratório de Boost ou na estufa, e é consumido.\n• O Acelerador de Partícula agora custa ₽1.000.000 em todo lugar que vende. No Boost do laboratório, o material cresce a cada etapa: 100 no +1, 125 no +2, 150 no +3 e assim por diante, até 325 no +10. O ₽1.000.000 de cada etapa não muda.\n• A hunt do Charizard foi para a sala larga do Ruby Path, no Mt. Ember, com espaço para os Charizards correrem. Os níveis e o loot continuam iguais.\n• 52 hunts que ficavam num matinho apertado foram para lugares maiores da mesma região, como o Steelix no Mt. Mortar, o Togetic na Rota 32 e o Duskull no New Mauville. Os níveis e o loot continuam iguais.\n• Pokémon favorito, com a estrela no PC, não entra mais na entrega de missões. Se só um favorito serve, a missão avisa: tire a estrela no PC para entregar.\n• O botão de entregar também ficou protegido contra clique duplo: um segundo clique logo em seguida não confirma a entrega, para ninguém entregar um Pokémon sem querer.\n• Ao mandar uma oferta no Mercado, fica claro que o valor é o total: o preço anunciado aparece com o total da quantidade, e uma faixa diz quanto sai cada unidade enquanto você digita. Seu saldo só é cobrado no aceite.\n• No computador, as FAIXAS ganharam o IV total, De e Até (0 a 186), na lista e na página da espécie.\n• Em MEUS ANÚNCIOS, o botão avisa quando você já anunciou ou chegou ao limite do dia, com a hora em que libera.\n• No computador, a aba NPCs do MAPA tem a escolha de ordem: Lugar, como antes, ou XP, com quem dá mais XP primeiro.\n• A lista e o Faltam contam como disponível quem pode ser enfrentado hoje, revanche ou primeira vez. Os vencidos de hoje voltam à meia-noite, horário de Brasília.\n• Ao relembrar um golpe com a Escama Coração, a tela que pergunta qual golpe esquecer mostra, embaixo de cada um, quanto o Pokémon ganha ou perde de dano com a troca, como no NOVO GOLPE e no TM.\n• Na seção do Cassino em MECÂNICAS, o botão Ir para o Cassino leva direto à entrada do Cassino de Celadon. Ele precisa da 3ª insígnia de Kanto e não funciona em batalha nem em troca.\n• O mercado de Pokémon mostra todos os anúncios, não só os 500 mais novos. A busca, os filtros e as páginas agora rodam no servidor, e abrir o mercado ficou mais leve.\n✅ Correções\n• No tema escuro, o título, o nome do treinador, o botão Criar treinador e os avisos da tela de entrada estavam escritos em azul-marinho sobre o fundo escuro. Agora aparecem claros e fáceis de ler. O tema Claro não mudou.\n• No tema escuro, a linha do chat que marca você ficava amarela clara e o texto sumia. Agora ela tem um brilho âmbar escuro com a faixa laranja ao lado, e o texto aparece como nas outras linhas. O tema Claro continua igual.\n• A missão agora explica o caminho: capture um casal (macho e fêmea) de Kabutops e um de Omastar na Victory Road, deixe cada casal na creche de Two Island e leve os ovos à Paleontóloga Cora, em Pewter, sem chocar. O cadeado das caças de Kabuto e Omanyte diz o mesmo.\n• Ao entrar numa hunt, você não cai mais num corredor onde os selvagens ficavam todos numa linha só, como acontecia na Cratera de Outland East.\n• Todo shiny entra no Hall da Fama na hora da captura ou do nascimento, mesmo se for trocado, vendido ou anunciado logo em seguida. Antes, alguns ficavam de fora.\n• Os shinies antigos que tinham ficado de fora e estão nos registros do jogo voltam ao Hall, com a data da primeira captura. A ficha do shiny mostra se ele veio de Pokébola ou de ovo.\n• Em batalha contra treinadores, o AUTO vai até o alcance do golpe que vai usar em seguida: um Gyarados com Mordida e golpes de longe encosta para morder, em vez de ficar parado esperando a recarga. Na caça, o recuo só acontece com um golpe de longe pronto.\n• O servidor passou a gravar o progresso de todos a cada 2 minutos, em vez de a cada 30 segundos, o que causava travadinhas de meio segundo. Trocas, Mercado, itens e capturas shiny ou raras continuam gravando na hora.",
  "impacto": null
 },
 {
  "id": "2026-11-13-2",
  "data": "2026-11-13",
  "titulo": "MECÂNICAS, missões e giros grátis",
  "fonte": "#anuncios do pokeAFK, 13/11 às 06:46",
  "resumo": "Missões novas em Johto e Kanto, o botão MECÂNICAS com onde caçar com cada Pokémon e 5 giros grátis por dia no Cassino.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Missão do pedágio da Rota 43",
    "texto": "Com 6 insígnias de Johto e treinador Nv. 143, o guarda do portão da Rota 43 pede ajuda contra um bando que cobra pedágio e rouba os viajantes. Lute ou pague, recolha as Bolsinhas Roubadas, decida o destino delas e siga a pista dos donos até a chefe do bando."
   },
   {
    "cat": "novo",
    "titulo": "Missão da Victory Road",
    "texto": "Com as 8 insígnias de Johto e treinador Nv. 166, a geóloga Talita, na portaria da Victory Road, quer descobrir por que a caverna treme. Ligue os sensores dos três andares, acalme os Tyranitar e enfrente o que dorme dentro da rocha."
   },
   {
    "cat": "novo",
    "titulo": "Campanha dos ecos dos lendários",
    "texto": "Depois da Liga de Johto, com treinador Nv. 178, o sábio da Torre de Lata, em Ecruteak, abre uma campanha pelos ecos de Raikou, Entei e Suicune: três rastros por Johto, três guardiões e 1 Boss Token no fim."
   },
   {
    "cat": "novo",
    "titulo": "Botão MECÂNICAS",
    "texto": "Um botão novo, acima do ANALISADOR, abre MECÂNICAS: onde caçar com cada Pokémon, seus boosts, ovos, ginásios, a Liga, os Bosses, o Castelo, o Cassino e os eventos. O número no botão mostra quantas seções têm novidade. Em Caças, cada Pokémon da equipe ganha três lugares: o que dá mais XP por hora, o que dá mais dinheiro já descontando as poções e o mais seguro. Lugares onde ele apanharia demais ficam de fora. Os avisos chegam na hora: o dia virou e a Liga abriu, os giros grátis voltaram, um ovo ficou pronto, um boost está acabando. Abrir a seção limpa os avisos dela, em qualquer aparelho."
   },
   {
    "cat": "buff",
    "titulo": "5 giros grátis por dia",
    "texto": "Com a máquina liberada, você tem 5 giros grátis todo dia. Eles são usados primeiro: se você pedir 10 giros, os 5 primeiros saem de graça e só os outros são cobrados. Voltam à meia-noite de Brasília e não acumulam."
   },
   {
    "cat": "novo",
    "titulo": "Moltres de volta ao Monte Ember",
    "texto": "O Moltres volta a invadir o Monte Ember na quarta-feira, 18/11, às 20h (horário de Brasília), para treinadores do nível 60 em diante. Em BOSSES, aba RAIDS, entre na hora."
   },
   {
    "cat": "novo",
    "titulo": "Card dourado de shiny",
    "texto": "Quando alguém pega um shiny, além da linha no chat MUNDO aparece um card dourado no canto direito, com o Pokémon em destaque, o Tier, o nível e as bolas gastas. Toque em Ver ficha para ver a ficha completa, ou no × para fechar. Ele some sozinho em alguns segundos."
   },
   {
    "cat": "novo",
    "titulo": "Caixa com 20 TMs básicos",
    "texto": "Uma nova caixa com 20 golpes básicos: abra para receber um TM aleatório, com 5% de chance para cada opção. Confira os golpes e os Pokémon compatíveis na Poképédia. Cada TM é consumido ao ensinar o ataque. A caixa recebida na missão O Coração de Cristal pode ser negociada no Mercado entre jogadores.",
    "mudancas": [
     {
      "o": "Chance de cada TM",
      "depois": "5%"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Missão do Crystal Onix",
    "texto": "No nível 80, investigue as escavações nas Ilhas Seafoam, reúna materiais e encontre o Crystal Onix na alcova ao norte da caverna. Procure a Pesquisadora Cora para começar. O guardião aparece só para você quando chega à etapa da batalha e desaparece após a vitória. O chefe de Gelo/Pedra tem 2.500 HP e vantagem de tipo limitada a 2×. A missão concede EXP de um nível na faixa 80, uma Mini TM Box negociável e 25 AFK Balls.",
    "mudancas": [
     {
      "o": "Vida do chefe",
      "depois": "2.500"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Missão do Giant Snorlax",
    "texto": "No nível 40, busque a flauta do Sr. Fuji para acordar Giant Snorlax na Rota 12 e enfrentá-lo com 1.000 HP. Encontre Bento e o Snorlax em terra firme, na clareira ao lado da casa do pescador. A batalha acontece em uma área aberta, sem mato alto cobrindo os Pokémon. A missão concede EXP de um nível na faixa 40, uma hora de Boost de Captura e 10 AFK Balls.",
    "mudancas": [
     {
      "o": "Vida",
      "depois": "1.000"
     }
    ]
   }
  ],
  "original": "🛠️ Notas da atualização — 13/11/2026\n✨ Novidades\n• Com 6 insígnias de Johto e treinador Nv. 143, o guarda do portão da Rota 43 pede ajuda contra um bando que cobra pedágio e rouba os viajantes. Lute ou pague, recolha as Bolsinhas Roubadas, decida o destino delas e siga a pista dos donos até a chefe do bando.\n• Com as 8 insígnias de Johto e treinador Nv. 166, a geóloga Talita, na portaria da Victory Road, quer descobrir por que a caverna treme. Ligue os sensores dos três andares, acalme os Tyranitar e enfrente o que dorme dentro da rocha.\n• Depois da Liga de Johto, com treinador Nv. 178, o sábio da Torre de Lata, em Ecruteak, abre uma campanha pelos ecos de Raikou, Entei e Suicune: três rastros por Johto, três guardiões e 1 Boss Token no fim.\n• Um botão novo, acima do ANALISADOR, abre MECÂNICAS: onde caçar com cada Pokémon, seus boosts, ovos, ginásios, a Liga, os Bosses, o Castelo, o Cassino e os eventos. O número no botão mostra quantas seções têm novidade.\n• Em Caças, cada Pokémon da equipe ganha três lugares: o que dá mais XP por hora, o que dá mais dinheiro já descontando as poções e o mais seguro. Lugares onde ele apanharia demais ficam de fora.\n• Os avisos chegam na hora: o dia virou e a Liga abriu, os giros grátis voltaram, um ovo ficou pronto, um boost está acabando. Abrir a seção limpa os avisos dela, em qualquer aparelho.\n• Com a máquina liberada, você tem 5 giros grátis todo dia. Eles são usados primeiro: se você pedir 10 giros, os 5 primeiros saem de graça e só os outros são cobrados. Voltam à meia-noite de Brasília e não acumulam.\n• O Moltres volta a invadir o Monte Ember na quarta-feira, 18/11, às 20h (horário de Brasília), para treinadores do nível 60 em diante. Em BOSSES, aba RAIDS, entre na hora.\n• Quando alguém pega um shiny, além da linha no chat MUNDO aparece um card dourado no canto direito, com o Pokémon em destaque, o Tier, o nível e as bolas gastas. Toque em Ver ficha para ver a ficha completa, ou no × para fechar. Ele some sozinho em alguns segundos.\n• Uma nova caixa com 20 golpes básicos: abra para receber um TM aleatório, com 5% de chance para cada opção.\n• Confira os golpes e os Pokémon compatíveis na Poképédia. Cada TM é consumido ao ensinar o ataque.\n• A caixa recebida na missão O Coração de Cristal pode ser negociada no Mercado entre jogadores.\n• No nível 80, investigue as escavações nas Ilhas Seafoam, reúna materiais e encontre o Crystal Onix na alcova ao norte da caverna.\n• Procure a Pesquisadora Cora para começar. O guardião aparece só para você quando chega à etapa da batalha e desaparece após a vitória. O chefe de Gelo/Pedra tem 2.500 HP e vantagem de tipo limitada a 2×.\n• A missão concede EXP de um nível na faixa 80, uma Mini TM Box negociável e 25 AFK Balls.\n• No nível 40, busque a flauta do Sr. Fuji para acordar Giant Snorlax na Rota 12 e enfrentá-lo com 1.000 HP.\n• Encontre Bento e o Snorlax em terra firme, na clareira ao lado da casa do pescador. A batalha acontece em uma área aberta, sem mato alto cobrindo os Pokémon.\n• A missão concede EXP de um nível na faixa 40, uma hora de Boost de Captura e 10 AFK Balls.",
  "impacto": null
 },
 {
  "id": "2026-11-13-1",
  "data": "2026-11-13",
  "titulo": "Guerra de Castelo",
  "fonte": "#anuncios do pokeAFK, 13/11 às 06:07",
  "resumo": "Todo domingo as guildas disputam o castelo de Viridian, e o Boost da guilda passa a zerar toda semana.",
  "nota": "O título do anúncio diz 12/11, mas ele saiu em 13/11 às 06:07.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Guerra de Castelo em Viridian",
    "texto": "Todo domingo, das 20h às 21h (horário de Brasília), as guildas lutam pelo castelo de Viridian. Para entrar, vá até a cidade e fale com a bandeira: uma seta brilhando no chão mostra o lugar. Às 21h todos saem do castelo. A guilda que estiver com a bandeira vence, e todos os membros ganham +10% de captura até a próxima guerra. Sem guilda, você pode entrar e lutar, mas não pode atacar a bandeira nem conquistar o castelo. Cada um entra com até 6 Pokémon, a equipe que tiver na hora. Quem sai do castelo ou perde a equipe descansa 2 minutos antes de voltar.",
    "mudancas": [
     {
      "o": "Horário",
      "depois": "domingo, 20h às 21h"
     },
     {
      "o": "Prêmio",
      "depois": "+10% de captura até a próxima guerra"
     }
    ]
   },
   {
    "cat": "nerf",
    "titulo": "Boost da guilda zera toda semana",
    "texto": "O gold doado ao Boost da Guilda agora vale por uma semana: todo domingo, às 21h, no fim da Guerra de Castelo, o gold de todas as guildas volta a zero e o bônus de XP recomeça do 0."
   }
  ],
  "original": "🛠️ Notas da atualização — 12/11/2026\n✨ Novidades\n• Todo domingo, das 20h às 21h (horário de Brasília), as guildas lutam pelo castelo de Viridian. Para entrar, vá até a cidade e fale com a bandeira: uma seta brilhando no chão mostra o lugar.\n• Às 21h todos saem do castelo. A guilda que estiver com a bandeira vence, e todos os membros ganham +10% de captura até a próxima guerra.\n• Sem guilda, você pode entrar e lutar, mas não pode atacar a bandeira nem conquistar o castelo.\n• Cada um entra com até 6 Pokémon, a equipe que tiver na hora. Quem sai do castelo ou perde a equipe descansa 2 minutos antes de voltar.\n🔧 Ajustes\n• O gold doado ao Boost da Guilda agora vale por uma semana: todo domingo, às 21h, no fim da Guerra de Castelo, o gold de todas as guildas volta a zero e o bônus de XP recomeça do 0.",
  "impacto": null
 },
 {
  "id": "2026-11-12",
  "data": "2026-11-12",
  "titulo": "Categoria física e especial por golpe",
  "fonte": "#anuncios do pokeAFK, 12/11 às 21:37",
  "resumo": "Cada golpe passa a ter a própria categoria, como nos jogos atuais, e a linha do Gastly aprende Shadow Ball.",
  "dados": [],
  "reverter": [
   {
    "op": "categoriaPorTipo"
   },
   {
    "op": "esquece",
    "golpes": [
     247
    ],
    "dex": [
     92,
     93,
     94
    ]
   }
  ],
  "impactoMetodo": "Estimativa com os dados de hoje: o \"antes\" volta a categoria de cada golpe a ser decidida pelo tipo (regra do FireRed, que o anúncio cita) e tira o Shadow Ball que a linha do Gastly ganhou.",
  "itens": [
   {
    "cat": "buff",
    "titulo": "Shadow Ball para a linha do Gastly",
    "tierList": true,
    "texto": "Gastly aprende Shadow Ball no nível 36, e Haunter e Gengar no nível 45, como no FireRed. Quem já passou desse nível pode aprender em RELEMBRAR.",
    "mudancas": [
     {
      "o": "Gastly",
      "depois": "Nv. 36"
     },
     {
      "o": "Haunter e Gengar",
      "depois": "Nv. 45"
     }
    ],
    "pokemon": [
     92,
     93,
     94
    ],
    "golpe": 247,
    "obs": "Confere com os dados do jogo de hoje."
   },
   {
    "cat": "novo",
    "titulo": "Esconder minha equipe",
    "texto": "Na sua ficha do treinador, ligue \"Esconder minha equipe\" e quem abrir seu perfil verá só Pokémon misteriosos. No Torneio e na Guerra de Castelo isso acontece sozinho, para ninguém espionar sua estratégia."
   },
   {
    "cat": "ajuste",
    "titulo": "Categoria própria de cada golpe",
    "tierList": true,
    "texto": "Cada golpe agora tem a sua própria categoria, como nos jogos atuais: o Shadow Ball é especial e usa o Ataque Especial; o Waterfall, o Crunch e o Crabhammer são físicos e usam o Ataque. Antes, o tipo do golpe decidia.",
    "mudancas": [
     {
      "o": "Shadow Ball",
      "antes": "físico",
      "depois": "especial"
     },
     {
      "o": "Waterfall, Crunch e Crabhammer",
      "antes": "especial",
      "depois": "físico"
     }
    ],
    "obs": "Antes, o tipo do golpe decidia a categoria. Confere com os dados do jogo de hoje: Shadow Ball especial; Waterfall, Crunch e Crabhammer físicos."
   },
   {
    "cat": "correcao",
    "titulo": "Elevador de Celadon",
    "texto": "O elevador da loja de departamentos de Celadon funciona: clique nos botões do elevador e escolha o andar. O elevador sobe ou desce e, ao sair, você está no andar escolhido. Sem escolher, você sai no andar de onde veio, não mais no 1F."
   },
   {
    "cat": "correcao",
    "titulo": "AUTO espera o escudo de entrada",
    "texto": "Nas batalhas contra treinadores, o Pokémon que acabou de entrar continua protegido por 1 segundo, mas agora o seu Pokémon no automático espera esse escudo acabar antes de atacar, sem perder o golpe nem o tempo de recarga. No manual, você ataca quando quiser."
   }
  ],
  "original": "🛠️ Notas da atualização — 12/11/2026\n✨ Novidades\n• Gastly aprende Shadow Ball no nível 36, e Haunter e Gengar no nível 45, como no FireRed. Quem já passou desse nível pode aprender em RELEMBRAR.\n• Na sua ficha do treinador, ligue \"Esconder minha equipe\" e quem abrir seu perfil verá só Pokémon misteriosos. No Torneio e na Guerra de Castelo isso acontece sozinho, para ninguém espionar sua estratégia.\n🔧 Ajustes\n• Cada golpe agora tem a sua própria categoria, como nos jogos atuais: o Shadow Ball é especial e usa o Ataque Especial; o Waterfall, o Crunch e o Crabhammer são físicos e usam o Ataque. Antes, o tipo do golpe decidia.\n✅ Correções\n• O elevador da loja de departamentos de Celadon funciona: clique nos botões do elevador e escolha o andar. O elevador sobe ou desce e, ao sair, você está no andar escolhido. Sem escolher, você sai no andar de onde veio, não mais no 1F.\n• Nas batalhas contra treinadores, o Pokémon que acabou de entrar continua protegido por 1 segundo, mas agora o seu Pokémon no automático espera esse escudo acabar antes de atacar, sem perder o golpe nem o tempo de recarga. No manual, você ataca quando quiser.",
  "impacto": {
   "estimado": true,
   "modo": "natural",
   "mudancas": [
    {
     "dex": 148,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 243,
     "crit": "geral",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 148,
     "crit": "farm",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 244,
     "crit": "farm",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 257,
     "crit": "farm",
     "antes": "A",
     "depois": "S",
     "sobe": true
    },
    {
     "dex": 36,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 76,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 94,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 107,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 196,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 208,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 297,
     "crit": "geral",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 94,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 107,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 210,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 286,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 330,
     "crit": "farm",
     "antes": "B",
     "depois": "A",
     "sobe": true
    },
    {
     "dex": 91,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 93,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 215,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 256,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 275,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 304,
     "crit": "geral",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 75,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 93,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 207,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 215,
     "crit": "farm",
     "antes": "C",
     "depois": "B",
     "sobe": true
    },
    {
     "dex": 72,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 166,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 238,
     "crit": "geral",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 29,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 218,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 287,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 318,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 355,
     "crit": "farm",
     "antes": "D",
     "depois": "C",
     "sobe": true
    },
    {
     "dex": 380,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 381,
     "crit": "geral",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 192,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 243,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 250,
     "crit": "farm",
     "antes": "S",
     "depois": "A",
     "sobe": false
    },
    {
     "dex": 87,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 157,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 227,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 229,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 254,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 310,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 377,
     "crit": "geral",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 127,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 171,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 310,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 332,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 357,
     "crit": "farm",
     "antes": "A",
     "depois": "B",
     "sobe": false
    },
    {
     "dex": 5,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 89,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 124,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 311,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 312,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 313,
     "crit": "geral",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 124,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 200,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 311,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 312,
     "crit": "farm",
     "antes": "B",
     "depois": "C",
     "sobe": false
    },
    {
     "dex": 88,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 292,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 300,
     "crit": "geral",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 88,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 140,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 238,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 242,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    },
    {
     "dex": 316,
     "crit": "farm",
     "antes": "C",
     "depois": "D",
     "sobe": false
    }
   ],
   "metodo": "Estimativa com os dados de hoje: o \"antes\" volta a categoria de cada golpe a ser decidida pelo tipo (regra do FireRed, que o anúncio cita) e tira o Shadow Ball que a linha do Gastly ganhou."
  }
 },
 {
  "id": "2026-11-10-2",
  "data": "2026-11-10",
  "titulo": "Johto em etapas e raid lendária",
  "fonte": "#anuncios do pokeAFK, 10/11 às 04:59",
  "resumo": "Johto abre insígnia por insígnia, chega a primeira raid dos lendários e o torneio passa a cobrar inscrição.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Raid dos lendários",
    "texto": "Na quarta-feira, 11/11, às 20h (horário de Brasília), os lendários invadem o pokeAFK numa raid em grupo, a partir do nível 60. Todos ganham drops e XP, e só quem sobreviver até o fim pode capturar."
   },
   {
    "cat": "ajuste",
    "titulo": "Johto em etapas",
    "texto": "Johto agora abre em etapas, como Kanto. Você começa em New Bark Town e cada insígnia de Johto libera os teleportes e as caças da etapa seguinte, com caças do nível certo perto do próximo ginásio. Cada caça mostra no MAPA a insígnia que falta."
   },
   {
    "cat": "nerf",
    "titulo": "Torneio com inscrição",
    "texto": "Para entrar no Torneio pokeAFK de sábado, agora é preciso pagar ₽100.000. O jogo mostra o valor e pede confirmação antes de cobrar. As inscrições feitas antes, sem taxa, foram canceladas. Quem quiser jogar precisa se inscrever de novo até sábado, às 14h.",
    "mudancas": [
     {
      "o": "Inscrição",
      "antes": "grátis",
      "depois": "₽100.000"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Mapas de Johto",
    "texto": "As cidades e rotas de Johto ficaram mais bonitas: a grama e os caminhos fazem as curvas no lugar certo, as descidas estão inteiras e o píer da Rota 32 tem tábuas do começo ao fim. Saíram casas presas entre as árvores, uma caverna falsa, arbustos soltos e árvores desenhadas em cima das flores. As placas que fechavam a passagem saíram, e caminhos que estavam cortados (Ecruteak, Olivine, Rotas 30, 38, 44, 26 e 27) voltaram a ser contínuos. O portão de Azalea para a Ilex Forest saiu de cima do portão da Rota 34 e voltou para a entrada oeste da cidade, e a torre de Violet ganhou o topo inteiro. As cavernas e torres de Johto mostram agora os andares elevados do Crystal, com borda, paredão e escada, no lugar das paredes finas e soltas no meio do chão. O porão da Torre Queimada não tem mais um chão enorme em volta onde não se podia entrar: virou rocha, como no Crystal. Quem estava salvo ali aparece no chão mais perto. Victory Road, Mt. Mortar, Union Cave, Slowpoke Well, Dark Cave e as Whirl Islands ganharam as escadas e os paredões do jogo original. Nas torres Sprout e Tin, o piso que ficava fora das paredes agora é o escuro de fora."
   }
  ],
  "original": "🛠️ Notas da atualização — 10/11/2026\n✨ Novidades\n• Na quarta-feira, 11/11, às 20h (horário de Brasília), os lendários invadem o pokeAFK numa raid em grupo, a partir do nível 60. Todos ganham drops e XP, e só quem sobreviver até o fim pode capturar.\n🔧 Ajustes\n• Johto agora abre em etapas, como Kanto. Você começa em New Bark Town e cada insígnia de Johto libera os teleportes e as caças da etapa seguinte, com caças do nível certo perto do próximo ginásio. Cada caça mostra no MAPA a insígnia que falta.\n• Para entrar no Torneio pokeAFK de sábado, agora é preciso pagar ₽100.000. O jogo mostra o valor e pede confirmação antes de cobrar.\n• As inscrições feitas antes, sem taxa, foram canceladas. Quem quiser jogar precisa se inscrever de novo até sábado, às 14h.\n✅ Correções\n• As cidades e rotas de Johto ficaram mais bonitas: a grama e os caminhos fazem as curvas no lugar certo, as descidas estão inteiras e o píer da Rota 32 tem tábuas do começo ao fim.\n• Saíram casas presas entre as árvores, uma caverna falsa, arbustos soltos e árvores desenhadas em cima das flores.\n• As placas que fechavam a passagem saíram, e caminhos que estavam cortados (Ecruteak, Olivine, Rotas 30, 38, 44, 26 e 27) voltaram a ser contínuos.\n• O portão de Azalea para a Ilex Forest saiu de cima do portão da Rota 34 e voltou para a entrada oeste da cidade, e a torre de Violet ganhou o topo inteiro.\n• As cavernas e torres de Johto mostram agora os andares elevados do Crystal, com borda, paredão e escada, no lugar das paredes finas e soltas no meio do chão.\n• O porão da Torre Queimada não tem mais um chão enorme em volta onde não se podia entrar: virou rocha, como no Crystal. Quem estava salvo ali aparece no chão mais perto.\n• Victory Road, Mt. Mortar, Union Cave, Slowpoke Well, Dark Cave e as Whirl Islands ganharam as escadas e os paredões do jogo original.\n• Nas torres Sprout e Tin, o piso que ficava fora das paredes agora é o escuro de fora.",
  "impacto": null
 },
 {
  "id": "2026-11-10-1",
  "data": "2026-11-10",
  "titulo": "Mewtwo, Doce Dourado e ginásios de Johto",
  "fonte": "#anuncios do pokeAFK, 10/11",
  "resumo": "Venda pelo PC, +10% de captura com a tag do Discord, missões do Mewtwo e do Steelix e ginásios de Johto mais altos.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Vender no Market pelo PC",
    "texto": "No PC, os Pokémon da Caixa ganharam Vender no Market: um pelo cartão ou vários por Selecionar, pelo preço do Poke Market, sem ir ao balcão. Shiny, favorito e quem está caçando ficam de fora."
   },
   {
    "cat": "buff",
    "titulo": "+10% de captura com a tag do Discord",
    "texto": "Com o Discord vinculado, use a tag do servidor do pokeAFK no seu perfil do Discord e ganhe +10% de chance de captura. A tag é conferida a cada minuto; enquanto ela não vale, um aviso vermelho mostra o que falta."
   },
   {
    "cat": "novo",
    "titulo": "Referral",
    "texto": "No Referral, quem ainda não tem indicador pode informar uma vez o nome ou o link do treinador que o trouxe ao jogo. Depois de confirmar, não muda mais, e só valem as compras feitas a partir daí."
   },
   {
    "cat": "novo",
    "titulo": "Missão do Mewtwo no laboratório",
    "texto": "Missão nova no laboratório de Johto, a partir do nível 150 e depois da visita. O Mewtwo rompeu o tanque: fale com o guia e enfrente-o na sala vazia. Ele tem 5.000 de vida e carrega cada ataque antes de soltar. Saia das áreas marcadas no chão. A luta é sempre manual e ele não pode ser capturado. A vitória vale 1 nível inteiro de treinador. Depois, fale de novo com o guia: 1 Doce Dourado e 5 Aceleradores de Partícula.",
    "mudancas": [
     {
      "o": "Vida do Mewtwo",
      "depois": "5.000"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Missão do Steelix em Cerulean",
    "texto": "Missão nova em Cerulean, a partir do nível 125. Um velho guarda um Doce Dourado em cima da mesa e sempre sonhou em ter um Steelix. Ajude com um Onix e 11 Revestimentos Metálicos. No fim você ganha metade de um nível de treinador e 1 hora de boost de captura. Depois disso, ele vende o Doce Dourado da mesa por ₽10.000.000, uma vez só. Ou você pode tentar roubar, mas ele vai perceber, e o time dele vai até o nível 190."
   },
   {
    "cat": "novo",
    "titulo": "Laboratório no MAPA",
    "texto": "Encontre o Laboratório em MAPA → Johto → Lugares e vá direto ao guia, no prédio do Elm em New Bark. O Boost dos Pokémon continua exigindo treinador Nv.90 e a missão do laboratório concluída."
   },
   {
    "cat": "ajuste",
    "titulo": "Cavernas de Johto e Dragon's Den",
    "texto": "As cavernas de Johto ganharam pedras, paredes e descidas com as peças do Game Boy Advance. No Dragon's Den, cercas de madeira contornam o santuário e o píer, e o lago ficou livre para surfar."
   },
   {
    "cat": "ajuste",
    "titulo": "Recompensas da live",
    "texto": "As recompensas da live agora vêm na ordem Drop, XP e Captura, com preços novos: 1 hora custa 300 pontos de Drop, 500 de XP ou 750 de Captura.",
    "mudancas": [
     {
      "o": "1 h de Drop",
      "depois": "300 pontos"
     },
     {
      "o": "1 h de XP",
      "depois": "500 pontos"
     },
     {
      "o": "1 h de Captura",
      "depois": "750 pontos"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Convite do Discord",
    "texto": "O convite do servidor do pokeAFK no Discord agora é discord.gg/pokeafk."
   },
   {
    "cat": "ajuste",
    "titulo": "Selo dos Helpers",
    "texto": "Os Helpers ganharam um selo verde no chat e nos perfis. O selo de GM dos perfis ficou do mesmo tamanho."
   },
   {
    "cat": "ajuste",
    "titulo": "Janela de Troca",
    "texto": "Na janela de Troca, os Pokémon da sua equipe e os favoritos agora aparecem em cinza e não podem ser oferecidos, para ninguém trocar por engano. Toque neles para ver o que fazer. Os cards ficaram mais curtos e mostram natureza, Poder, sexo, IV e Tier, inclusive na oferta que o outro jogador vê."
   },
   {
    "cat": "nerf",
    "titulo": "Ginásios de Johto mais altos",
    "texto": "Os ginásios de Johto vão de Falkner Nv.110 até Clair Nv.165. Na Liga, Will começa no Nv.170 e Lance chega ao Nv.190. O XP dos treinadores comuns permanece igual.",
    "mudancas": [
     {
      "o": "Falkner",
      "depois": "Nv. 110"
     },
     {
      "o": "Clair",
      "depois": "Nv. 165"
     },
     {
      "o": "Will",
      "depois": "Nv. 170"
     },
     {
      "o": "Lance",
      "antes": "Nv. 173",
      "depois": "Nv. 190"
     }
    ],
    "obs": "O nível antigo do Lance é o do anúncio de 08/11."
   },
   {
    "cat": "correcao",
    "titulo": "Rankings com top 30 próprio",
    "texto": "Pokédex, Abates, ELO e Shinies agora têm o seu próprio top 30, entre todos os treinadores, e mostram a sua posição em cada um. Antes, esses filtros só reordenavam os 30 de maior nível."
   },
   {
    "cat": "correcao",
    "titulo": "Cargos do Discord",
    "texto": "Quem já estava no servidor do Discord sem cargo agora recebe Treinador e o cargo do idioma ao vincular a conta ou ao voltar ao jogo."
   },
   {
    "cat": "correcao",
    "titulo": "Torre de Rádio",
    "texto": "A Torre de Rádio ganhou uma nova posição no lugar do antigo prédio verde. A base da fachada agora acompanha o piso claro da cidade, com a entrada e a saída ajustadas."
   }
  ],
  "original": "🛠️ Notas da atualização — 10/11/2026\n✨ Novidades\n• No PC, os Pokémon da Caixa ganharam Vender no Market: um pelo cartão ou vários por Selecionar, pelo preço do Poke Market, sem ir ao balcão. Shiny, favorito e quem está caçando ficam de fora.\n• Com o Discord vinculado, use a tag do servidor do pokeAFK no seu perfil do Discord e ganhe +10% de chance de captura. A tag é conferida a cada minuto; enquanto ela não vale, um aviso vermelho mostra o que falta.\n• No Referral, quem ainda não tem indicador pode informar uma vez o nome ou o link do treinador que o trouxe ao jogo. Depois de confirmar, não muda mais, e só valem as compras feitas a partir daí.\n• Missão nova no laboratório de Johto, a partir do nível 150 e depois da visita. O Mewtwo rompeu o tanque: fale com o guia e enfrente-o na sala vazia.\n• Ele tem 5.000 de vida e carrega cada ataque antes de soltar. Saia das áreas marcadas no chão. A luta é sempre manual e ele não pode ser capturado.\n• A vitória vale 1 nível inteiro de treinador. Depois, fale de novo com o guia: 1 Doce Dourado e 5 Aceleradores de Partícula.\n• Missão nova em Cerulean, a partir do nível 125. Um velho guarda um Doce Dourado em cima da mesa e sempre sonhou em ter um Steelix. Ajude com um Onix e 11 Revestimentos Metálicos.\n• No fim você ganha metade de um nível de treinador e 1 hora de boost de captura.\n• Depois disso, ele vende o Doce Dourado da mesa por ₽10.000.000, uma vez só. Ou você pode tentar roubar, mas ele vai perceber, e o time dele vai até o nível 190.\n• Encontre o Laboratório em MAPA → Johto → Lugares e vá direto ao guia, no prédio do Elm em New Bark. O Boost dos Pokémon continua exigindo treinador Nv.90 e a missão do laboratório concluída.\n🔧 Ajustes\n• As cavernas de Johto ganharam pedras, paredes e descidas com as peças do Game Boy Advance. No Dragon's Den, cercas de madeira contornam o santuário e o píer, e o lago ficou livre para surfar.\n• As recompensas da live agora vêm na ordem Drop, XP e Captura, com preços novos: 1 hora custa 300 pontos de Drop, 500 de XP ou 750 de Captura.\n• O convite do servidor do pokeAFK no Discord agora é discord.gg/pokeafk.\n• Os Helpers ganharam um selo verde no chat e nos perfis. O selo de GM dos perfis ficou do mesmo tamanho.\n• Na janela de Troca, os Pokémon da sua equipe e os favoritos agora aparecem em cinza e não podem ser oferecidos, para ninguém trocar por engano. Toque neles para ver o que fazer. Os cards ficaram mais curtos e mostram natureza, Poder, sexo, IV e Tier, inclusive na oferta que o outro jogador vê.\n• Os ginásios de Johto vão de Falkner Nv.110 até Clair Nv.165. Na Liga, Will começa no Nv.170 e Lance chega ao Nv.190. O XP dos treinadores comuns permanece igual.\n✅ Correções\n• Pokédex, Abates, ELO e Shinies agora têm o seu próprio top 30, entre todos os treinadores, e mostram a sua posição em cada um. Antes, esses filtros só reordenavam os 30 de maior nível.\n• Quem já estava no servidor do Discord sem cargo agora recebe Treinador e o cargo do idioma ao vincular a conta ou ao voltar ao jogo.\n• A Torre de Rádio ganhou uma nova posição no lugar do antigo prédio verde. A base da fachada agora acompanha o piso claro da cidade, com a entrada e a saída ajustadas.",
  "impacto": null
 },
 {
  "id": "2026-11-09-6",
  "data": "2026-11-09",
  "titulo": "Missão do programador e TM Box",
  "fonte": "#anuncios do pokeAFK, 09/11",
  "resumo": "Missão Nv. 35 em Celadon, TM Box com 20 golpes e o fim da travada ao andar em batalha.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Missão do programador (Nv. 35)",
    "texto": "Nova missão Nv.35 em Celadon, após A bolinha do Meowth: entregue 5 pedras evolutivas, um Magnemite e um Voltorb ao programador no 3º andar. Depois compre uma calculadora no 5º andar e receba ₽250.000 de volta uma vez. Compras anteriores no balcão também valem."
   },
   {
    "cat": "ajuste",
    "titulo": "TM Box com 20 golpes",
    "texto": "Cada TM Box dá 1 TM aleatório entre 20 ataques, com 5% de chance para cada um. Confira todas as opções na Poképédia.",
    "mudancas": [
     {
      "o": "Chance de cada TM",
      "depois": "5%"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Travada ao começar a andar",
    "texto": "Corrigida a travada ao começar a andar nos ginásios, nas Ligas e no PvP. Ao terminar a abertura ou entrar outro Pokémon, segurar a direção mantém o movimento sem precisar apertar várias vezes."
   }
  ],
  "original": "🛠️ Notas da atualização — 09/11/2026\n✨ Novidades\n• Nova missão Nv.35 em Celadon, após A bolinha do Meowth: entregue 5 pedras evolutivas, um Magnemite e um Voltorb ao programador no 3º andar. Depois compre uma calculadora no 5º andar e receba ₽250.000 de volta uma vez. Compras anteriores no balcão também valem.\n🔧 Ajustes\n• Cada TM Box dá 1 TM aleatório entre 20 ataques, com 5% de chance para cada um. Confira todas as opções na Poképédia.\n✅ Correções\n• Corrigida a travada ao começar a andar nos ginásios, nas Ligas e no PvP. Ao terminar a abertura ou entrar outro Pokémon, segurar a direção mantém o movimento sem precisar apertar várias vezes.",
  "impacto": null
 },
 {
  "id": "2026-11-09-5",
  "data": "2026-11-09",
  "titulo": "Calculadoras de captura",
  "fonte": "#anuncios do pokeAFK, 09/11",
  "resumo": "Três calculadoras à venda em Celadon mostram sorte acumulada, garantia e tempo estimado.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Calculadoras de captura",
    "texto": "Calculadoras à venda no balcão de eletrônicos de Celadon, no 5º andar: Simples por 250.000, Intermediária por 1.000.000 e Avançada por 2.500.000 de dinheiro do jogo. O item chega à Bolsa: use sem consumir e consulte enquanto estiver com ele. A Simples mostra histórico, sorte acumulada, chance da próxima bola, médias e comparação entre bolas. A Intermediária acrescenta o limite de bolas até a garantia. A Avançada acrescenta a estimativa de tempo. A melhor calculadora na Bolsa inclui os recursos dos modelos anteriores. O seletor começa na bola mais usada para aquela espécie e categoria. A taxa própria mostra o resultado das suas tentativas registradas. Ao comprar uma melhor, o preço inteiro é cobrado. A antiga continua na Bolsa e pode ser anunciada no mercado pelo preço que você escolher, com a taxa normal de 5%. Anunciar retira o aparelho da Bolsa e os recursos que dependem dele. Cancelar o anúncio ou recebê-lo de volta restaura esses recursos. Usar não consome a calculadora. A calculadora informa; ela não aumenta chances. A média ajuda a planejar, mas você pode capturar com menos ou mais bolas. A garantia em bolas não garante um prazo para encontrar o Pokémon.",
    "mudancas": [
     {
      "o": "Simples",
      "depois": "₽250.000"
     },
     {
      "o": "Intermediária",
      "depois": "₽1.000.000"
     },
     {
      "o": "Avançada",
      "depois": "₽2.500.000"
     }
    ]
   }
  ],
  "original": "🛠️ Notas da atualização — 09/11/2026\n✨ Novidades\n• Calculadoras à venda no balcão de eletrônicos de Celadon, no 5º andar: Simples por 250.000, Intermediária por 1.000.000 e Avançada por 2.500.000 de dinheiro do jogo. O item chega à Bolsa: use sem consumir e consulte enquanto estiver com ele.\n• A Simples mostra histórico, sorte acumulada, chance da próxima bola, médias e comparação entre bolas. A Intermediária acrescenta o limite de bolas até a garantia. A Avançada acrescenta a estimativa de tempo.\n• A melhor calculadora na Bolsa inclui os recursos dos modelos anteriores. O seletor começa na bola mais usada para aquela espécie e categoria. A taxa própria mostra o resultado das suas tentativas registradas.\n• Ao comprar uma melhor, o preço inteiro é cobrado. A antiga continua na Bolsa e pode ser anunciada no mercado pelo preço que você escolher, com a taxa normal de 5%.\n• Anunciar retira o aparelho da Bolsa e os recursos que dependem dele. Cancelar o anúncio ou recebê-lo de volta restaura esses recursos. Usar não consome a calculadora.\n• A calculadora informa; ela não aumenta chances. A média ajuda a planejar, mas você pode capturar com menos ou mais bolas. A garantia em bolas não garante um prazo para encontrar o Pokémon.",
  "impacto": null
 },
 {
  "id": "2026-11-09-4",
  "data": "2026-11-09",
  "titulo": "Laboratório de Boost e Cassino",
  "fonte": "#anuncios do pokeAFK, 09/11",
  "resumo": "Refino dos Pokémon de +1 a +10 no laboratório de Elm, giros do Cassino a ₽5.000 e Destiny Bond corrigido.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Chances e Histórico no Cassino",
    "texto": "A máquina ganhou os botões Chances e Histórico. Cada um abre a sua tela, e o Histórico mostra os seus giros, vendas e trocas dos últimos 30 dias. Cada linha tem a hora, o que aconteceu e quanto mexeu no seu dinheiro. Dá para filtrar por giros, vendas ou trocas."
   },
   {
    "cat": "novo",
    "titulo": "Boost no laboratório (+1 a +10)",
    "texto": "A partir do nível 90, conheça os cientistas no laboratório de Elm e visite o tanque do Mewtwo. A missão libera o refino dos seus Pokémon de +1 a +10. Somente Pokémon acima do nível 80: uma vaga, 12 horas por etapa. O Pokémon fica com o técnico, fora da equipe e do PC, até você retirá-lo. A retirada o devolve ao PC. Cada etapa custa 100 materiais da espécie e ₽1.000.000. Acrescenta 1 IV extra em cada atributo, separado dos IVs originais, podendo ultrapassar 31. Confira o Poder atual e após o Boost antes de confirmar. O contador fica acima do Acelerador de Partícula, disponível após o depósito. Compre uma unidade por ₽250.000 e use Acelerar agora para concluir a espera sem pagar novamente taxa e pedras. Quando pronto, retire o Pokémon para o PC.",
    "mudancas": [
     {
      "o": "IV extra por etapa",
      "depois": "+1 em cada atributo"
     },
     {
      "o": "Custo por etapa",
      "depois": "100 materiais e ₽1 mi"
     },
     {
      "o": "Tempo",
      "depois": "12 h por etapa"
     },
     {
      "o": "Acelerador de Partícula",
      "depois": "₽250.000"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Ficha com Poder e IV do Boost",
    "texto": "O card da ficha mostra Poder e classe de IV, sem HP atual. Filtre por IV mínimo, Tier e origem Equipe/PC. O saldo segue a Bolsa; Atributos começa recolhido. Pedras, valor e prazo ficam em Requisitos. O guia Como funciona usa os ícones da Bolsa e do jogo: Pokébola, PC, relógio, informações e os símbolos de cada atributo, com IV original e bônus separados. Os sprites dos Pokémon voltaram a aparecer no seletor. Nos seis atributos da ficha, o IV exibido inclui o Boost:31 original com+10 aparece como41/31. O tooltip explica os valores. Tier, porcentagem, barras e radar continuam baseados nos IVs originais."
   },
   {
    "cat": "ajuste",
    "titulo": "Giros do Cassino",
    "texto": "No Cassino de Celadon, cada giro custa ₽5.000 e você escolhe quantos quer seguidos: 1, 5, 10, 20, 50, 100 ou até 1.000. Cada giro tem o seu próprio sorteio e o seu prêmio. Cada giro roda na máquina, um depois do outro, e o botão PARAR interrompe quando você quiser. O giro rápido só deixa cada volta mais curta. No fim, a máquina mostra quantos giros saíram, o que você ganhou e o resultado. As apostas de ₽25.000 e ₽100.000 saíram: para apostar mais, é só jogar mais giros.",
    "mudancas": [
     {
      "o": "Giro",
      "depois": "₽5.000"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Venda dos prêmios da máquina",
    "texto": "O botão de vender da máquina agora abre uma tela com cada item ganho, quanto você tem e quanto vale. Venda um item, só uma parte dele ou tudo de uma vez. O preço da máquina é o do balconista da Poké Mart. Quando um item vale mais no MERCADO, entre jogadores, a tela marca em verde: você pode guardar e vender lá. Os prêmios raros aparecem na mesma tela com o valor do MERCADO e continuam na mochila."
   },
   {
    "cat": "ajuste",
    "titulo": "Giros de cortesia",
    "texto": "Os 5 giros de cortesia da missão Jogue por mim agora têm um sorteio próprio a cada giro, com prêmios em dinheiro de até ₽25.000. A chance de cada prêmio aparece na própria máquina enquanto os giros de cortesia durarem."
   },
   {
    "cat": "ajuste",
    "titulo": "Selo do Boost",
    "texto": "O Boost do Pokémon aparece em um selo verde logo após o nome, também nas trocas, no mercado e nos cards do chat."
   },
   {
    "cat": "correcao",
    "titulo": "Destiny Bond no manual",
    "texto": "No manual, Destiny Bond cria uma aura azul por 4 segundos e devolve 50% do HP perdido em cada golpe direto ao qual seu Pokémon sobreviver. Recarga de 20 segundos. O dano recebido continua inteiro. Se o golpe derrubar seu Pokémon, não há reflexo. Veneno, recoil e outros reflexos também não ativam o efeito. Lendários, míticos, bosses e bandeiras de guerra não recebem esse reflexo. Um adversário comum pode ser derrotado pelo dano devolvido."
   },
   {
    "cat": "correcao",
    "titulo": "Capturado ou Visto na Pokédex",
    "texto": "Só capturas reais marcam Capturado. Inicial, evolução, ovos, recompensas, compras e trocas marcam Visto. A primeira captura mostra um aviso por 10 segundos com a EXP recebida, também registrada na Pokédex."
   }
  ],
  "original": "🛠️ Notas da atualização — 09/11/2026\n✨ Novidades\n• A máquina ganhou os botões Chances e Histórico. Cada um abre a sua tela, e o Histórico mostra os seus giros, vendas e trocas dos últimos 30 dias.\n• Cada linha tem a hora, o que aconteceu e quanto mexeu no seu dinheiro. Dá para filtrar por giros, vendas ou trocas.\n• A partir do nível 90, conheça os cientistas no laboratório de Elm e visite o tanque do Mewtwo. A missão libera o refino dos seus Pokémon de +1 a +10.\n• Somente Pokémon acima do nível 80: uma vaga, 12 horas por etapa. O Pokémon fica com o técnico, fora da equipe e do PC, até você retirá-lo. A retirada o devolve ao PC.\n• Cada etapa custa 100 materiais da espécie e ₽1.000.000. Acrescenta 1 IV extra em cada atributo, separado dos IVs originais, podendo ultrapassar 31. Confira o Poder atual e após o Boost antes de confirmar.\n• O contador fica acima do Acelerador de Partícula, disponível após o depósito. Compre uma unidade por ₽250.000 e use Acelerar agora para concluir a espera sem pagar novamente taxa e pedras. Quando pronto, retire o Pokémon para o PC.\n• O card da ficha mostra Poder e classe de IV, sem HP atual. Filtre por IV mínimo, Tier e origem Equipe/PC. O saldo segue a Bolsa; Atributos começa recolhido. Pedras, valor e prazo ficam em Requisitos.\n• O guia Como funciona usa os ícones da Bolsa e do jogo: Pokébola, PC, relógio, informações e os símbolos de cada atributo, com IV original e bônus separados. Os sprites dos Pokémon voltaram a aparecer no seletor.\n• Nos seis atributos da ficha, o IV exibido inclui o Boost:31 original com+10 aparece como41/31. O tooltip explica os valores. Tier, porcentagem, barras e radar continuam baseados nos IVs originais.\n🔧 Ajustes\n• No Cassino de Celadon, cada giro custa ₽5.000 e você escolhe quantos quer seguidos: 1, 5, 10, 20, 50, 100 ou até 1.000. Cada giro tem o seu próprio sorteio e o seu prêmio.\n• Cada giro roda na máquina, um depois do outro, e o botão PARAR interrompe quando você quiser. O giro rápido só deixa cada volta mais curta. No fim, a máquina mostra quantos giros saíram, o que você ganhou e o resultado.\n• As apostas de ₽25.000 e ₽100.000 saíram: para apostar mais, é só jogar mais giros.\n• O botão de vender da máquina agora abre uma tela com cada item ganho, quanto você tem e quanto vale. Venda um item, só uma parte dele ou tudo de uma vez.\n• O preço da máquina é o do balconista da Poké Mart. Quando um item vale mais no MERCADO, entre jogadores, a tela marca em verde: você pode guardar e vender lá.\n• Os prêmios raros aparecem na mesma tela com o valor do MERCADO e continuam na mochila.\n• Os 5 giros de cortesia da missão Jogue por mim agora têm um sorteio próprio a cada giro, com prêmios em dinheiro de até ₽25.000.\n• A chance de cada prêmio aparece na própria máquina enquanto os giros de cortesia durarem.\n• O Boost do Pokémon aparece em um selo verde logo após o nome, também nas trocas, no mercado e nos cards do chat.\n✅ Correções\n• No manual, Destiny Bond cria uma aura azul por 4 segundos e devolve 50% do HP perdido em cada golpe direto ao qual seu Pokémon sobreviver. Recarga de 20 segundos.\n• O dano recebido continua inteiro. Se o golpe derrubar seu Pokémon, não há reflexo. Veneno, recoil e outros reflexos também não ativam o efeito.\n• Lendários, míticos, bosses e bandeiras de guerra não recebem esse reflexo. Um adversário comum pode ser derrotado pelo dano devolvido.\n• Só capturas reais marcam Capturado. Inicial, evolução, ovos, recompensas, compras e trocas marcam Visto. A primeira captura mostra um aviso por 10 segundos com a EXP recebida, também registrada na Pokédex.",
  "impacto": null
 },
 {
  "id": "2026-11-09-3",
  "data": "2026-11-09",
  "titulo": "Bônus de live",
  "fonte": "#anuncios do pokeAFK, 09/11",
  "resumo": "Twitch e Kick vinculadas trocam pontos do canal por bônus no jogo.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Bônus de live (Twitch e Kick)",
    "texto": "O menu Bônus de live permite vincular sua Twitch e sua Kick. Nos canais parceiros configurados, os pontos do canal podem ser trocados por bônus no jogo."
   }
  ],
  "original": "🛠️ Notas da atualização — 09/11/2026\n✨ Novidades\n• O menu Bônus de live permite vincular sua Twitch e sua Kick. Nos canais parceiros configurados, os pontos do canal podem ser trocados por bônus no jogo.",
  "impacto": null
 },
 {
  "id": "2026-11-09-2",
  "data": "2026-11-09",
  "titulo": "Músicas de GBA",
  "fonte": "#anuncios do pokeAFK, 09/11 às 16:28",
  "resumo": "Trilha sonora do GBA nos lugares e nas batalhas.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Músicas de GBA",
    "texto": "Músicas de GBA acompanham os lugares e as batalhas quando você ativa o som. Música e efeitos têm ajustes separados em Configurações → Áudio. O som fica desligado por padrão."
   }
  ],
  "original": "🛠️ Notas da atualização — 09/11/2026\n✨ Novidades\n• Músicas de GBA acompanham os lugares e as batalhas quando você ativa o som. Música e efeitos têm ajustes separados em Configurações → Áudio. O som fica desligado por padrão.",
  "impacto": null
 },
 {
  "id": "2026-11-09-1",
  "data": "2026-11-09",
  "titulo": "Golpes em área e avanços",
  "fonte": "#anuncios do pokeAFK, 09/11 às 05:33",
  "resumo": "Vários golpes passam a pegar mais de um inimigo; Megahorn, Wing Attack e Low Kick viram avanços e o Night Shade vira uma bola que atravessa.",
  "dados": [],
  "impactoMetodo": "O anúncio não diz a forma que cada golpe tinha antes, então o impacto na tier list não é calculado.",
  "itens": [
   {
    "cat": "buff",
    "titulo": "Golpes que pegam vários inimigos",
    "tierList": true,
    "texto": "Stomp e Spark atingem os inimigos ao redor; Tri Attack dispara três faixas; Sludge explode no impacto e Smog cobre um corredor. Cross Chop, Pin Missile, ViceGrip, Rolling Kick e Comet Punch também alcançam vários inimigos.",
    "obs": "Stomp, Spark, Tri Attack, Sludge, Smog, Cross Chop, Pin Missile, ViceGrip, Rolling Kick e Comet Punch. Confere com os dados do jogo de hoje: Stomp e Spark em círculo de 2 casas, Cross Chop em cone."
   },
   {
    "cat": "buff",
    "titulo": "Avanços: Megahorn, Wing Attack e Low Kick",
    "tierList": true,
    "texto": "Megahorn, Wing Attack e Low Kick agora avançam acertando os inimigos no trajeto e terminam num espaço livre. Os avanços respeitam paredes e os limites da luta. Os golpes também mudam para os outros Pokémon que os aprendem.",
    "obs": "Vale para todo Pokémon que aprende esses golpes."
   },
   {
    "cat": "buff",
    "titulo": "Night Shade atravessa",
    "tierList": true,
    "texto": "Night Shade agora lança uma bola fantasma por até 5 passos, com o caminho marcado no chão. Cada inimigo no trajeto recebe dano uma vez. A bola continua após atingir um alvo e para nas paredes.",
    "mudancas": [
     {
      "o": "Alcance",
      "depois": "5 passos"
     }
    ],
    "golpe": 101
   }
  ],
  "original": "🛠️ Notas da atualização — 09/11/2026\n🔧 Ajustes\n• Stomp e Spark atingem os inimigos ao redor; Tri Attack dispara três faixas; Sludge explode no impacto e Smog cobre um corredor. Cross Chop, Pin Missile, ViceGrip, Rolling Kick e Comet Punch também alcançam vários inimigos.\n• Megahorn, Wing Attack e Low Kick agora avançam acertando os inimigos no trajeto e terminam num espaço livre. Os avanços respeitam paredes e os limites da luta. Os golpes também mudam para os outros Pokémon que os aprendem.\n• Night Shade agora lança uma bola fantasma por até 5 passos, com o caminho marcado no chão. Cada inimigo no trajeto recebe dano uma vez. A bola continua após atingir um alvo e para nas paredes.",
  "impacto": {
   "calculado": false,
   "motivo": "O anúncio não diz a forma que cada golpe tinha antes, então o impacto na tier list não é calculado."
  }
 },
 {
  "id": "2026-11-08-3",
  "data": "2026-11-08",
  "titulo": "Cassino de Celadon e Semente de Arceus",
  "fonte": "#anuncios do pokeAFK, 08/11",
  "resumo": "Abre o Cassino, a Semente de Arceus leva o Pokémon até o nível 1000 e os bosses ganham drops novos.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Cassino de Celadon",
    "texto": "O Cassino de Celadon está aberto: jogue nas máquinas, acumule fichas e troque na Sala de Prêmios. Escolha entre três níveis de aposta e confira os prêmios antes de jogar. Use o botão TROCAR na máquina para abrir a Sala de Prêmios."
   },
   {
    "cat": "novo",
    "titulo": "Semente de Arceus",
    "texto": "Depois do Doce Dourado e do nível 300, a Semente de Arceus libera a progressão do Pokémon até o nível 1000. Continue ganhando XP para subir de nível. O efeito é permanente e acompanha o Pokémon em trocas e vendas. O nível do treinador continua limitando a progressão. Cai dos bosses: 0,01% abaixo do nível 400, 1% no 400, 2% no 500, 3% no 750 e 4% em Rayquaza e Mewtwo.",
    "mudancas": [
     {
      "o": "Nível máximo",
      "antes": "300",
      "depois": "1000"
     }
    ],
    "obs": "Confere com os dados do jogo de hoje: semente a partir do nível 300, até o 1000."
   },
   {
    "cat": "ajuste",
    "titulo": "Drops dos bosses",
    "texto": "Bosses passam a oferecer Incubadora Rápida, pacotes de 100 AFK Balls e Exp. Share. Pepita, Pérola Grande e Pedaço de Estrela saem da tabela. As chances de TM Box, Incubadora Rápida, AFK Balls, Escama Coração, Doce Dourado e Exp. Share crescem gradualmente com o nível do boss. Cada prêmio tem seu próprio sorteio: uma vitória pode dar vários itens. O pacote de AFK Balls entrega 100 de uma vez. Fragmento de Mega Stone e Shiny Egg mantêm suas chances anteriores. Consulte a tabela de cada boss antes de lutar."
   }
  ],
  "original": "🛠️ Notas da atualização — 08/11/2026\n✨ Novidades\n• O Cassino de Celadon está aberto: jogue nas máquinas, acumule fichas e troque na Sala de Prêmios. Escolha entre três níveis de aposta e confira os prêmios antes de jogar.\n• Use o botão TROCAR na máquina para abrir a Sala de Prêmios.\n• Depois do Doce Dourado e do nível 300, a Semente de Arceus libera a progressão do Pokémon até o nível 1000. Continue ganhando XP para subir de nível.\n• O efeito é permanente e acompanha o Pokémon em trocas e vendas. O nível do treinador continua limitando a progressão.\n• Cai dos bosses: 0,01% abaixo do nível 400, 1% no 400, 2% no 500, 3% no 750 e 4% em Rayquaza e Mewtwo.\n🔧 Ajustes\n• Bosses passam a oferecer Incubadora Rápida, pacotes de 100 AFK Balls e Exp. Share. Pepita, Pérola Grande e Pedaço de Estrela saem da tabela.\n• As chances de TM Box, Incubadora Rápida, AFK Balls, Escama Coração, Doce Dourado e Exp. Share crescem gradualmente com o nível do boss.\n• Cada prêmio tem seu próprio sorteio: uma vitória pode dar vários itens. O pacote de AFK Balls entrega 100 de uma vez.\n• Fragmento de Mega Stone e Shiny Egg mantêm suas chances anteriores. Consulte a tabela de cada boss antes de lutar.",
  "impacto": null
 },
 {
  "id": "2026-11-08-2",
  "data": "2026-11-08",
  "titulo": "Johto: ovo viajante, Moomoo e Goldenrod",
  "fonte": "#anuncios do pokeAFK, 08/11 às 15:10",
  "resumo": "Missões novas em Johto, ofertas no Mercado e a caça de Gengar com até seis selvagens e 15% menos XP.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Ovo viajante em Bem-vindo a Johto",
    "texto": "A missão Bem-vindo a Johto ganha um ovo viajante: aqueça-o nas caças da região e conheça lugares diferentes antes de apresentar o bebê ao Professor Elm."
   },
   {
    "cat": "novo",
    "titulo": "Fazenda Moomoo",
    "texto": "Ajude a Fazenda Moomoo a trazer Malhada, Pintada e Estrela de volta pela porteira. Aproxime-se por trás para conduzi-las; as vacas que voltaram ficam guardadas no seu progresso."
   },
   {
    "cat": "novo",
    "titulo": "Campanha da Rocket ou da Polícia em Goldenrod",
    "texto": "Continue a campanha da Rocket ou da Polícia em Goldenrod. Vença as 15 lutas do 2F e use os esconderijos do 3F para mexer nos quatro painéis durante a ronda do Sentinela. A missão disponível depende do lado escolhido em Kanto. Cada lado tem seus próprios aliados e adversários. Se o Sentinela pegar você, haverá uma batalha e o retorno à escada. Os painéis já concluídos ficam salvos. A recompensa final inclui 100 AFK Balls, 30 Hiperpoções e 100 Reviver vinculados."
   },
   {
    "cat": "novo",
    "titulo": "Ofertas no Mercado",
    "texto": "Ofereça gold, diamantes ou os dois por um anúncio. Confira os detalhes do Pokémon ou item, o valor oferecido, a taxa de 5% e quanto o vendedor recebe antes de confirmar. Acompanhe suas ofertas enviadas e recebidas. O vendedor pode aceitar ou recusar; o comprador pode cancelar enquanto a oferta estiver pendente."
   },
   {
    "cat": "novo",
    "titulo": "Histórico de vendas",
    "texto": "A aba Histórico abre nas últimas vendas de todos os jogadores. Alterne para Meu histórico para consultar somente suas compras e vendas."
   },
   {
    "cat": "nerf",
    "titulo": "Caça de Gengar com 15% menos XP",
    "texto": "A caça de Gengar em Kanto mantém até seis selvagens por treinador, com Hypnosis e Dream Eater. Derrotá-los concede 15% menos XP ao treinador e aos Pokémon.",
    "mudancas": [
     {
      "o": "Selvagens por treinador",
      "depois": "até 6"
     },
     {
      "o": "XP por abate",
      "antes": "100%",
      "depois": "85%"
     }
    ],
    "pokemon": [
     94
    ],
    "obs": "Confere com os dados do jogo de hoje: a caça kanto-gengar tem XP ×0,85 e cota de 6 selvagens."
   },
   {
    "cat": "ajuste",
    "titulo": "XP de três missões",
    "texto": "O remédio secreto de Cianwood e A trilha da Liga agora concedem 50% de um nível de XP. A prova do Covil concede 25%. Dinheiro e itens permanecem iguais."
   },
   {
    "cat": "ajuste",
    "titulo": "Lista do Mercado",
    "texto": "Veja mais negociações de uma vez, com ícones de itens e Pokémon. Use os filtros no topo e abra uma venda para conferir seus detalhes e valores."
   },
   {
    "cat": "correcao",
    "titulo": "AUTO e Dream Eater",
    "texto": "Pokémon controlados automaticamente deixam de gastar Dream Eater em alvos acordados e ajustam a aproximação aos golpes que conseguem usar."
   },
   {
    "cat": "correcao",
    "titulo": "Selvagens de Kanto e das Ilhas Sevii",
    "texto": "Os encontros selvagens de Kanto e das Ilhas Sevii agora trazem apenas Pokémon da Pokédex de Kanto. Altering Cave volta a ter Zubat nos encontros do mapa. As caçadas de Gengar e Golem continuam disponíveis. Pokémon já capturados permanecem com seus treinadores."
   }
  ],
  "original": "🛠️ Notas da atualização — 08/11/2026\n✨ Novidades\n• A missão Bem-vindo a Johto ganha um ovo viajante: aqueça-o nas caças da região e conheça lugares diferentes antes de apresentar o bebê ao Professor Elm.\n• Ajude a Fazenda Moomoo a trazer Malhada, Pintada e Estrela de volta pela porteira. Aproxime-se por trás para conduzi-las; as vacas que voltaram ficam guardadas no seu progresso.\n• Continue a campanha da Rocket ou da Polícia em Goldenrod. Vença as 15 lutas do 2F e use os esconderijos do 3F para mexer nos quatro painéis durante a ronda do Sentinela.\n• A missão disponível depende do lado escolhido em Kanto. Cada lado tem seus próprios aliados e adversários.\n• Se o Sentinela pegar você, haverá uma batalha e o retorno à escada. Os painéis já concluídos ficam salvos.\n• A recompensa final inclui 100 AFK Balls, 30 Hiperpoções e 100 Reviver vinculados.\n• Ofereça gold, diamantes ou os dois por um anúncio. Confira os detalhes do Pokémon ou item, o valor oferecido, a taxa de 5% e quanto o vendedor recebe antes de confirmar.\n• Acompanhe suas ofertas enviadas e recebidas. O vendedor pode aceitar ou recusar; o comprador pode cancelar enquanto a oferta estiver pendente.\n• A aba Histórico abre nas últimas vendas de todos os jogadores. Alterne para Meu histórico para consultar somente suas compras e vendas.\n🔧 Ajustes\n• A caça de Gengar em Kanto mantém até seis selvagens por treinador, com Hypnosis e Dream Eater. Derrotá-los concede 15% menos XP ao treinador e aos Pokémon.\n• O remédio secreto de Cianwood e A trilha da Liga agora concedem 50% de um nível de XP. A prova do Covil concede 25%. Dinheiro e itens permanecem iguais.\n• Veja mais negociações de uma vez, com ícones de itens e Pokémon. Use os filtros no topo e abra uma venda para conferir seus detalhes e valores.\n✅ Correções\n• Pokémon controlados automaticamente deixam de gastar Dream Eater em alvos acordados e ajustam a aproximação aos golpes que conseguem usar.\n• Os encontros selvagens de Kanto e das Ilhas Sevii agora trazem apenas Pokémon da Pokédex de Kanto. Altering Cave volta a ter Zubat nos encontros do mapa.\n• As caçadas de Gengar e Golem continuam disponíveis. Pokémon já capturados permanecem com seus treinadores.",
  "impacto": null
 },
 {
  "id": "2026-11-08-1",
  "data": "2026-11-08",
  "titulo": "Ligas, Psybeam e níveis das regiões",
  "fonte": "#anuncios do pokeAFK, 08/11 às 05:30",
  "resumo": "Drops do Campeão sorteados um a um, Psybeam e Future Sight com recarga nova, progressão mais longa depois do nível 100 e nova escala de níveis em Johto, Hoenn e Outland.",
  "dados": [],
  "itens": [
   {
    "cat": "buff",
    "titulo": "Drops do Campeão sorteados um a um",
    "texto": "Cada vitória contra o Campeão sorteia os drops separadamente: você pode receber vários itens. A chance de Golden Candy é 3% em Kanto, 6% em Johto e 9% em Hoenn. Nas três Ligas: Heart Scale 50%, Incubadora Rápida 10%, Boss Token 0,1%, Exp. Share 1% e TM Box 1%. Há também 10% de chance de receber um pacote de 100 AFK Balls. Os prêmios garantidos da primeira vitória continuam valendo.",
    "mudancas": [
     {
      "o": "Golden Candy",
      "depois": "3% Kanto, 6% Johto, 9% Hoenn"
     },
     {
      "o": "Exp. Share e TM Box",
      "depois": "1% cada"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Psybeam e Future Sight",
    "tierList": true,
    "texto": "Psybeam tem 3 segundos de recarga e Future Sight, 6 segundos. Future Sight marca o local e acerta após 2,5 segundos. O preparo continua curto, permitindo agir antes do impacto. Poder dos golpes e atributos dos Pokémon preservados.",
    "mudancas": [
     {
      "o": "Recarga do Psybeam",
      "depois": "3 s"
     },
     {
      "o": "Recarga do Future Sight",
      "depois": "6 s"
     },
     {
      "o": "Future Sight acerta após",
      "depois": "2,5 s"
     }
    ],
    "golpe": 60,
    "obs": "O anúncio não diz a recarga de antes, então o impacto não é calculado. Confere com os dados do jogo de hoje: Psybeam 3 s, Future Sight 6 s."
   },
   {
    "cat": "nerf",
    "titulo": "Progressão mais longa depois do 100",
    "texto": "Treinadores e Pokémon com Doce Dourado têm uma progressão mais longa após o nível 100. Níveis e percentuais de XP já conquistados são preservados. O bônus de Treinador experiente e o Exp. Share continuam funcionando."
   },
   {
    "cat": "ajuste",
    "titulo": "Escala de níveis de Johto, Hoenn e Outland",
    "texto": "Johto tem selvagens até o nível 175 e Lance no 173. Hoenn abre no nível 200, com selvagens de 175 a 275 e Wallace no 288. Ginásios e treinadores de rota acompanham a escala de suas Ligas. Outland abre no nível 300. Os passes das Ligas continuam necessários.",
    "mudancas": [
     {
      "o": "Johto",
      "depois": "selvagens até 175, Lance no 173"
     },
     {
      "o": "Hoenn",
      "depois": "abre no 200, selvagens 175 a 275, Wallace no 288"
     },
     {
      "o": "Outland",
      "depois": "abre no 300"
     }
    ]
   },
   {
    "cat": "correcao",
    "titulo": "Caça offline presa em CALCULANDO",
    "texto": "Quem voltava depois de muitas horas caçando offline ficava preso em CALCULANDO A SUA CAÇA. Agora a caça offline é calculada em poucos segundos, mesmo depois de 24 horas fora e com o PC cheio."
   }
  ],
  "original": "🛠️ Notas da atualização — 08/11/2026\n🔧 Ajustes\n• Cada vitória contra o Campeão sorteia os drops separadamente: você pode receber vários itens. A chance de Golden Candy é 3% em Kanto, 6% em Johto e 9% em Hoenn.\n• Nas três Ligas: Heart Scale 50%, Incubadora Rápida 10%, Boss Token 0,1%, Exp. Share 1% e TM Box 1%.\n• Há também 10% de chance de receber um pacote de 100 AFK Balls. Os prêmios garantidos da primeira vitória continuam valendo.\n• Psybeam tem 3 segundos de recarga e Future Sight, 6 segundos. Future Sight marca o local e acerta após 2,5 segundos. O preparo continua curto, permitindo agir antes do impacto. Poder dos golpes e atributos dos Pokémon preservados.\n• Treinadores e Pokémon com Doce Dourado têm uma progressão mais longa após o nível 100. Níveis e percentuais de XP já conquistados são preservados. O bônus de Treinador experiente e o Exp. Share continuam funcionando.\n• Johto tem selvagens até o nível 175 e Lance no 173. Hoenn abre no nível 200, com selvagens de 175 a 275 e Wallace no 288. Ginásios e treinadores de rota acompanham a escala de suas Ligas. Outland abre no nível 300. Os passes das Ligas continuam necessários.\n✅ Correções\n• Quem voltava depois de muitas horas caçando offline ficava preso em CALCULANDO A SUA CAÇA. Agora a caça offline é calculada em poucos segundos, mesmo depois de 24 horas fora e com o PC cheio.",
  "impacto": {
   "calculado": false,
   "motivo": "O anúncio não diz como era antes, então não dá para medir quem mudou de tier."
  }
 },
 {
  "id": "2026-11-07",
  "data": "2026-11-07",
  "titulo": "Torneio de sábado e Criador de Two Island",
  "fonte": "#anuncios do pokeAFK, 07/11 às 03:48",
  "resumo": "Torneio semanal no coliseu, acasalamento com rações, missão do Meowth, +5% de XP com o Discord e Boost de XP da guilda.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Torneio de sábado no coliseu",
    "texto": "Todo sábado às 16h, no coliseu. Inscreva-se em PVP, aba TORNEIO, até as 14h, quando a chave é sorteada. As lutas são manuais, e quem não estiver online na hora da luta perde por WO. Na hora da luta, o jogo leva você de onde estiver, até de uma caça. Avisos no chat e na tela aos 10, 5 e 1 minuto lembram de colocar 6 Pokémon na equipe. Com mais de 32 inscritos, a primeira derrota manda para a chave de baixo e só a segunda elimina, até sobrarem 32. Do 16 em diante, uma luta de cada vez, e dá para assistir. Prêmios: R$ 100 no Pix para o campeão, 100 diamantes para o 2º, 60 para o 3º, 30 para o 4º e 10 do 5º ao 8º.",
    "mudancas": [
     {
      "o": "Campeão",
      "depois": "R$ 100 no Pix"
     },
     {
      "o": "2º ao 8º",
      "depois": "100 a 10 diamantes"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Criadora de Pássaros e rações",
    "texto": "Nova missão em Two Island: a Criadora de Pássaros precisa de um Farfetch'd macho de IV Tier 3 ou melhor. Ela pede nível 50, 7 insígnias e a missão do MEOWTH de Celadon feita. Quem ajuda ganha uma Incubadora Velha e passa a comprar as rações dela, que aumentam a chance de vir um ovo e de ele ser shiny."
   },
   {
    "cat": "novo",
    "titulo": "Criador de Cape Brink",
    "texto": "O Criador abriu as portas no alto do Cape Brink, em Two Island: deixe um macho e uma fêmea do mesmo Pokémon, volte depois de 24 horas e fale com ele para ver se veio um ovo. O ovo pode ser shiny. Sem ração, a chance de ovo é de 50% e nunca vem shiny; com as rações da Criadora, o ovo vai de 75% a 95% e o shiny de 1% a 3%. Os ovos chocam na incubadora. Quando o tempo acaba, é só apertar CHOCAR na aba OVOS.",
    "mudancas": [
     {
      "o": "Chance de ovo sem ração",
      "depois": "50%"
     },
     {
      "o": "Chance de ovo com ração",
      "depois": "75% a 95%"
     },
     {
      "o": "Ovo shiny com ração",
      "depois": "1% a 3%"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Missão A bolinha do Meowth",
    "texto": "Nova missão em Celadon, A bolinha do Meowth: leve uma Pepita, uma Pérola ou uma Pérola Grande para o MEOWTH de uma senhora e depois compre uma roupa na Loja de Roupas. A missão pede nível 30 e paga ₽50 mil. Quem já tinha comprado uma roupa na loja completa essa parte na hora."
   },
   {
    "cat": "novo",
    "titulo": "Loja de Celadon por andar",
    "texto": "A Loja de Celadon agora funciona por andar: X itens e HMs no 2F, incubadoras no 3F e a Loja de Roupas com provador no 4F. Os X itens dão +10% num atributo por 15 minutos, em qualquer luta, e dá para usar todos ao mesmo tempo no mesmo Pokémon. Na Loja de Roupas, as roupas custam de ₽50 mil a ₽1 milhão, e dá para provar antes de comprar. Os treinadores também ficam lá, por ₽1 milhão, e continuam na Loja de Diamantes, em Outfits, aba Treinadores, por 5 diamantes. Para se teleportar para dentro da loja, é preciso a insígnia da Erika. Andando, ela fica aberta."
   },
   {
    "cat": "buff",
    "titulo": "+5% de XP com o Discord",
    "texto": "Vincule o seu Discord em Redes sociais e entre no servidor do pokeAFK: você ganha +5% de XP de treinador e de Pokémon, somado aos outros bônus, enquanto estiver vinculado e no servidor. Quem já tinha vinculado ganha sozinho."
   },
   {
    "cat": "novo",
    "titulo": "Coleção Zelda",
    "texto": "Chegou a Coleção Zelda na Loja de Diamantes, em Outfits, aba Multiverso: Link, Zelda, Ganondorf, Skull Kid e Sheik, visuais permanentes. Cada um custa 15 diamantes, e os cinco juntos saem por 60."
   },
   {
    "cat": "novo",
    "titulo": "Nível e vagas da guilda",
    "texto": "As guildas agora sobem de nível com o XP de treinador dos membros, e cada nível libera mais 5 vagas, de 10 até 55.",
    "mudancas": [
     {
      "o": "Vagas",
      "depois": "de 10 até 55"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Boost de XP da guilda",
    "texto": "Doe gold na aba Boost da guilda: cada ₽1 milhão doado dá +1% de XP de treinador e de Pokémon para todos os membros, até +10% com ₽10 milhões.",
    "mudancas": [
     {
      "o": "Bônus",
      "depois": "+1% por ₽1 mi doado, até +10%"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Menu EVENTOS",
    "texto": "O menu ganhou EVENTOS: o torneio, o Passe de Batalha e o voto no mesmo lugar, e as novidades do jogo em cards que levam você direto para o que mudou."
   },
   {
    "cat": "ajuste",
    "titulo": "Ovos só com você online",
    "texto": "Os ovos agora só são sorteados com você online: o casal sai falando com o Criador, e os ovos prontos abrem no botão CHOCAR."
   },
   {
    "cat": "ajuste",
    "titulo": "Ovos especiais fora do mercado",
    "texto": "O Shiny Egg e o Ovo Misterioso ficam fora do mercado por enquanto."
   },
   {
    "cat": "ajuste",
    "titulo": "Mar aberto é surfando",
    "texto": "As caças em mar aberto agora são feitas surfando, sem roupa de mergulho. Nas águas rasas, a roupa continua."
   }
  ],
  "original": "🛠️ Notas da atualização — 07/11/2026\n✨ Novidades\n• Todo sábado às 16h, no coliseu. Inscreva-se em PVP, aba TORNEIO, até as 14h, quando a chave é sorteada. As lutas são manuais, e quem não estiver online na hora da luta perde por WO.\n• Na hora da luta, o jogo leva você de onde estiver, até de uma caça. Avisos no chat e na tela aos 10, 5 e 1 minuto lembram de colocar 6 Pokémon na equipe.\n• Com mais de 32 inscritos, a primeira derrota manda para a chave de baixo e só a segunda elimina, até sobrarem 32. Do 16 em diante, uma luta de cada vez, e dá para assistir.\n• Prêmios: R$ 100 no Pix para o campeão, 100 diamantes para o 2º, 60 para o 3º, 30 para o 4º e 10 do 5º ao 8º.\n• Nova missão em Two Island: a Criadora de Pássaros precisa de um Farfetch'd macho de IV Tier 3 ou melhor. Ela pede nível 50, 7 insígnias e a missão do MEOWTH de Celadon feita.\n• Quem ajuda ganha uma Incubadora Velha e passa a comprar as rações dela, que aumentam a chance de vir um ovo e de ele ser shiny.\n• O Criador abriu as portas no alto do Cape Brink, em Two Island: deixe um macho e uma fêmea do mesmo Pokémon, volte depois de 24 horas e fale com ele para ver se veio um ovo.\n• O ovo pode ser shiny. Sem ração, a chance de ovo é de 50% e nunca vem shiny; com as rações da Criadora, o ovo vai de 75% a 95% e o shiny de 1% a 3%.\n• Os ovos chocam na incubadora. Quando o tempo acaba, é só apertar CHOCAR na aba OVOS.\n• Nova missão em Celadon, A bolinha do Meowth: leve uma Pepita, uma Pérola ou uma Pérola Grande para o MEOWTH de uma senhora e depois compre uma roupa na Loja de Roupas.\n• A missão pede nível 30 e paga ₽50 mil. Quem já tinha comprado uma roupa na loja completa essa parte na hora.\n• A Loja de Celadon agora funciona por andar: X itens e HMs no 2F, incubadoras no 3F e a Loja de Roupas com provador no 4F.\n• Os X itens dão +10% num atributo por 15 minutos, em qualquer luta, e dá para usar todos ao mesmo tempo no mesmo Pokémon.\n• Na Loja de Roupas, as roupas custam de ₽50 mil a ₽1 milhão, e dá para provar antes de comprar. Os treinadores também ficam lá, por ₽1 milhão, e continuam na Loja de Diamantes, em Outfits, aba Treinadores, por 5 diamantes.\n• Para se teleportar para dentro da loja, é preciso a insígnia da Erika. Andando, ela fica aberta.\n• Vincule o seu Discord em Redes sociais e entre no servidor do pokeAFK: você ganha +5% de XP de treinador e de Pokémon, somado aos outros bônus, enquanto estiver vinculado e no servidor. Quem já tinha vinculado ganha sozinho.\n• Chegou a Coleção Zelda na Loja de Diamantes, em Outfits, aba Multiverso: Link, Zelda, Ganondorf, Skull Kid e Sheik, visuais permanentes. Cada um custa 15 diamantes, e os cinco juntos saem por 60.\n• As guildas agora sobem de nível com o XP de treinador dos membros, e cada nível libera mais 5 vagas, de 10 até 55.\n• Doe gold na aba Boost da guilda: cada ₽1 milhão doado dá +1% de XP de treinador e de Pokémon para todos os membros, até +10% com ₽10 milhões.\n• O menu ganhou EVENTOS: o torneio, o Passe de Batalha e o voto no mesmo lugar, e as novidades do jogo em cards que levam você direto para o que mudou.\n🔧 Ajustes\n• Os ovos agora só são sorteados com você online: o casal sai falando com o Criador, e os ovos prontos abrem no botão CHOCAR.\n• O Shiny Egg e o Ovo Misterioso ficam fora do mercado por enquanto.\n• As caças em mar aberto agora são feitas surfando, sem roupa de mergulho. Nas águas rasas, a roupa continua.",
  "impacto": null
 },
 {
  "id": "2026-11-06",
  "data": "2026-11-06",
  "titulo": "Loja de Celadon, acasalamento e roupa de mergulho",
  "fonte": "#anuncios do pokeAFK, 06/11 às 21:03",
  "resumo": "Loja de Celadon por andares, acasalamento em Two Island, guildas renovadas e roupa obrigatória nas caças de água. O Psychic virou um feixe reto.",
  "dados": [],
  "itens": [
   {
    "cat": "novo",
    "titulo": "Loja de Celadon por andar",
    "texto": "Loja de Celadon por andar: no 2F, um balconista de X itens e outro de HMs; no 3F, incubadoras; no 4F, a Loja de Roupas com provador. Teleportar para dentro da loja pede a insígnia da Erika."
   },
   {
    "cat": "novo",
    "titulo": "Itens X",
    "texto": "X itens: +10% por 15 minutos, valendo em qualquer luta - Compre na loja de celadon.",
    "mudancas": [
     {
      "o": "Bônus",
      "depois": "+10% por 15 min"
     }
    ]
   },
   {
    "cat": "novo",
    "titulo": "Acasalamento em Two Island",
    "texto": "Acasalamento Pokémon em Two Island (missão 44): deixe um casal com o Criador e volte depois de 24 horas para ver o resultado. A missão 45, do Meowth (Nv. 30), vem antes. As duas aparecem no MAPA em LUGARES."
   },
   {
    "cat": "novo",
    "titulo": "Ovos e o botão CHOCAR",
    "texto": "Ovos: quando o tempo da incubadora acaba, aparece o botão CHOCAR na bolsa e na aba OVOS. O ovo só choca com você no jogo, apertando o botão."
   },
   {
    "cat": "novo",
    "titulo": "Emojis no chat",
    "texto": "Chat: botão de emojis ao lado do Enviar, e o emoji agora aparece nítido e colorido no balão de fala."
   },
   {
    "cat": "novo",
    "titulo": "Não perturbe",
    "texto": "Não perturbe: em Configurações, aba Interação. Ligado, você não recebe convite de duelo nem pedido de troca, e quem chamou vê que você não quer ser perturbado."
   },
   {
    "cat": "novo",
    "titulo": "Guilda renovada",
    "texto": "Guilda: imagem no brasão, busca e pedido de entrada, perfil dos membros, chat da guilda com histórico, cargo Recrutador e troca de nome por 5 diamantes. Membros da sua guilda aparecem em verde no chat."
   },
   {
    "cat": "novo",
    "titulo": "Convites em cartão",
    "texto": "Convites agora chegam num cartão pequeno, um por vez. Em Configurações você escolhe quem pode convidar (Todos, Só amigos ou Ninguém) e pode bloquear um jogador."
   },
   {
    "cat": "novo",
    "titulo": "Som por tier de captura",
    "texto": "Sons: em Configurações > Áudio, cada tier de captura escolhe o seu som, ou Sem som, e há um aviso novo quando um shiny aparece."
   },
   {
    "cat": "novo",
    "titulo": "Diamantes por ₽ no Mercado",
    "texto": "Mercado: agora dá para vender diamantes por ₽, e os anúncios de diamantes aparecem em destaque na Visão geral."
   },
   {
    "cat": "novo",
    "titulo": "Troca mostra IV e tier",
    "texto": "Troca: os cards de escolha do seu Pokémon mostram o IV total e o tier."
   },
   {
    "cat": "novo",
    "titulo": "Boosts no Analisador",
    "texto": "Analisador: os boosts ativos aparecem com o tempo que falta, e o bônus do voto entra em Boosts da sessão."
   },
   {
    "cat": "novo",
    "titulo": "Conta do Discord vinculada",
    "texto": "Discord: vincule sua conta em Redes sociais. As patch notes e os eventos do jogo agora também saem no nosso Discord."
   },
   {
    "cat": "novo",
    "titulo": "7 guias novos na Poképédia",
    "texto": "POKéPÉDIA: 7 guias novos, entre eles Acasalamento, Loja de Celadon, Passe de Batalha e Guerra de Guildas, e os guias antigos revistos."
   },
   {
    "cat": "novo",
    "titulo": "Roupa de Mergulhadora",
    "texto": "Roupa de Mergulhadora: a versão feminina da roupa de mergulho, liberada para quem já tem a roupa. O filtro de gênero do Guarda-roupa agora mostra também as unissex."
   },
   {
    "cat": "ajuste",
    "titulo": "Roupa de mergulho nas caças de água",
    "texto": "Para entrar numa hunt de água é preciso a roupa de Mergulhador. No MAPA, o botão da hunt leva até a Mergulhadora; quem já tem a roupa usa VESTIR E ENTRAR, e ao sair volta a roupa de antes. Quem estava numa hunt de água sem a roupa foi levado ao Centro Pokémon mais próximo. Para voltar, pegue a roupa com a Mergulhadora de Cerulean."
   },
   {
    "cat": "buff",
    "titulo": "Voto no TopIdle a cada 12 h",
    "texto": "Voto no TopIdle: agora dá para votar a cada 12 horas, e o bônus de +5% de XP dura 12 horas.",
    "mudancas": [
     {
      "o": "Voto",
      "depois": "a cada 12 h"
     },
     {
      "o": "+5% de XP",
      "depois": "dura 12 h"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "Psychic vira feixe reto",
    "tierList": true,
    "texto": "Psychic agora é um feixe em linha reta, com alcance de 7 quadrados, no lugar do círculo. A recarga continua 5 s.",
    "mudancas": [
     {
      "o": "Forma",
      "antes": "círculo",
      "depois": "feixe reto"
     },
     {
      "o": "Alcance",
      "depois": "7 quadrados"
     },
     {
      "o": "Recarga",
      "antes": "5 s",
      "depois": "5 s"
     }
    ],
    "golpe": 94,
    "obs": "O Psychic mudou de novo em 29/11 (faixa de 3 casas) e em 04/12 (círculo de 3 casas, 6 s). Por isso o impacto deste patch não é calculado."
   },
   {
    "cat": "buff",
    "titulo": "Caça offline recomeça ao entrar",
    "texto": "Caça offline: cada vez que você entra no jogo, as 24 horas de caça offline recomeçam."
   },
   {
    "cat": "ajuste",
    "titulo": "Taxa do Mercado arredonda para baixo",
    "texto": "Mercado: a taxa de 5% é arredondada para baixo. Numa venda de 1 diamante, não há taxa."
   },
   {
    "cat": "ajuste",
    "titulo": "Cartões de lembrete",
    "texto": "Cartões de lembrete: no máximo um a cada 20 minutos, e nenhum durante duelos e batalhas."
   },
   {
    "cat": "ajuste",
    "titulo": "Espera dos convites",
    "texto": "Convites: a espera para chamar de novo só vale depois de recusar ou ignorar. Troca aceita não faz ninguém esperar."
   },
   {
    "cat": "ajuste",
    "titulo": "Insígnia vencida só no Mundo",
    "texto": "O anúncio de insígnia vencida agora aparece só na aba Mundo do chat."
   },
   {
    "cat": "ajuste",
    "titulo": "Letra nova no chat",
    "texto": "Chat com letra nova, mais fácil de ler, e a tag da guilda sem contorno. O balão de fala ficou menor."
   },
   {
    "cat": "buff",
    "titulo": "Mais XP nas missões",
    "texto": "Missões de Johto e Hoenn, e as três últimas de Kanto, agora dão XP equivalente a quase 1 nível."
   },
   {
    "cat": "nerf",
    "titulo": "Captura mais cara em Johto e Hoenn",
    "texto": "Captura em Johto e Hoenn ficou mais cara: em Johto, pelo menos ₽10.000 (₽15.000 nas linhas fortes, como Larvitar); em Hoenn, pelo menos ₽30.000 (₽45.000 nas linhas fortes).",
    "mudancas": [
     {
      "o": "Johto, mínimo",
      "depois": "₽10.000 (₽15.000 nas linhas fortes)"
     },
     {
      "o": "Hoenn, mínimo",
      "depois": "₽30.000 (₽45.000 nas linhas fortes)"
     }
    ]
   },
   {
    "cat": "ajuste",
    "titulo": "XP das caças",
    "texto": "XP das caças: o Chansey da Safari Zone dá menos XP, e nenhuma caça de Johto dá menos XP por abate que as de Charizard, Venusaur e Blastoise em Kanto.",
    "obs": "O Chansey da Safari Zone dá menos XP, e as caças de Johto não pagam menos por abate que as de Charizard, Venusaur e Blastoise."
   },
   {
    "cat": "ajuste",
    "titulo": "Ovos fora do Mercado",
    "texto": "Shiny Egg, Ovo Misterioso e outros ovos saíram do Mercado por enquanto."
   },
   {
    "cat": "ajuste",
    "titulo": "Nível da guilda pelo número de membros",
    "texto": "Guildas: o nível agora vem do número de membros. Algumas guildas podem mudar de nível."
   },
   {
    "cat": "correcao",
    "titulo": "Tema escuro no celular",
    "texto": "Celular em tema escuro: as janelas do jogo não ficam mais com campos pretos e texto sumindo."
   },
   {
    "cat": "correcao",
    "titulo": "Som da captura",
    "texto": "Captura com o tier em Sem som não toca mais o grito do Pokémon."
   },
   {
    "cat": "correcao",
    "titulo": "Ovo chocando duas vezes",
    "texto": "Um ovo não choca mais duas vezes depois da caça offline."
   },
   {
    "cat": "correcao",
    "titulo": "Textos e traduções",
    "texto": "Textos do jogo corrigidos onde diziam algo que mudou, e todos os textos traduzidos nos 7 idiomas."
   },
   {
    "cat": "correcao",
    "titulo": "Hunt da Slowking em Tohjo Falls",
    "texto": "Na hunt da Slowking, em Tohjo Falls, o treinador não fica mais preso numa cachoeira ao entrar."
   }
  ],
  "original": "🛠️ Notas da atualização — 06/11/2026\n✨ Novidades\n• Loja de Celadon por andar: no 2F, um balconista de X itens e outro de HMs; no 3F, incubadoras; no 4F, a Loja de Roupas com provador. Teleportar para dentro da loja pede a insígnia da Erika.\n• X itens: +10% por 15 minutos, valendo em qualquer luta - Compre na loja de celadon.\n• Acasalamento Pokémon em Two Island (missão 44): deixe um casal com o Criador e volte depois de 24 horas para ver o resultado. A missão 45, do Meowth (Nv. 30), vem antes. As duas aparecem no MAPA em LUGARES.\n• Ovos: quando o tempo da incubadora acaba, aparece o botão CHOCAR na bolsa e na aba OVOS. O ovo só choca com você no jogo, apertando o botão.\n• Chat: botão de emojis ao lado do Enviar, e o emoji agora aparece nítido e colorido no balão de fala.\n• Não perturbe: em Configurações, aba Interação. Ligado, você não recebe convite de duelo nem pedido de troca, e quem chamou vê que você não quer ser perturbado.\n• Guilda: imagem no brasão, busca e pedido de entrada, perfil dos membros, chat da guilda com histórico, cargo Recrutador e troca de nome por 5 diamantes. Membros da sua guilda aparecem em verde no chat.\n• Convites agora chegam num cartão pequeno, um por vez. Em Configurações você escolhe quem pode convidar (Todos, Só amigos ou Ninguém) e pode bloquear um jogador.\n• Sons: em Configurações > Áudio, cada tier de captura escolhe o seu som, ou Sem som, e há um aviso novo quando um shiny aparece.\n• Mercado: agora dá para vender diamantes por ₽, e os anúncios de diamantes aparecem em destaque na Visão geral.\n• Troca: os cards de escolha do seu Pokémon mostram o IV total e o tier.\n• Analisador: os boosts ativos aparecem com o tempo que falta, e o bônus do voto entra em Boosts da sessão.\n• Discord: vincule sua conta em Redes sociais. As patch notes e os eventos do jogo agora também saem no nosso Discord.\n• POKéPÉDIA: 7 guias novos, entre eles Acasalamento, Loja de Celadon, Passe de Batalha e Guerra de Guildas, e os guias antigos revistos.\n• Roupa de Mergulhadora: a versão feminina da roupa de mergulho, liberada para quem já tem a roupa. O filtro de gênero do Guarda-roupa agora mostra também as unissex.\n🔧 Ajustes\n• Para entrar numa hunt de água é preciso a roupa de Mergulhador. No MAPA, o botão da hunt leva até a Mergulhadora; quem já tem a roupa usa VESTIR E ENTRAR, e ao sair volta a roupa de antes.\n• Quem estava numa hunt de água sem a roupa foi levado ao Centro Pokémon mais próximo. Para voltar, pegue a roupa com a Mergulhadora de Cerulean.\n• Voto no TopIdle: agora dá para votar a cada 12 horas, e o bônus de +5% de XP dura 12 horas.\n• Psychic agora é um feixe em linha reta, com alcance de 7 quadrados, no lugar do círculo. A recarga continua 5 s.\n• Caça offline: cada vez que você entra no jogo, as 24 horas de caça offline recomeçam.\n• Mercado: a taxa de 5% é arredondada para baixo. Numa venda de 1 diamante, não há taxa.\n• Cartões de lembrete: no máximo um a cada 20 minutos, e nenhum durante duelos e batalhas.\n• Convites: a espera para chamar de novo só vale depois de recusar ou ignorar. Troca aceita não faz ninguém esperar.\n• O anúncio de insígnia vencida agora aparece só na aba Mundo do chat.\n• Chat com letra nova, mais fácil de ler, e a tag da guilda sem contorno. O balão de fala ficou menor.\n• Missões de Johto e Hoenn, e as três últimas de Kanto, agora dão XP equivalente a quase 1 nível.\n• Captura em Johto e Hoenn ficou mais cara: em Johto, pelo menos ₽10.000 (₽15.000 nas linhas fortes, como Larvitar); em Hoenn, pelo menos ₽30.000 (₽45.000 nas linhas fortes).\n• XP das caças: o Chansey da Safari Zone dá menos XP, e nenhuma caça de Johto dá menos XP por abate que as de Charizard, Venusaur e Blastoise em Kanto.\n• Shiny Egg, Ovo Misterioso e outros ovos saíram do Mercado por enquanto.\n• Guildas: o nível agora vem do número de membros. Algumas guildas podem mudar de nível.\n✅ Correções\n• Celular em tema escuro: as janelas do jogo não ficam mais com campos pretos e texto sumindo.\n• Captura com o tier em Sem som não toca mais o grito do Pokémon.\n• Um ovo não choca mais duas vezes depois da caça offline.\n• Textos do jogo corrigidos onde diziam algo que mudou, e todos os textos traduzidos nos 7 idiomas.\n• Na hunt da Slowking, em Tohjo Falls, o treinador não fica mais preso numa cachoeira ao entrar.",
  "impacto": {
   "calculado": false,
   "motivo": "O anúncio não diz como era antes, então não dá para medir quem mudou de tier."
  }
 }
];
