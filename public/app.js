const $=s=>document.querySelector(s), panel=$('#panel'), modes=['Início','Listas','Simulados','Flashcards','Posts','Calendário'];
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,v)=>JSON.parse(localStorage.getItem(k)||JSON.stringify(v)),save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const old=[...initial,...read('ca1extra',[])], history=read('ca1results',{}),due=read('ca1due',{}), rec=read('ca2rec',{}),personal=read('ca2cards',[]);
let records=read('ca2records',[]),shared=location.protocol!=='file:',ready=!shared,page='Início',run=null,deck=null,month=new Date().toLocaleDateString('sv-SE').slice(0,7),choice=-1;
function baseRows(){return [...exam.map(([n,...q])=>({id:'u'+n,q,source:'UTFPR · Verão 2027 · questão '+n})),...practice,...originalRows,...old.map((q,i)=>({id:String(i),q,source:'Acervo do cursinho'})),...records.filter(r=>r.type==='questao').map(r=>({id:r.id,q:r.data,source:'Cadastro da equipe'}))]}
function allRows(){
 const overrides=new Map(records.filter(r=>r.type==='revision').map(r=>[r.id.slice(4),r]));
 return baseRows().map(row=>({...row,q:overrides.get(row.id)?.data??row.q,version:overrides.get(row.id)?.version??''}));
}
function allCards(){
 return [...allRows().flatMap(({id,q})=>[[q[6],q[7]],...(q[8]||[])].map(([f,b],i)=>({id:i?id+'-card-'+i:id,question:id,s:q[0],t:q[1],f,b})).filter(c=>c.f&&c.b)),...personal];
}
function stateId(kind,id){return 'visibility:'+kind+':'+id}
function removed(kind,id){return records.find(r=>r.id===stateId(kind,id))?.data===true}
function rows(){return allRows().filter(r=>!removed('questao',r.id))}
function cards(){return allCards().filter(c=>!removed('cartao',c.id)&&(!c.question||!removed('questao',c.question)))}
function posts(){return allPosts().filter(r=>!removed('post',r.id))}
function activeIds(ids){const available=new Set(rows().map(r=>r.id));return ids.filter(id=>available.has(id))}
function availableModels(){return Object.keys(modelMap()).filter(k=>!removed('simulado',k)&&activeIds(modelMap()[k][1]).length===modelMap()[k][1].length&&(!k.startsWith('ENEM')||!removed('simulado','ENEM')))}
function inventory(){
 const groups=[
 ['questao','Questões',allRows().filter(r=>!shared||!/^\d+$/.test(r.id)||+r.id<initial.length).map(r=>[r.id,r.q[2]])],
 ['cartao','Flashcards',allCards().filter(c=>c.question&&(!shared||!/^\d+$/.test(c.question)||+c.question<initial.length)).map(c=>[c.id,c.f])],
 ['post','Posts',allPosts().map(r=>[r.id,r.data[1]])],
 ['simulado','Simulados',Object.entries(modelMap()).map(([k,v])=>[k,v[0]])]];
 return '<details id="manage"><summary>Excluir ou restaurar conteúdo</summary><p>Excluir uma questão também retira seus cartões da revisão e a questão dos simulados.</p>'+groups.map(([kind,label,items])=>'<details data-group="'+kind+'"><summary>'+label+'</summary>'+items.map(([id,title])=>'<p>'+esc(title)+' <button type="button" data-kind="'+kind+'" data-item="'+esc(id)+'">'+(removed(kind,id)?'Restaurar':'Excluir')+'</button></p>').join('')+'</details>').join('')+'</details>';
}
async function changeVisibility(button){
 const kind=button.dataset.kind,target=button.dataset.item,id=stateId(kind,target),prev=records.find(r=>r.id===id);
 const hide=!prev?.data;
 if(hide&&!confirm('Excluir este item do acervo? '+(kind==='questao'?'Seus cartões também sairão da revisão. ':'')+'Você poderá restaurá-lo depois.'))return;
 button.disabled=true;
 const row={id,type:'visibility',data:hide,version:newId(),base:prev?.version||''};
 try{
  if(shared){if(!ready)throw Error('Recarregue a página para atualizar o acervo.');const res=await fetch('/api/records',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row)});
  if(!res.ok)throw Error(res.status===403?'Entre com uma conta autorizada.':res.status===409?'O item foi alterado. Recarregue a página.':'Falha ao salvar a alteração.')}
  const next=records.filter(r=>r.id!==id).concat(row);if(!shared)save('ca2records',next);records=next;team();$('#manage').open=true;document.querySelector('[data-group="'+kind+'"]').open=true;
 }catch(err){button.disabled=false;alert(err.message)}
}
const btn=(label,act,cls='')=>'<button data-act="'+act+'" class="'+cls+'">'+label+'</button>';
const input=(label,name,type='text',value='')=>'<label>'+label+'<input required name="'+name+'" type="'+type+'" value="'+esc(value)+'"></label>';
const area=(label,name)=>'<label>'+label+'<textarea required name="'+name+'"></textarea></label>';
const options=xs=>xs.map(x=>'<option>'+esc(x)+'</option>').join('');
const picker=(label,name,xs)=>'<label>'+label+'<select name="'+name+'">'+options(xs)+'</select></label>';
const note=x=>'<p class="note">'+x+'</p>';
function recentPosts(){
 const recent=posts().slice(0,3);
 if(!recent.length)return '';
 const items=recent.map(({id,data:[category,title,body]})=>{
  const text=body.replace(imageToken,' ').replace(/\s+/g,' ').trim();
  const excerpt=text.length>135?text.slice(0,132).trimEnd()+'…':text;
  return '<button class="recent-post" data-read-post="'+esc(id)+'"><small>'+esc(category)+'</small><strong>'+esc(title)+'</strong><span>'+esc(excerpt)+'</span></button>';
 });
 return '<section class="recent"><div class="recent-heading"><h2>Posts recentes</h2><button data-page="Posts">Ver todos os posts</button></div>'+items.join('')+'</section>';
}
function setPage(x){if(run?.endAt&&!run.done){persistExam();run=null}if(run&&!run.done&&x!==page&&!confirm('Sair da atividade atual? As respostas já registradas serão mantidas.'))return;page=x;run=null;deck=null;choice=-1;render()}
function render(){
$('nav').innerHTML=modes.map(n=>'<button data-page="'+n+'" class="'+(n===page?'on':'')+'">'+n+'</button>').join('');
$('#side').innerHTML='<h3>Meu caderno</h3><p><b>'+Object.keys(history).length+'</b>questões respondidas</p><hr><p><b>'+cards().filter(c=>rec[c.id]).length+'</b>cartões recomendados</p><small>Seu progresso fica neste navegador.</small>';
const ig=records.filter(r=>r.type==='instagram').at(-1);$('#social').innerHTML=ig?'<a href="https://www.instagram.com/'+encodeURIComponent(ig.data)+'/">Instagram do cursinho</a>':'';
if(run){renderRun();return}if(deck){renderDeck();return}
if(page==='Início'){panel.innerHTML='<h2>Por onde começar?</h2><div class="tiles">'+[['Listas','Escolha a matéria e o tema.'],['Simulados','Treine com o tempo marcado.'],['Flashcards','Revise os conceitos da prova.']].map(([n,d])=>'<button class="tile" data-page="'+n+'"><strong>'+n+'</strong><span>'+d+'</span></button>').join('')+'</div><h3 style="margin-top:26px">Vestibular UTFPR · Verão 2027</h3><p>O acervo inicial reúne seis questões da prova de 22 de novembro de 2026. A numeração original acompanha cada atividade.</p>'+(availableModels().includes('Vestibular UTFPR')?btn('Iniciar simulado UTFPR · 40 questões','utf','primary'):'')+recentPosts();return}
if(page==='Listas'||page==='Flashcards'){let flash=page==='Flashcards',data=flash?cards():rows().map(x=>({s:x.q[0],t:x.q[1]}));panel.innerHTML='<h2>'+(flash?'Revisar flashcards':'Montar lista de questões')+'</h2><form id="filterForm"><div class="fields">'+picker('Matéria','s',['Todas',...new Set(data.map(x=>x.s))])+picker('Tema','t',['Todos',...new Set(data.map(x=>x.t))])+input('Quantidade','n','number',5)+'</div>'+picker('Seleção','set',flash?['Revisão do dia','É recomendado rever','Todos os cartões']:['Todas as questões','Somente novas'])+'<button class="primary">'+(flash?'Começar revisão':'Iniciar lista')+'</button></form><div id="message"></div>'+(flash?'<details><summary>Criar meu flashcard</summary><form id="newCard">'+cardFields()+'<button>Salvar cartão pessoal</button></form></details>':'');if(!flash){const n=rows().filter(r=>history[r.id]===false).length;panel.insertAdjacentHTML('beforeend','<h3>Caderno de erros</h3><p>'+n+' questões para refazer.</p>'+(n?btn('Refazer questões','retryErrors'):''))}$('[name=n]').min=1;return}
if(page==='Simulados'){const saved=read(draftKey,null);if(saved&&!saved.done){panel.innerHTML='<h2>Simulado em andamento</h2><p>'+esc(saved.title)+'</p>'+btn('Retomar simulado','resume','primary');return}if(!availableModels().length){panel.innerHTML='<h2>Simulados</h2><p>Nenhum simulado disponível no momento.</p>';return}panel.innerHTML='<h2>Simulados prontos</h2><p>Escolha a prova. A contagem regressiva começa ao iniciar e a sessão encerra quando o tempo acaba.</p><form id="sim">'+'<label>Prova<select name="model">'+availableModels().map(k=>'<option value="'+esc(k)+'">'+esc(modelMap()[k][0])+'</option>').join('')+'</select></label>'+'<label>Idioma da prova (questões de língua estrangeira)<select name="language"><option value="ingles">Inglês</option><option value="espanhol">Espanhol</option></select></label><p id="description"></p><button class="primary">Começar simulado</button></form>';describe();return}
if(page==='Posts'){panel.innerHTML='<h2>Posts e dicas</h2>'+posts().map(({data,id})=>'<details data-post-view="'+esc(id)+'"><summary>'+esc(data[1])+'</summary><small>'+esc(data[0])+'</small><p style="white-space:pre-line">'+illustrated(data[2])+'</p></details>').join('');return}
if(page==='Calendário'){calendar();return}
enterTeam()}
const byArea=area=>practice.filter(x=>x.area===area).map(x=>x.id);
const bySubject=(name,n)=>practice.filter(x=>x.q[0]===name).slice(0,n).map(x=>x.id);
const format={
 'ENEM · 1º dia':[330,'45 de Linguagens e 45 de Ciências Humanas. O tempo inclui a redação, que pode ser feita à parte.'],
 'ENEM · 2º dia':[300,'45 de Ciências da Natureza e 45 de Matemática.'],
 'Vestibular UTFPR':[240,'40 questões objetivas. Seleção do acervo com seis questões originais da UTFPR e exercícios autorais.'],
 'Vestibular UTFPR · 60 questões':[300,'60 questões objetivas da edição selecionada. Duração de 5 horas.'],
 'Vestibular tradicional':[300,'60 questões objetivas das quatro áreas.']
};
const models={
 'ENEM · 1º dia':['ENEM · 1º dia',[...byArea(L),...byArea(H)]],
 'ENEM · 2º dia':['ENEM · 2º dia',[...byArea(N),...byArea(M)]],
 'Vestibular UTFPR':['Vestibular UTFPR',[...bySubject('Literatura',2),...bySubject('Português',6),...bySubject('Inglês',4),'u14',...bySubject('História',1),...bySubject('Geografia',2),'u18',...bySubject('Sociologia',1),'u21',...bySubject('Biologia',3),'u23',...bySubject('Química',5),'u29',...bySubject('Matemática',5),'u38',...bySubject('Física',5)]],
 'Vestibular tradicional':['Vestibular tradicional',[L,H,N,M].flatMap(area=>byArea(area).filter((_,i)=>i%3===0))]
};
function describe(){let key=$('[name=model]').value,m=modelMap()[key];const isOriginal=!!officialModels[key];key=modelType(key);$('#description').textContent=m[1].length+' questões · '+Math.floor(format[key][0]/60)+'h'+(format[key][0]%60||'')+'. '+(isOriginal?'Enunciados e figuras da prova original, questão por questão.':format[key][1])}
function start(ids,title,minutes,language='ingles'){if(minutes&&read(draftKey,null)?.done===false){restoreExam();return}ids=activeIds(ids);if(!ids.length)return;const now=Date.now();run={ids,title,language,i:0,answers:[],start:now,since:now,endAt:minutes?now+minutes*60000:0,done:false};if(minutes){const bank=new Map(rows().map(r=>[r.id,r]));Object.assign(run,{items:ids.map(id=>{const item=bank.get(id);if(!item?.q?.[10])return item;const variant=item.q[10][language];if(!variant)throw Error('A versão '+language+' não está cadastrada para '+id+'.');const q=[...item.q];q[2]=variant.prompt;q[3]=variant.choices;q[4]=variant.key;q[5]=variant.explanation||q[5];q.length=10;return {...item,q}}),picks:{},flags:{},times:{}});persistExam()}choice=-1;render()}
const clock=ms=>{let s=Math.floor(ms/1000);return Math.floor(s/60)+'min '+String(s%60).padStart(2,'0')+'s'};
function renderRun(){let r=run;if(r.endAt&&!r.done){examView();return}if(r.done){let groups={};for(let a of r.answers){if(a.q[4]<0)continue;let g=groups[a.q[0]]??=[0,0];g[0]+=Number(a.ok);g[1]++}
panel.innerHTML='<h2>Resultado · '+esc(r.title)+'</h2><p>'+r.answers.filter(a=>a.ok).length+' acertos · '+r.answers.filter(a=>a.opt!=null&&a.ok===false).length+' erros · '+(r.ids.length-r.answers.filter(a=>a.opt!=null).length)+' em branco · '+clock(r.end-r.start)+'</p><h3>Acertos por matéria</h3>'+Object.entries(groups).map(([s,[a,n]])=>'<p>'+esc(s)+' · '+a+' de '+n+(a/n<.6?' · Revisão recomendada':'')+'<progress value="'+a+'" max="'+n+'"></progress></p>').join('')+'<h3>Resoluções comentadas</h3>'+r.answers.map((a,i)=>'<details><summary>'+Number(i+1)+'. '+esc(a.q[1])+' · '+(a.q[4]<0?'Anulada':a.opt==null?'Em branco':a.ok?'Acerto':'Erro')+' · '+clock(a.time)+'</summary><p>'+illustrated(a.q[2])+'</p><p>Sua resposta: '+(a.opt==null?'Em branco':illustrated(a.q[3][a.opt]))+'<br>Gabarito: '+(a.q[4]<0?'Anulada':illustrated(a.q[3][a.q[4]]))+'</p><p>'+mathText(a.q[5])+'</p></details>').join('')+'<button data-page="Início">Página inicial</button>';return}
let item=rows().find(x=>x.id===r.ids[r.i]),q=item.q,answered=r.answers.length>r.i;
panel.innerHTML='<small>'+esc(r.title)+' · '+(r.i+1)+' de '+r.ids.length+' · <span id="timer"></span></small><progress value="'+r.answers.length+'" max="'+r.ids.length+'"></progress><p><small>'+(item.area?esc(item.area)+' · ':'')+esc(item.source)+' · '+esc(q[0])+' / '+esc(q[1])+'</small></p><h2>'+illustrated(q[2])+'</h2>'+q[3].map((x,i)=>'<button class="choice" data-index="'+i+'" aria-pressed="'+(choice===i)+'" '+(answered?'disabled':'')+'><b>'+String.fromCharCode(65+i)+'</b><span>'+illustrated(x)+'</span></button>').join('')+(answered?note((q[4]<0?'Anulada. ':r.answers[r.i].ok?'Acerto. ':'Resposta correta: '+illustrated(q[3][q[4]])+'. ')+mathText(q[5]))+btn(r.i+1===r.ids.length?'Ver resultado':'Próxima questão','next','primary'):'<button data-act="answer" class="primary" '+(choice<0?'disabled':'')+'>Confirmar resposta</button>')+reportControl(item.id);tick()}
function expired(){if(!run||run.done||!run.endAt||Date.now()<run.endAt)return false;finishExam(run.endAt);return true}
function tick(){if(expired()||!$('#timer')||!run)return;let seconds=Math.max(0,Math.ceil((run.endAt-Date.now())/1000));$('#timer').textContent=run.endAt?'Restam '+[Math.floor(seconds/3600),Math.floor(seconds/60)%60,seconds%60].map(n=>String(n).padStart(2,'0')).join(':'):clock(Date.now()-run.start)+' total';}setInterval(tick,500);
function renderDeck(){if(!deck.items.length){panel.innerHTML='<h2>Revisão concluída</h2>'+btn('Voltar aos flashcards','closeDeck');return}let c=deck.items[0];panel.innerHTML='<small>'+esc(c.s)+' · '+esc(c.t)+' · '+deck.items.length+' restante(s)</small><h2>'+illustrated(c.f)+'</h2>'+(deck.flip?note(illustrated(c.b))+'<div class="actions">'+['De novo · 1 min','Difícil · 1 dia','Bom · 3 dias','Fácil · 7 dias'].map((x,i)=>btn(x,'rate'+i)).join('')+'</div>':btn('Revelar resposta','flip','primary'))}
function calendar(){let [y,m]=month.split('-').map(Number),events=[['2026-11-22','Prova','Vestibular UTFPR · Verão 2027'],...records.filter(r=>r.type==='evento').map(r=>r.data),...customExams().filter(r=>r.data[3]&&availableModels().includes(r.id)).map(r=>[r.data[3],'Simulado',r.data[0],r.id])].filter(x=>x[0].startsWith(month)).sort((a,b)=>a[0].localeCompare(b[0]));panel.innerHTML='<h2>Calendário do cursinho</h2><label>Mês <input id="month" type="month" value="'+month+'"></label><div class="calendar">'+['D','S','T','Q','Q','S','S'].map(d=>'<span>'+d+'</span>').join('')+'<span></span>'.repeat(new Date(y,m-1,1).getDay())+Array.from({length:new Date(y,m,0).getDate()},(_,i)=>'<span class="'+(events.some(x=>+x[0].slice(-2)===i+1)?'marked':'')+'">'+(i+1)+'</span>').join('')+'</div><h3>Datas do mês</h3>'+(events.map(([day,k,t,key])=>'<p><b>'+day.slice(-2)+' · '+esc(k)+'</b><br>'+esc(t)+(key&&availableModels().includes(key)?' <button data-start-model="'+esc(key)+'">Começar simulado</button>':'')+'</p>').join('')||'<p>Nenhuma data cadastrada para este mês.</p>')}
const cardFields=()=>input('Matéria','s')+input('Tema','t')+area('Frente','front')+area('Verso','back');
function allPosts(){
 const edits=new Map(records.filter(r=>r.type==='postEdit').map(r=>[r.id.slice(5),r]));
 return [...records.filter(r=>r.type==='post').reverse(),{id:'inicial',data:['Dicas de estudo','Como revisar depois do simulado','Abra a resolução de cada erro. Identifique a etapa em que teve dúvida e tente explicar a resposta em voz alta. Na aba Flashcards, escolha “É recomendado rever” e pratique os conceitos relacionados.']}].map(r=>({id:r.id,data:edits.get(r.id)?.data??r.data,base:edits.get(r.id)?.version??''}));
}
function track(kind,group,result){
 if(!shared)return;
 const body=JSON.stringify({id:newId(),kind,group:group.slice(0,160),result});
 async function send(){return fetch('/api/activity',{method:'POST',headers:{'Content-Type':'application/json'},body,keepalive:true})}
 send().then(r=>{if(r.status>=500)return send()}).catch(()=>send().catch(()=>{}));
}
document.addEventListener('toggle',e=>{if(e.target.open&&e.target.id==='metrics')showMetrics();if(e.target.open&&e.target.dataset.postView)track('post',e.target.dataset.postView,'abertura')},true);
function metricChart(title,rows,empty){
 const max=Math.max(1,...rows.map(r=>r.value));
 return '<section class="metric"><h3>'+title+'</h3>'+(rows.length?rows.map(r=>'<p><strong>'+esc(r.name)+'</strong><br>'+esc(r.label)+'<progress aria-label="'+esc(r.name)+'" value="'+r.value+'" max="'+max+'"></progress></p>').join(''):'<p>'+empty+'</p>')+'</section>';
}
async function showMetrics(){
 const target=$('#metricsBody');if(!target)return;target.textContent='Carregando desempenho…';
 try{
 const res=await fetch('/api/metrics',{cache:'no-store'});
 if(!res.ok)throw Error(res.status===403?'Entre com uma conta autorizada da equipe.':'Não foi possível carregar os dados.');
 const data=await res.json(),sum=c=>Object.values(c).reduce((a,b)=>a+b,0);
 function chart(kind,title){
 const flash=kind==='cartao';
 const items=data.filter(x=>x.kind===kind).map(({group,counts})=>{
 const n=sum(counts),v=flash?(counts['De novo']||0)+(counts['Difícil']||0):(counts.erro||0);
 let label=v+' de '+n+(flash?' revisões com dificuldade':' respostas incorretas')+' ('+Math.round(100*v/n)+'%)';
 if(flash)label+=' · '+['De novo','Difícil','Bom','Fácil'].map(k=>k+': '+(counts[k]||0)).join(' · ');
 return {name:group,value:v,label}}).sort((a,b)=>b.value-a.value||a.name.localeCompare(b.name));
 return metricChart(title,items,'Sem atividades registradas nesta categoria.')}
 const views=new Map(data.filter(x=>x.kind==='post').map(x=>[x.group,x.counts.abertura||0]));
 const blog=allPosts().map(r=>({name:r.data[1],value:views.get(r.id)||0,label:(views.get(r.id)||0)+' aberturas'})).sort((a,b)=>b.value-a.value);
 target.innerHTML='<p>Totais acumulados desde a ativação do painel. Cada tentativa conta. As barras comparam os volumes dentro de cada gráfico.</p>'+chart('lista','Erros por matéria · listas')+chart('simulado','Erros por matéria · simulados')+chart('cartao','Dificuldade por matéria · flashcards do acervo')+metricChart('Aberturas por post',blog,'Sem posts cadastrados.');
 }catch(err){target.textContent=err.message}
}

function team(){const form=(title,id,fields)=>'<details><summary>'+title+'</summary><form id="'+id+'">'+fields+'<button>Salvar</button></form></details>';
panel.innerHTML='<h2>Área da equipe</h2>'+teamPasswordControls()+(shared?'<details id="metrics"><summary>Desempenho geral dos alunos</summary><button type="button" data-refresh>Atualizar gráficos</button><div id="metricsBody" aria-live="polite"></div></details>':'')+builder()+(shared?'<details><summary>Sinalizações dos alunos</summary>'+btn('Consultar sinalizações','reports')+'<div id="reportsBody"></div></details>':'')+inventory()+form('Cadastrar questão','questao',questionFields())+form('Publicar post','post',input('Categoria','cat')+input('Título','title')+area('Texto do post','body'))+'<details><summary>Editar posts publicados</summary>'+posts().map(r=>'<p>'+esc(r.data[1])+' <button data-post="'+esc(r.id)+'">Editar post</button></p>').join('')+'</details>'+form('Marcar data no calendário','evento',input('Data','date','date')+picker('Categoria','cat',['Prova','Inscrição','Pagamento de taxa','Simulado','Aulão','Revisão','Outro'])+'<label hidden class="custom-category">Tipo de evento<input name="customCategory" disabled maxlength="120"></label>'+input('Vestibular ou evento','title')+'<label>Vincular simulado<select name="linkedExam"><option value="">Sem vínculo</option>'+availableModels().map(k=>'<option value="'+esc(k)+'">'+esc(modelMap()[k][0])+'</option>').join('')+'</select></label>')+form('Configurar Instagram','instagram',input('Nome do perfil (sem @)','handle'))+'<details id="sheet"><summary>Planilha compartilhada do banco de questões</summary><p>Inclui as questões iniciais e os cadastros, com alternativas, gabarito e resolução.</p>'+searchPanel()+btn('Baixar planilha CSV','csv')+'<div class="scroll"><table><tr><th>Matéria</th><th>Tema</th><th>Questão</th><th>Cartões</th><th>Edição</th></tr>'+rows().map(r=>'<tr data-row="'+esc(r.id)+'"><td>'+esc(r.q[0])+'</td><td>'+esc(r.q[1])+'</td><td>'+esc(r.q[2].replace(/\[prova:[^\]]+\]/g,''))+'</td><td>'+(Number(Boolean(r.q[6]&&r.q[7]))+(r.q[8]?.length||0))+'</td><td><button data-edit="'+esc(r.id)+'" '+(shared&&/^\d+$/.test(r.id)&&Number(r.id)>=initial.length?'disabled title="Cadastro local legado"':'')+'>Editar</button></td></tr>').join('')+'</table></div></details>';remaining($('#buildExam'))}
function questionFields(q=['','','',['','','','',''],0,'','','']){
 const field=(label,name,value,required=true)=>'<label>'+label+'<textarea name="'+name+'" '+(required?'required':'')+'>'+esc(value||'')+'</textarea></label>';
 let letters=['A','B','C','D','E'];
 const languageFields=(code,label)=>{
  const v=q[10]?.[code]||{};
  return '<details><summary>Versão em '+label+' (opcional)</summary>'+field('Enunciado · '+label,'prompt_'+code,v.prompt,false)+letters.map((letter,i)=>field('Alternativa '+letter+' · '+label,code+'_'+letter,v.choices?.[i],false)).join('')+'<label>Gabarito · '+label+'<select name="'+code+'_key"><option value="">Não cadastrado</option>'+letters.map((letter,i)=>'<option value="'+i+'" '+(v.key===i?'selected':'')+'>'+letter+'</option>').join('')+'<option value="-1" '+(v.key===-1?'selected':'')+'>Anulada</option></select></label>'+field('Resolução · '+label,code+'_why',v.explanation,false)+'</details>';
 };
 return field('Instituição (opcional)','institution',q[9]?.[0],false)+field('Ano da prova (opcional)','year',q[9]?.[1],false)+field('Origem (opcional)','origin',q[9]?.[2],false)+field('Matéria','s',q[0])+field('Tema','t',q[1])+field('Enunciado','prompt',q[2])+letters.map((x,i)=>field('Alternativa '+x+(i===4?' (opcional)':''),x,q[3][i],i!==4)).join('')+'<label>Gabarito<select name="key">'+letters.map((x,i)=>'<option value="'+i+'" '+(q[4]===i?'selected':'')+'>'+x+'</option>').join('')+'<option value="Anulada" '+(q[4]===-1?'selected':'')+'>Anulada</option></select></label>'+field('Resolução','why',q[5])+field('Flashcard 1 · frente','front',q[6],false)+field('Flashcard 1 · verso','back',q[7],false)+'<div class="more">'+(q[8]||[]).map(([f,b],i)=>pair(i+2,f,b)).join('')+'</div><button type="button" data-more>Adicionar flashcard</button>'+languageFields('ingles','Inglês')+languageFields('espanhol','Espanhol');
}
function pair(i,f='',b=''){return '<fieldset><legend>Flashcard '+i+'</legend><label>Frente<textarea name="extraFront" required>'+esc(f)+'</textarea></label><label>Verso<textarea name="extraBack" required>'+esc(b)+'</textarea></label></fieldset>'}
function csv(){let lines=[['ID','Fonte','Matéria','Tema','Enunciado','A','B','C','D','E','Gabarito','Resolução','Frente','Verso','Flashcards adicionais (JSON)'],...rows().map(({id,source,q})=>[id,source,...q.slice(0,3),...Array.from({length:5},(_,i)=>q[3][i]||''),(q[4]<0?'Anulada':String.fromCharCode(65+q[4])),...q.slice(5,8),JSON.stringify(q[8]||[])])];let str=lines.map(line=>line.map(x=>'"'+String(x).replace(/^([=+@-])/,"'$1").replaceAll('"','""')+'"').join(';')).join('\r\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+str],{type:'text/csv;charset=utf-8'}));a.download='acervo-cursinho.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
document.oninput=e=>{if(e.target.closest('#searchBank'))filterBank()};
document.onchange=e=>{let el=e.target;if(el.closest('#searchBank'))filterBank();if(el.form?.id==='buildExam')remaining(el.form);if(el.name==='cat'&&el.form?.id==='evento'){const box=el.form.querySelector('.custom-category'),custom=el.form.elements.customCategory;box.hidden=el.value!=='Outro';custom.disabled=box.hidden;custom.required=!box.hidden}if(el.name==='model')describe();if(el.id==='month'&&el.value){month=el.value;calendar()}if(el.name==='s'&&el.closest('#filterForm')){let data=page==='Listas'?rows().map(x=>({s:x.q[0],t:x.q[1]})):cards();$('[name=t]').innerHTML=options(['Todos',...new Set(data.filter(c=>el.value==='Todas'||c.s===el.value).map(c=>c.t))])}};
document.onclick=e=>{let b=e.target.closest('button');if(!b)return;
if(b.dataset.act==='resume')return restoreExam();if(b.dataset.startModel)return launchModel(b.dataset.startModel);
if(b.dataset.act==='reports')return reportsPanel();
if(b.dataset.act==='retryErrors'){const missed=rows().filter(r=>history[r.id]===false);if(missed.length)start(missed.map(r=>r.id),'Caderno de erros');return}
if(run?.endAt&&!run.done){if(expired())return;if(b.dataset.jump!==undefined)return moveExam(+b.dataset.jump);
if(b.dataset.pick!==undefined){run.picks[run.i]=+b.dataset.pick;persistExam();renderRun();return}
if(b.dataset.act==='flag'){run.flags[run.i]=!run.flags[run.i];persistExam();renderRun();return}
if(b.dataset.act==='submitExam'){if(confirm('Entregar a prova com '+(run.ids.length-Object.keys(run.picks).length)+' questões em branco?'))finishExam(Math.min(Date.now(),run.endAt));return}}
if(b.id==='teamExit')return exitTeam();if(b.hasAttribute('data-refresh'))return showMetrics();if(b.dataset.readPost){setPage('Posts');const article=[...panel.querySelectorAll('details[data-post-view]')].find(el=>el.dataset.postView===b.dataset.readPost);if(article){article.open=true;article.querySelector('summary').focus()}return}
if(b.dataset.kind)return changeVisibility(b);
if(b.hasAttribute('data-more')){let box=b.form.querySelector('.more');box.insertAdjacentHTML('beforeend',pair(box.children.length+2));return}
if(b.dataset.post){const post=posts().find(r=>r.id===b.dataset.post);panel.innerHTML='<h2>Editar post</h2><form id="postEdit" data-id="'+esc(post.id)+'" data-version="'+esc(post.base)+'">'+input('Categoria','cat','text',post.data[0])+input('Título','title','text',post.data[1])+'<label>Texto do post<textarea required name="body">'+esc(post.data[2])+'</textarea></label><button>Salvar alterações</button></form><button data-page="Equipe">Cancelar</button>';return}
if(b.dataset.edit){let row=rows().find(r=>r.id===b.dataset.edit);panel.innerHTML='<h2>Editar questão</h2><form id="revision" data-id="'+esc(row.id)+'" data-version="'+esc(row.version)+'">'+questionFields(row.q)+'<button class="primary">Salvar alterações</button></form><button data-page="Equipe">Cancelar</button>';return}
if(b.dataset.page)return setPage(b.dataset.page);if(expired())return;if(b.dataset.index!==undefined){choice=+b.dataset.index;renderRun();return}let a=b.dataset.act;if(!a)return;if(a==='utf')return launchModel('Vestibular UTFPR');if(a==='csv')return csv();if(a==='answer'&&choice>=0&&run.answers.length===run.i){let id=run.ids[run.i],q=rows().find(x=>x.id===id).q,ok=q[4]<0?null:choice===q[4];if(ok!==null){track(page==='Simulados'?'simulado':'lista',q[0],ok?'acerto':'erro');history[id]=ok;save('ca1results',history)}if(ok===false){for(let c of cards().filter(c=>c.question===id||(!c.question&&c.s===q[0]&&c.t===q[1])))rec[c.id]=true;save('ca2rec',rec)}run.answers.push({q,ok,opt:choice,time:Date.now()-run.since})}if(a==='next'){if(++run.i===run.ids.length){run.done=true;run.end=Date.now()}run.since=Date.now();choice=-1}if(a==='flip')deck.flip=true;if(a.startsWith('rate')){let i=+a.slice(-1),c=deck.items.shift();if(c.question)track('cartao',c.s,['De novo','Difícil','Bom','Fácil'][i]);due[c.id]=Date.now()+[60000,86400000,259200000,604800000][i];if(i>0)delete rec[c.id];save('ca1due',due);save('ca2rec',rec);deck.flip=false}if(a==='closeDeck')deck=null;render()};
document.onsubmit=async e=>{e.preventDefault();let f=e.target;if(['teamLogin','teamPassword'].includes(f.id))return teamForm(f);if(f.classList.contains('report'))return sendReport(f);if(Number(f.dataset.uploads)>0)return alert('Aguarde o envio das imagens.');let d=Object.fromEntries(new FormData(f));for(let k in d)d[k]=d[k].trim();if(Object.entries(d).some(([key,x])=>!['E','front','back','institution','year','origin','examDate','linkedExam'].includes(key)&&!x))return alert('Preencha os campos.');let id=f.id;
if(id==='sim')return launchModel(d.model,d.language||'ingles')
if(id==='filterForm'){let match=(s,t)=>(d.s==='Todas'||d.s===s)&&(d.t==='Todos'||d.t===t);if(page==='Listas'){let ids=rows().filter(x=>match(x.q[0],x.q[1])&&(d.set!=='Somente novas'||!(x.id in history))).slice(0,+d.n).map(x=>x.id);if(ids.length)return start(ids,'Lista de questões')}else{let items=cards().filter(c=>match(c.s,c.t)&&(d.set==='Todos os cartões'||(d.set==='É recomendado rever'?rec[c.id]:!(due[c.id]>Date.now())))).slice(0,+d.n);if(items.length){deck={items,flip:false};return render()}}$('#message').textContent='Nenhum item disponível para esta seleção.';return}
if(id==='newCard'){personal.push({id:newId(),s:d.s,t:d.t,f:d.front,b:d.back});save('ca2cards',personal);render();return alert('Cartão salvo.')}
if((id==='questao'||id==='revision')&&d.key==='E'&&!d.E)return alert('Preencha a alternativa E ou selecione outro gabarito.');
if((id==='questao'||id==='revision')&&Boolean(d.front)!==Boolean(d.back))return alert('Preencha a frente e o verso do flashcard.');
let extraPairs=[...f.querySelectorAll('.more fieldset')].map(el=>[el.querySelector('[name=extraFront]').value.trim(),el.querySelector('[name=extraBack]').value.trim()]);
if(extraPairs.some(pair=>pair.some(x=>!x)))return alert('Preencha a frente e o verso de cada cartão.');
let data=(id==='questao'||id==='revision')?[d.s,d.t,d.prompt,[d.A,d.B,d.C,d.D,d.E].filter(Boolean),d.key==='Anulada'?-1:d.key.charCodeAt(0)-65,d.why,d.front,d.back,extraPairs,[d.institution,d.year,d.origin]]:id==='evento'?[d.date,d.cat==='Outro'?d.customCategory:d.cat,d.title,...(d.linkedExam?[d.linkedExam]:[])]:['post','postEdit'].includes(id)?[d.cat,d.title,d.body]:d.handle?.replace(/^@/,'');
if(id==='questao'||id==='revision'){
 const variants={};
 for(const language of ['ingles','espanhol']){
  const prompt=d['prompt_'+language]||'',choices=['A','B','C','D','E'].map(letter=>d[language+'_'+letter]||'').filter(Boolean),rawKey=d[language+'_key'],explanation=d[language+'_why']||'';
  const any=Boolean(prompt||choices.length||rawKey!==''||explanation);
  if(any){
   if(!prompt||choices.length!==5||rawKey===''||!explanation)return alert('Complete enunciado, cinco alternativas, gabarito e resolução das versões em Inglês e Espanhol.');
   variants[language]={prompt,choices,key:Number(rawKey),explanation};
  }
 }
 if(Object.keys(variants).length&&Object.keys(variants).length!==2)return alert('Para uma questão bilíngue, cadastre as versões em Inglês e Espanhol.');
 if(Object.keys(variants).length===2)data.push(variants);
}
if(id==='instagram'&&!/^[\w.]{1,30}$/.test(data))return alert('Informe um nome de perfil válido.');
if(id==='buildExam'){if(!remaining(f))return alert('Complete a distribuição indicada para publicar.');data=[d.title,d.type,[...f.querySelectorAll('input:checked')].sort((a,b)=>Object.keys(quota(d.type)).indexOf(a.dataset.area)-Object.keys(quota(d.type)).indexOf(b.dataset.area)).map(el=>el.value),d.examDate||''];id='prova'}
let row={id:id==='revision'?'rev-'+f.dataset.id:id==='postEdit'?'post-'+f.dataset.id:newId(),type:id,data,base:f.dataset.version||'',version:newId()};let button=f.querySelector('button');button.disabled=true;
try{if(shared){if(!ready)throw Error();let res=await fetch('/api/records',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(row)});if(res.status===409)throw Error('Outra pessoa salvou este conteúdo. Recarregue a página e confira a versão atual.');if(res.status===403)throw Error('Entre com uma conta autorizada pela equipe.');if(!res.ok)throw Error()}records=records.filter(r=>r.id!==row.id);records.push(row);if(!shared)save('ca2records',records);render();alert('Cadastro salvo.')}catch(err){alert(err.message||'Não foi possível salvar. Tente novamente.');button.disabled=false}};
async function init(){if(new URLSearchParams(location.search).has('equipe')){page='Equipe';render()}else if(read(draftKey,null)?.done===false)restoreExam();else render();if(shared)try{let res=await fetch('/api/records');if(!res.ok)throw Error();records=await res.json();ready=true;if(!run&&!deck)render()}catch{panel.insertAdjacentHTML('afterbegin',note('O acervo compartilhado não carregou. Recarregue a página para tentar novamente.'))}}init();
