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
 ]
];
