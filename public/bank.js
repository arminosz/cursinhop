const initial=[
['Química','Estequiometria','Uma amostra contém 36 g de água. Considerando a massa molar de 18 g/mol, qual é a quantidade de matéria?',['0,5 mol','2 mol','18 mol','648 mol'],1,'Dividindo a massa pela massa molar, temos 36 ÷ 18 = 2 mol.','Como converter a massa em quantidade de matéria?','Divida a massa em gramas pela massa molar em g/mol.'],
['Matemática','Porcentagem','Um livro de R$ 80 recebeu desconto de 15%. Qual é o novo preço?',['R$ 12','R$ 65','R$ 68','R$ 72'],2,'O desconto é 0,15 × 80 = 12 reais. O preço final é 80 − 12 = 68 reais.','Por qual fator multiplicamos um preço após desconto de 15%?','Por 0,85, pois restam 85% do preço.'],
['Física','Cinemática','Um ônibus percorre 90 km em 1 h 30 min. Qual é sua velocidade média em módulo, em um trajeto retilíneo sem retorno?',['45 km/h','60 km/h','75 km/h','90 km/h'],1,'Uma hora e meia corresponde a 1,5 h. Divida 90 por 1,5 para obter 60 km/h.','Como converter minutos para horas?','Divida o número de minutos por 60.'],
['Química','Soluções','Uma solução de 250 mL contém 5 g de sal. Qual é a concentração em g/L?',['1,25 g/L','5 g/L','20 g/L','50 g/L'],2,'O volume é 0,25 L. Logo, a concentração é 5 ÷ 0,25 = 20 g/L.','Como calcular a concentração em g/L?','Divida a massa do soluto em gramas pelo volume final da solução em litros.']];
const exam=[
 [
  23,
  "Química",
  "Solubilidade",
  "Em um experimento, deseja-se preparar uma solução saturada de cloreto de amônio em 150 g de água a 70 °C. A tabela de solubilidade informa que, nessa temperatura, a solubilidade do NH4Cl é de 60 g por 100 g de água. Considerando que todo o sal que exceder essa solubilidade precipita, assinale a alternativa que representa a massa total de sal dissolvido e a massa total da solução.",
  [
   "90 g de sal dissolvido e 240 g de solução.",
   "90 g de sal dissolvido e 150 g de solução.",
   "60 g de sal dissolvido e 210 g de solução.",
   "90 g de sal dissolvido e 330 g de solução.",
   "60 g de sal dissolvido e 150 g de solução."
  ],
  0,
  "A massa de sal é 60 × 150/100 = 90 g. Somando a água, a solução tem 240 g.",
  "O que entra na massa da solução saturada?",
  "O solvente e o soluto dissolvido. O sólido depositado fica fora dessa soma."
 ],
 [
  29,
  "Matemática",
  "Progressões",
  "Um aluno tem n camisetas de uniforme e m calças para se vestir. Sabendo que n é o quinto termo da PA (1, 3, ...) e m é o terceiro termo da PG (1, 3, ...), de quantas maneiras diferentes esse aluno pode se vestir, escolhendo uma camiseta e uma calça?",
  [
   "18.",
   "27.",
   "54.",
   "81.",
   "90."
  ],
  3,
  "A PA tem razão 2, então a₅ = 1 + 4 × 2 = 9. Na PG, a₃ = 1 × 3² = 9. Cada camiseta combina com cada calça: 9 × 9 = 81.",
  "Como combinar escolhas sucessivas com quantidades fixas de opções?",
  "Multiplique o número de possibilidades de cada etapa."
 ],
 [
  38,
  "Física",
  "Cinemática",
  "Uma pedra de 0,05 𝑘𝑔 é lançada verticalmente para cima por meio de um estilingue, a partir de uma altura de 1,5 m em relação ao chão. Sabendo que ela atinge uma altura máxima de 21,5 m, determine a velocidade com que deixa o estilingue. Adote g = 10 𝑚/𝑠² e despreze a resistência do ar.",
  [
   "15 𝑚/𝑠.",
   "20 𝑚/𝑠.",
   "25 𝑚/𝑠.",
   "30 𝑚/𝑠.",
   "32,5 𝑚/𝑠."
  ],
  1,
  "No ponto mais alto, v = 0. A subida foi de 20 m. Pela equação de Torricelli, v₀² = 2 × 10 × 20 = 400. Logo, v₀ = 20 m/s.",
  "Qual velocidade usar no ponto mais alto de um lançamento vertical?",
  "A velocidade é zero nesse instante. A aceleração continua dirigida para baixo."
 ],
 [
  21,
  "Biologia",
  "Tecidos vegetais",
  "As secas intensas registradas nos últimos anos na Amazônia têm aumentado o estresse hídrico das árvores. Um estudo publicado em 2026 na revista Nature Communications analisou a resistência de árvores amazônicas ao embolismo do xilema, fenômeno associado à formação de bolhas de ar nos tecidos responsáveis pelo transporte de água. Segundo os autores, períodos de maior estresse hídrico podem comprometer a condução de água até a copa, aumentando a vulnerabilidade das árvores e, em casos extremos, levar à morte de determinadas espécies. Com base nas informações apresentadas e nos conhecimentos sobre a estrutura e a função dos tecidos vegetais, assinale a alternativa CORRETA.\n(Fonte: TAVARES, J.\nV. et al. Family imprint reveals basin-wide patterns of Amazon forest embolism resistance. Nature Communications, v. 17, art. 2073, 2026. DOI: 10.1038/s41467-026-69892-1.)",
  [
   "O xilema é constituído predominantemente por células vivas e pouco lignificadas, responsáveis pelo transporte de compostos orgânicos produzidos nas folhas para as demais regiões da planta.",
   "O floema apresenta elementos condutores com paredes fortemente lignificadas, especializados no transporte de água e sais minerais das raízes para as partes aéreas da planta.",
   "O xilema e o floema são tecidos vasculares constituídos por elementos condutores com paredes lignificadas, sendo o xilema responsável pelo transporte de água e sais minerais e o floema pelo transporte de açúcares e outras substâncias orgânicas.",
   "A presença de lignina nas paredes dos elementos condutores do xilema reduz sua resistência mecânica, facilitando o colapso dos vasos durante períodos de estresse hídrico intenso.",
   "O xilema apresenta elementos condutores, como traqueídes e elementos de vaso, geralmente mortos na maturidade e com paredes lignificadas, atuando principalmente no transporte de água e sais minerais; o floema, por sua vez, apresenta células condutoras vivas e transporta açúcares e outras substâncias orgânicas."
  ],
  4,
  "O xilema transporta água e sais minerais. Seus elementos condutores são geralmente mortos na maturidade e apresentam paredes lignificadas.",
  "Que substâncias xilema e floema transportam?",
  "O xilema conduz principalmente água e sais minerais. O floema distribui açúcares e outros solutos orgânicos."
 ],
 [
  14,
  "História",
  "Revolução Francesa",
  "“Se a economia do mundo no século XIX foi construída principalmente sobre a influência da revolução industrial britânica, sua política e ideologia foram construídas pela Revolução Francesa”, defendeu o historiador britânico Eric Hobsbawn na abertura do livro, A Revolução Francesa (1996). Diante desta perspectiva, é correto afirmar que:\nI. A Revolução Francesa colocou abaixo grande parte do que, na antiga sociedade, provinha de instituições aristocráticas e feudais desestruturando privilégios e instituições fundamentais ao Antigo Regime.\nII. Os camponeses desempenharam papel importante na Revolução Francesa, pois, em 1789, constituíam a maior parte da população francesa e estavam sujeitos, em diferentes graus, a obrigações e direitos senhoriais de origem feudal, o que as revoltas camponesas iniciadas naquele ano colocaram em xeque.\nIII. Em 1789, a França possuía cerca de 23 milhões de habitantes, dos quais, cerca de 400 mil pertenciam a nobreza, classe que defendia avidamente maior liberdade econômica, o livre comércio e o fim de privilégios do Antigo Regime.\nIV. A burguesia desempenhou papel central na Revolução Francesa, embora constituísse um grupo social heterogêneo, cujas diferentes frações mantinham relações distintas com as estruturas do Antigo Regime, estando algumas delas total ou parcialmente integradas a esse sistema.\nV. A Revolução Francesa forneceu o modelo para a construção de ferrovias e o combustível para a demolição das estruturas socioeconômicas tradicionais vigentes no mundo. Assinale somente uma das alternativas:",
  [
   "Somente I e III estão corretas.",
   "Somente I, II e IV estão corretas.",
   "Somente II e V estão corretas.",
   "Somente II, III e V estão corretas.",
   "Somente I, IV e V estão corretas."
  ],
  1,
  "I, II e IV estão corretas. A III atribui à nobreza a defesa do fim dos próprios privilégios. A V associa à Revolução Francesa mudanças ligadas à industrialização.",
  "O que caracterizava a sociedade estamental?",
  "Direitos e obrigações variavam conforme o estamento de nascimento."
 ],
 [
  18,
  "Filosofia",
  "Teoria do conhecimento",
  "Considere o texto a seguir a respeito do conhecimento e da Filosofia: “Na Filosofia moderna, o primeiro filósofo a renovar e a sistematizar o pensamento foi o francês René Descartes (1596-1650). Suas ideias revolucionaram o modo como a Filosofia era pensada na Antiguidade e na Idade Média. A partir de então, os filósofos passaram a refletir sobre uma questão crucial: o que o nosso conhecimento é capaz de alcançar e quais são seus limites? Duas tradições filosóficas surgiram na busca por uma solução desse problema: a dos racionalistas, iniciada por Descartes, e dos empiristas, proposta por John Locke (1632-1704). Cada uma delas apresentou uma resposta diferente para o problema do conhecimento”\n(Fonte: BELO, Renato dos Santos. Filosofia: volume único. 2ªed. São Paulo: FTD, 2016, p.164) Procure nas alternativas a seguir aquela que apresenta a diferença ou diferenças entre estas duas tradições ou correntes filosóficas a respeito da origem do conhecimento:",
  [
   "O racionalismo enfatiza a razão e a dedução como sendo as fontes primárias de conhecimento, enquanto o empirismo prioriza por sua vez a experiência sensorial e a indução.",
   "A corrente do racionalismo se baseia na experiência sensorial (sensações), enquanto o empirismo se baseia na razão e na experimentação.",
   "Ambos, racionalismo e empirismo, concordam que o conhecimento é inato e advém diretamente da razão.",
   "O empirismo considera a razão como a fonte mais importante de conhecimento, enquanto o racionalismo valoriza a intuição.",
   "Racionalismo e empirismo são, em absoluto, a mesma coisa, com os mesmos princípios e premissas, possuindo apenas nomes diferentes conforme cada cultura."
  ],
  0,
  "Para os empiristas, a experiência constitui a origem do conhecimento. Os racionalistas atribuem à razão um papel fundamental na justificação de verdades.",
  "Qual tradição enfatiza a experiência sensível como origem do conhecimento?",
  "O empirismo."
 ],
[1,"Literatura","Clarice Lispector · Felicidade clandestina","Sobre o conto de Clarice Lispector “Felicidade Clandestina”, assinale a alternativa incoerente quanto ao enredo e os elementos próprios da construção discursiva dessa narrativa:",["O conto é narrado em primeira pessoa e esse foco autodiegético permite ao leitor aproximar-se à perspectiva da protagonista e, por conseguinte, aos sentimentos dela.","A narrativa se situa na cidade do Recife, onde a autora passou sua infância, informação extratextual que, somada ao fato de que se trata de um enredo sobre uma leitora, abre espaço para uma leitura de viés autobiográfico.","O conto conecta-se a algumas características da Segunda Geração do Modernismo brasileiro, tais como a fragmentação narrativa e a temática existencial de cunho metafísico.","O pomo da discórdia é um livro de Monteiro Lobato, Reinações de Narizinho, cuja presença no conto pode levar a uma reflexão sobre a importância da leitura na formação dos sujeitos ainda na infância.","Pode-se afirmar que a mãe da antagonista intervém a favor da narradora, pois percebe a atitude egoísta e maldosa de sua filha, que não queria emprestar o livro mesmo não demonstrando interesse por ele."],2,"A alternativa C é incoerente: Clarice Lispector é associada à terceira geração modernista, não à Segunda Geração. As demais afirmações correspondem a elementos do conto.","A que geração modernista se associa Clarice Lispector?","À terceira geração do Modernismo brasileiro.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 1"]],[2,"Literatura","Nihonjin · Oscar Nakasato","O trecho a seguir foi retirado do romance Nihonjin (Oscar Nakasato).\\n\\nEla sentiu a respiração quente na nuca, tentou se desvencilhar. Ela, que era honesta, que era imóvel como a pedra que se deixa tornear pela chuva e pelo vento, que não poderia nem pensar na hipótese de se deitar com outro homem que não fosse seu marido, sentiu vontades estranhas, sentiu uma sensação agradável naquele abraço firme, porém tentou se desvencilhar. Mas ele tinha os braços fortes, e os braços fortes eram persuasivos. Então ela, que sempre fora mais esposa que mulher, que não sabia ser ardilosa, que tinha pensamentos simples e poucas certezas, pensou sem querer pensar que, se ficasse assim, parada, não teria culpa, pois ele era muito mais forte. Ela parou de se debater e depois não soube, ao pensar, se parou por estar cansada ou por querer que ele prosseguisse. Quando sentiu que havia vencido a resistência de Kimie, Jintaro a virou, abraçou-a, mas de repente a soltou e se afastou. E, tremendo, disse que era uma vergonha.\\n\\n— Me desculpe, Kimichan, eu perdi a cabeça. Por favor, não conte nada para Hideosan.\\n(Fonte: NAKASATO, Oscar. Nihonjin. São Paulo: Benvirá, 2011, p. 34.)\\n\\nBaseando-se na leitura do romance, considere as proposições que se seguem e assinale a alternativa correta.\\nI. Apesar do pedido de desculpas de Jintaro, Kimie conta a Hideo o que acontecera, recebendo o perdão do marido.\\nII. Cerca de dois anos depois, quase que a mesma cena citada se repete entre Jintaro e Kimie, e os dois acabam indo para a cama.\\nIII. Kimie acaba morrendo dias antes de decidir contar a Hideo que ela e Jintaro mantinham um relacionamento amoroso.\\nIV. Logo depois de Jintaro pedir desculpas a Kimie, ele não consegue se conter e acaba por violentá-la, fugindo em seguida.\\n\\nAssinale a alternativa CORRETA:",["I e II.","Somente II.","I e III.","II e IV.","Somente III."],1,"Somente a proposição II está correta, conforme o desenvolvimento do romance Nihonjin.","Qual é a obra de Oscar Nakasato abordada nesta questão?","Nihonjin, romance que acompanha a experiência de uma família de imigrantes japoneses no Brasil.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 2"]],[3,"Português","Interpretação textual · Clarice Lispector","Atente para o texto de Clarice Lispector, base para as questões 03 a 06:\\n\\n“A vida me fez de vez em quando pertencer, como se fosse para me dar a medida do que eu perco não pertencendo. E então eu soube: pertencer é viver. Experimentei-o com a sede de quem está no deserto e bebe sôfrego os últimos goles de água de um cantil. E depois a sede volta e é no deserto mesmo que caminho.”\\n(Fonte: A descoberta do mundo. Rocco, 1999.)\\n\\nQual das alternativas a seguir melhor interpreta a mensagem central do trecho de Clarice Lispector?",["A autora acredita que pertencer é uma experiência constante e definitiva na vida, que elimina a sensação de perda.","Ela sugere que o sentimento de pertencer é uma forma de compreender o valor do que se perdeu, e que viver é estar em constante busca de conexão.","O texto indica que a sede de pertencimento é passageira e que, após saciá-la, ela desaparece completamente.","Clarice Lispector afirma que o pertencimento deve ser evitado para que se possa viver de forma plena e independente.","A autora mostra que a perda é irrelevante, pois o importante é a busca contínua por novos sentidos na vida."],1,"A autora compara o pertencimento à água que sacia momentaneamente a sede: a experiência revela seu valor, mas a busca por conexão continua.","No trecho, a que a autora compara a experiência de pertencer?","À sede de alguém no deserto que encontra água, mas volta a sentir sede.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 3"]],[4,"Português","Tipologia textual","O texto apresenta uma reflexão sobre o conceito de pertencimento, utilizando uma linguagem poética e subjetiva. Com base nisso, assinale a alternativa que identifica a tipologia textual do trecho:",["Texto narrativo, pois conta uma história de vida de alguém que busca pertencer.","Texto expositivo, pois explica o significado de pertencer de forma clara e objetiva.","Texto descritivo, pois caracteriza as sensações relacionadas ao sentimento de pertencer.","Texto injuntivo, pois orienta o leitor a experimentar o sentimento de pertencer.","Texto argumentativo, pois apresenta uma opinião sobre a importância de pertencer para viver."],2,"O trecho caracteriza sensações e estados subjetivos ligados ao pertencimento, predominando a tipologia descritiva.","Qual é a finalidade predominante de um texto descritivo?","Caracterizar seres, objetos, ambientes, estados ou sensações.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 4"]],[5,"Português","Funções da linguagem","Com base no texto, qual das funções da linguagem está mais presente na passagem apresentada?",["Função referencial, pois o texto busca transmitir informações objetivas sobre a vida e o pertencimento.","Função conativa, pois tenta persuadir o leitor a valorizar o sentimento de pertencer.","Função poética, pois utiliza recursos estéticos e figurados para enfatizar o significado do pertencimento.","Função metalinguística, pois explica o significado do termo “pertencer”.","Função emotiva, pois expressa emoções e sentimentos do autor em relação ao pertencimento."],4,"A passagem é subjetiva e expressiva, com foco nos sentimentos e na perspectiva da enunciadora, característica da função emotiva.","Qual função da linguagem enfatiza sentimentos e a subjetividade do emissor?","A função emotiva ou expressiva.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 5"]],[6,"Português","Coesão textual · Pronome demonstrativo","Qual das alternativas a seguir identifica corretamente o elemento coesivo presente em “experimentei-o” no trecho fornecido?",["O elemento “o” funciona como pronome demonstrativo que retoma algo mencionado anteriormente.","O elemento “o” é um artigo definido que acompanha o substantivo “experimento”.","O elemento “o” é um pronome indefinido que substitui uma ideia genérica de experiência.","O elemento “o” é uma partícula expletiva sem função específica na frase.","O elemento “o” atua como conjunção que conecta orações na frase."],0,"O gabarito oficial indica A, pela retomada anafórica da ideia de pertencer. Ressalva gramatical: em “experimentei-o”, “o” é pronome pessoal oblíquo átono, não pronome demonstrativo; a alternativa parece imprecisa na classificação, embora identifique a função de retomada.","Qual é a função de um pronome anafórico?","Retomar um termo ou uma ideia já apresentada no texto.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 6"]],[7,"Português","Acentuação gráfica","Qual das alternativas abaixo apresenta corretamente a palavra “sôfrega” de acordo com as regras de acentuação?",["A palavra “sôfrega” é uma oxítona terminada em a, portanto não leva acento.","“Sôfrega” é uma paroxítona que exige acento de acordo com a regra das palavras terminadas em ditongos abertos.","A palavra “sôfrega” é uma oxítona terminada em a, e por isso leva acento na vogal tônica.","“Sôfrega” é uma proparoxítona, devendo ser acentuada na antepenúltima sílaba.","A palavra “sôfrega” não leva acento, pois é uma paroxítona terminada em “a”."],3,"Sô-fre-ga é uma palavra proparoxítona. Todas as proparoxítonas são acentuadas.","Qual é a regra geral de acentuação das proparoxítonas?","Todas as proparoxítonas são acentuadas.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 7"]],[8,"Português","Relações de sentido · Conectivos","Observe as seguintes frases:\\nI. João foi ao mercado comprar pão.\\nII. Maria estava cansada, por isso decidiu descansar.\\nIII. O céu estava nublado, porém não choveu.\\n\\nQual alternativa apresenta corretamente as relações de sentido estabelecidas nos enunciados?",["O enunciado I apresenta relação de adição; o II, de causa e consequência; e o III, de oposição.","O enunciado I apresenta relação de finalidade; o II, de causa e consequência; e o III, de oposição.","Os enunciados I e II apresentam relação de oposição, enquanto o III apresenta relação de adição.","Os três enunciados apresentam relação de consequência, embora utilizem diferentes elementos de ligação.","O enunciado I apresenta relação de condição; o II, de consequência; e o III, de causa."],1,"“Para comprar pão” indica finalidade; “por isso” introduz consequência; e “porém” estabelece oposição.","Que relação de sentido o conectivo “porém” expressa?","Oposição ou contraste entre ideias.",[],["UTFPR","2027","UTFPR · Verão 2027 · questão 8"]]
];
