// Exercícios autorais. Cada bloco reúne exemplos de um mesmo conteúdo.
const practice=[];
function add(area,subject,topic,prompt,choices,correct,why,front,back){
 const n=practice.length,offset=(n*3+Math.floor(n/5))%choices.length;
 const opts=choices.slice(offset).concat(choices.slice(0,offset));
 practice.push({id:'p'+n,area,source:'Exercício autoral do cursinho',q:[subject,topic,prompt,opts,(correct-offset+opts.length)%opts.length,why,front,back]});
}
function examples(area,subject,topic,task,labels,lines){
 lines.trim().split('\n').forEach((line,i)=>{
 const [excerpt,why]=line.split('|');
 add(area,subject,topic,task+'\n'+excerpt,labels,i%5,why,'Qual conceito explica este exemplo? '+excerpt,labels[i%5]+'. '+why);
 });
}
const L='Linguagens',H='Ciências Humanas',N='Ciências da Natureza',M='Matemática';
examples(L,'Português','Figuras de linguagem','Qual recurso expressivo predomina no trecho?', ['Metáfora','Comparação','Personificação','Hipérbole','Antítese'],`
A praça é o coração do bairro.|A praça é identificada figuradamente com um órgão vital.
A água tremia como um espelho ao vento.|O conectivo “como” explicita a comparação.
O relógio reclamava da demora.|Um objeto recebe uma atitude humana.
Já percorri esse caminho um milhão de vezes.|O exagero expressa a frequência.
Na festa havia alegria por fora e tristeza por dentro.|Os estados emocionais opostos aparecem em paralelo.`);
examples(L,'Português','Coesão','Que relação a expressão destacada estabelece?', ['Causa','Concessão','Condição','Finalidade','Conclusão'],`
A feira mudou de local PORQUE a praça entrou em obras.|A oração explica o motivo da mudança.
EMBORA estivesse frio, o jogo aconteceu.|O frio poderia impedir o jogo, mas não o impediu.
A horta produzirá mais SE houver irrigação.|A irrigação é apresentada como condição.
As placas foram ampliadas PARA QUE todos pudessem lê-las.|A leitura é o objetivo da ampliação.
Todas as vagas foram preenchidas. PORTANTO, encerrou-se a inscrição.|O encerramento decorre da informação anterior.`);
examples(L,'Português','Gêneros textuais','Que gênero melhor corresponde ao trecho e à sua finalidade?', ['Edital','Resenha','Receita','Carta do leitor','Verbete'],`
As inscrições estarão abertas de 3 a 7 de março. Poderão concorrer estudantes matriculados.|São estabelecidas regras públicas de participação.
O filme convence pela atuação, mas o desfecho apressado enfraquece a narrativa.|Há apreciação crítica de uma obra.
Misture a farinha à água e leve a massa ao forno por vinte minutos.|Instruções ordenadas orientam o preparo.
À redação: a reportagem de ontem trouxe um debate essencial para o bairro. Leitora de Apucarana.|Uma leitora se dirige à redação sobre conteúdo publicado.
Acervo. Substantivo masculino. Conjunto de bens ou documentos reunidos.|A entrada nomeia e define um termo.`);
examples(L,'Português','Argumentação','Qual estratégia sustenta a afirmação?', ['Dado quantitativo','Exemplo concreto','Analogia','Contra-argumento','Testemunho pessoal'],`
Dos 200 entrevistados, 150 preferem aulas à noite. Há demanda por esse horário.|A proporção medida fundamenta a afirmação.
Uma escola reutilizou água da chuva para irrigar sua horta. Isso ilustra um uso possível.|Um caso particular exemplifica a proposta.
Assim como uma biblioteca organiza livros, um índice organiza as partes de um texto.|Dois sistemas são aproximados para explicar uma função.
Dizem que o parque é dispensável. Entretanto, ele é o único espaço de lazer acessível do bairro.|O texto apresenta uma posição adversária e responde a ela.
Eu usava duas conduções antes da nova linha. Hoje chego à escola em vinte minutos.|O relato de experiência própria sustenta o benefício.`);
examples(L,'Português','Funções da linguagem','Qual função predomina?', ['Referencial','Emotiva','Conativa','Fática','Metalinguística'],`
O trem parte da estação central às 18h.|O foco é informar um dado objetivo.
Que saudade eu sinto daquela casa!|A fala destaca o sentimento do emissor.
Participe da campanha de arrecadação.|O imperativo busca mobilizar o destinatário.
Alô, você está me ouvindo bem?|O falante verifica o canal.
O verbo descreve ações, estados ou fenômenos.|A linguagem explica elementos do próprio código.`);
examples(L,'Literatura','Construção narrativa','Qual elemento está em primeiro plano?', ['Narrador-personagem','Tempo retrospectivo','Espaço narrativo','Discurso direto','Discurso indireto'],`
Eu escondi a carta e acompanhei, em silêncio, a busca dos meus irmãos.|Quem conta participa da ação.
Ao ouvir a canção, voltou na memória à primeira viagem da infância.|O relato retorna a um momento anterior.
A sala estreita tinha duas janelas voltadas para o pátio e uma mesa ao centro.|O trecho caracteriza o lugar.
Ela abriu a porta e disse: “Volto amanhã”.|A fala é reproduzida diretamente.
O porteiro explicou que a reunião acabaria cedo.|A fala é incorporada ao relato do narrador.`);
examples(L,'Inglês','Leitura de avisos','Qual é a finalidade do aviso?', ['Indicar desvio','Solicitar silêncio','Informar prazo','Proibir entrada','Oferecer gratuidade'],`
Road closed. Follow the signs to the other entrance.|As placas conduzem a uma entrada alternativa.
Quiet, please. Students are taking an exam.|O pedido de silêncio está associado à prova.
Applications must arrive by Friday.|Friday é o limite para enviar a candidatura.
Staff only beyond this point.|A passagem é restrita à equipe.
Admission is free for visitors under twelve.|O aviso dispensa o pagamento para menores de doze anos.`);
examples(L,'Arte','Linguagens artísticas','Que recurso organiza a obra descrita?', ['Colagem','Perspectiva linear','Contraste cromático','Repetição rítmica','Espaço negativo'],`
Recortes de fotografias e bilhetes são fixados no mesmo suporte.|Fragmentos de diferentes materiais compõem a imagem.
As linhas das ruas convergem para um ponto no horizonte.|O ponto de fuga organiza a profundidade.
O cartaz opõe uma área laranja intensa a um fundo azul.|Cores contrastantes destacam a figura.
O painel alterna círculos e barras em intervalos regulares.|A recorrência cria ritmo visual.
O contorno de uma ave aparece no vazio entre duas árvores desenhadas.|A área vazia entre as formas define outra figura.`);
examples(L,'Português','Leitura e sentido','Que efeito de sentido o trecho exemplifica?', ['Ironia','Ambiguidade','Eufemismo','Onomatopeia','Gradação'],`
Depois de esperar três horas, ela comentou: “Que atendimento rápido!”|O contexto inverte o elogio aparente.
Vi a vizinha com o binóculo. Quem estava com o objeto?|A construção admite duas interpretações.
Ao comunicar a morte, a carta dizia que o avô havia partido.|A expressão suaviza uma notícia dolorosa.
O tic-tac do relógio dominava a sala vazia.|A grafia imita um som.
Primeiro sussurrou, depois falou, por fim gritou.|A sequência aumenta progressivamente a intensidade.`);
examples(H,'História','Fontes históricas','Que tipo de fonte está em destaque?', ['Oral','Material','Iconográfica','Escrita administrativa','Cartográfica'],`
Uma pesquisadora grava as lembranças dos antigos trabalhadores da estação.|O registro é produzido por depoimento.
Fragmentos de ferramentas são analisados em uma escavação.|Objetos preservados informam sobre práticas.
Uma gravura de feira é examinada para identificar representações dos vendedores.|O testemunho principal é uma representação visual.
Um livro de arrecadação revela os impostos cobrados em um porto.|Trata-se de registro escrito de gestão.
Um mapa antigo permite comparar as diferentes fronteiras atribuídas à vila.|A representação espacial constitui a fonte.`);
examples(H,'História','Trabalho e produção','Que processo aparece na descrição?', ['Divisão do trabalho','Mecanização','Trabalho assalariado','Produção artesanal integral','Organização sindical'],`
Cada operário executava apenas uma etapa da montagem.|As tarefas são distribuídas em etapas especializadas.
Teares movidos por motores passaram a executar movimentos antes manuais.|Máquinas assumem operações produtivas.
Em troca das horas contratadas, o trabalhador recebia pagamento periódico.|A remuneração assume a forma de salário.
Uma artesã desenhava, moldava, queimava e vendia sozinha cada vaso.|Uma pessoa domina toda a sequência de produção.
Trabalhadores formaram uma associação para negociar jornadas com os empregadores.|A negociação coletiva caracteriza a organização sindical.`);
examples(H,'História','Cidadania','Que princípio ou prática política está ilustrado?', ['Sufrágio','Separação de poderes','Liberdade de imprensa','Participação direta','Igualdade jurídica'],`
Uma reforma amplia o grupo de pessoas autorizadas a votar.|Trata-se do direito ao voto.
As funções de legislar, executar e julgar são distribuídas entre instituições.|A distribuição limita a concentração de poder.
Jornais podem criticar governantes e divulgar investigações sem censura prévia.|A circulação de informação crítica expressa essa liberdade.
Eleitores decidem por voto uma questão específica submetida a referendo.|A decisão é tomada diretamente pela população votante.
A constituição determina a aplicação da mesma lei independentemente da origem familiar.|A origem deixa de definir privilégios legais.`);
examples(H,'Geografia','População','Que processo demográfico está descrito?', ['Êxodo rural','Migração pendular','Imigração internacional','Envelhecimento demográfico','Crescimento vegetativo positivo'],`
Famílias deixam permanentemente o campo para morar na capital.|A mudança residencial ocorre do campo para a cidade.
Todos os dias há deslocamento ao município vizinho para trabalhar e retorno à noite.|A mobilidade é cotidiana e recorrente.
Uma pessoa se estabelece no Brasil após sair de outro país. Considere a perspectiva brasileira.|Na área de chegada ocorre imigração.
A fração da população com 65 anos ou mais aumenta ao longo das décadas.|Há aumento relativo das idades mais avançadas.
Em certo ano ocorreram mais nascimentos que mortes no município.|A diferença entre nascimentos e óbitos é positiva.`);
examples(H,'Geografia','Urbanização','Qual conceito descreve a situação?', ['Conurbação','Segregação socioespacial','Verticalização','Impermeabilização','Ilha de calor'],`
As manchas urbanas de dois municípios cresceram até formar um tecido contínuo.|Áreas edificadas antes separadas se uniram.
Bairros de diferentes rendas apresentam forte separação territorial e acesso desigual a serviços.|A desigualdade social se expressa no espaço.
Em uma avenida, sobrados foram substituídos por edifícios de quinze pavimentos.|O crescimento ocorre em altura.
A cobertura de solo por asfalto reduz a infiltração da chuva.|A superfície dificulta a entrada de água no solo.
À noite, o centro denso permanece mais quente que a zona rural ao redor.|O diferencial térmico urbano caracteriza esse fenômeno.`);
examples(H,'Geografia','Cartografia','Qual elemento cartográfico resolve o problema?', ['Escala','Legenda','Orientação','Coordenadas geográficas','Curvas de nível'],`
É preciso converter três centímetros do mapa em distância real.|A escala relaciona as duas distâncias.
O leitor precisa descobrir o significado das cores usadas para as lavouras.|A legenda associa símbolos aos significados.
Um visitante quer saber para que lado fica o norte na planta.|A orientação indica as direções.
Uma embarcação comunica sua posição em latitude e longitude.|O par angular localiza pontos da superfície.
O mapa apresenta linhas que unem pontos de mesma altitude.|Essas linhas representam o relevo.`);
examples(H,'Sociologia','Cultura e sociedade','Qual conceito auxilia a interpretar o caso?', ['Socialização','Etnocentrismo','Relativização cultural','Mobilidade social','Divisão social do trabalho'],`
Crianças aprendem formas de cumprimento convivendo com familiares e colegas.|Normas sociais são aprendidas na convivência.
Um viajante julga todos os costumes alheios inferiores aos de sua sociedade.|Seu próprio grupo é tomado como medida universal.
A pesquisadora busca compreender uma cerimônia a partir dos significados atribuídos pelos participantes.|O costume é interpretado em seu contexto.
Uma pessoa passa a ocupar posição de classe diferente da de sua família de origem.|Há mudança de posição na estrutura social.
Diferentes profissões assumem funções complementares no atendimento de uma comunidade.|As tarefas se distribuem entre grupos profissionais.`);
examples(H,'Filosofia','Argumentação','Que procedimento é empregado?', ['Dedução','Indução','Contraexemplo','Definição','Analogia'],`
Todos os metais deste conjunto conduzem eletricidade. Esta peça é um metal do conjunto. Logo, ela conduz.|A conclusão decorre das premissas.
Após observar muitas amostras de uma região, o pesquisador propõe uma generalização para ela.|Parte-se de casos examinados para uma hipótese geral.
À afirmação de que todos os números primos são ímpares, apresenta-se o número dois.|Um caso derruba a afirmação universal.
Para a discussão, o grupo estabelece o sentido preciso da palavra justiça.|O procedimento delimita o conceito.
O interlocutor compara o aprendizado de um idioma ao treino de um instrumento para explicar o papel da prática.|A explicação recorre a uma semelhança entre domínios.`);
examples(H,'Geografia','Paisagem e ambiente','Qual dinâmica está presente?', ['Erosão','Assoreamento','Intemperismo','Infiltração','Evapotranspiração'],`
A chuva remove partículas do solo exposto de uma encosta.|Há retirada e transporte de material.
O acúmulo de sedimentos torna o leito de um rio mais raso.|Os sedimentos se depositam no canal.
Uma rocha se altera no próprio local por ação da água e da variação de temperatura.|A alteração ocorre sem exigir transporte.
Após uma chuva, parte da água penetra nos poros do solo.|A água atravessa a superfície do terreno.
Uma equipe estima em conjunto a água evaporada do solo e a liberada pelas plantas.|A medida reúne evaporação e transpiração.`);
function numberItem(area,subject,topic,text,answer,step,unit,solution){
 const fmt=x=>Number(x.toFixed(3)).toLocaleString('pt-BR')+' '+unit;
 const offsets=[0,1,-1,2,3];
 add(area,subject,topic,text,offsets.map(d=>fmt(answer+d*step)),0,solution,text,fmt(answer));
}
for(let i=1;i<=5;i++){
 const math=(...args)=>numberItem(M,'Matemática',...args);
 const nature=(...args)=>numberItem(N,...args);
 const price=80+20*i,side=i+3,n=10+i*2;
 math('Porcentagem','Um material custa R$ '+price+' e recebe desconto de 15%. Qual é o preço final?',price*.85,2,'reais','Multiplique o preço inicial por 0,85.');
 math('Geometria plana','Uma horta retangular mede '+side+' m por '+(side+3)+' m. Qual é sua área?',side*(side+3),side,'m²','A área é o produto das medidas dos lados.');
 math('Média','Três turmas arrecadaram '+n+', '+(n+2)+' e '+(n+7)+' livros. Qual a média por turma?',n+3,1,'livros','Some as três quantidades e divida por 3.');
 math('Função afim','Um serviço cobra R$ 8 fixos e R$ 3 por quilômetro. Quanto custa uma viagem de '+n+' km?',8+3*n,3,'reais','Some a taxa fixa a três vezes a distância.');
 math('Escala','Em uma planta na escala 1:200, um corredor mede '+side+' cm. Qual o comprimento real em metros?',side*2,2,'m','Cada centímetro representa 200 cm, ou 2 m.');
 math('Probabilidade','Uma caixa contém '+i+' peças verdes e '+(10-i)+' azuis, idênticas ao toque. Qual a probabilidade percentual de sortear uma verde?',10*i,5,'%','Divida a quantidade de peças verdes pelo total de dez e multiplique por 100.');
 math('Progressão aritmética','Uma arquibancada tem 12 lugares na primeira fileira e dois a mais em cada fileira seguinte. Quantos lugares há na fileira '+(i+4)+'?',12+2*(i+3),2,'lugares','Partindo de 12, some 2 para cada fileira após a primeira.');
 math('Volume','Um reservatório retangular tem base de 2 m por 3 m e altura útil de '+side+' m. Quantos litros cabem nele?',6000*side,1000,'L','Multiplique as três dimensões e converta cada metro cúbico em mil litros.');
 math('Razão e proporção','Quatro impressoras iguais produzem 240 folhas em uma hora. Quantas folhas produzem '+(i+4)+' impressoras no mesmo tempo?',60*(i+4),60,'folhas','Cada impressora produz 60 folhas por hora.');
 nature('Física','Velocidade média','Uma ciclista percorre '+(3*n)+' km em 3 horas. Qual é a velocidade média no percurso?',n,1,'km/h','Divida a distância total pelas três horas.');
 nature('Física','Energia elétrica','Um equipamento de 200 W funciona durante '+(i+2)+' horas. Qual a energia consumida em kWh?',.2*(i+2),.1,'kWh','Converta 200 W para 0,2 kW e multiplique pelo tempo.');
 nature('Física','Força resultante','Um carrinho de massa '+side+' kg tem aceleração de 3 m/s². Qual o módulo da força resultante?',3*side,3,'N','Pela segunda lei de Newton, F = m × a.');
 nature('Química','Concentração','Uma solução contém '+(5*n)+' g de soluto em 5 L de solução. Qual sua concentração em massa?',n,2,'g/L','Divida a massa do soluto pelo volume da solução.');
 nature('Química','Quantidade de matéria','Uma amostra contém '+(18*side)+' g de água. Considere massa molar de 18 g/mol. Quantos mols há na amostra?',side,1,'mol','A quantidade de matéria é a massa dividida pela massa molar.');
 nature('Química','Densidade','Um material ocupa 20 cm³ e tem massa de '+(20*side)+' g. Qual é sua densidade?',side,1,'g/cm³','Divida massa por volume.');
 nature('Biologia','Ecologia de populações','Em uma reserva de 4 km² foram contados '+(4*n)+' indivíduos de uma espécie. Qual é a densidade populacional média?',n,2,'indivíduos/km²','O número de indivíduos é dividido pela área.');
 nature('Biologia','Fluxo de energia','Produtores armazenam '+(n*1000)+' kJ. Admitindo transferência de 10% ao próximo nível trófico, quanta energia chega aos consumidores primários?',n*100,100,'kJ','Calcule um décimo da energia armazenada pelos produtores.');
 nature('Biologia','Mitose','Uma cultura começa com '+side+' células. Se todas passarem por duas mitoses sucessivas e nenhuma morrer, quantas células haverá?',4*side,side,'células','Cada divisão duplica o total. Duas divisões multiplicam o total inicial por quatro.');
}
