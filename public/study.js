const draftKey='ca-prova-v1';
function persistExam(){save(draftKey,run)}
function restoreExam(){const saved=read(draftKey,null);if(!saved)return;for(const item of saved.items||[]){if(item.tag&&item.q[2].includes('[prova:')){const current=originalRows.find(row=>row.id===item.id);if(current)item.q=current.q}}page='Simulados';run=saved;choice=-1;render()}
function moveExam(i){
 const now=Date.now();run.times[run.i]=(run.times[run.i]||0)+now-run.since;
 run.i=i;run.since=now;persistExam();renderRun()
}
function finishExam(end){
 const r=run;r.times[r.i]=(r.times[r.i]||0)+Math.max(0,end-r.since);
 r.done=true;r.end=end;r.answers=[];
 const related=cards();
 r.items.forEach(({id,q},i)=>{
  const opt=r.picks[i],ok=q[4]<0?null:opt===q[4];
  if(opt!=null&&ok!==null){history[id]=ok;track('simulado',q[0],ok?'acerto':'erro')}
  if(opt!=null&&ok===false)for(const c of related.filter(c=>c.question===id))rec[c.id]=true;
  r.answers.push({id,q,opt,ok,time:r.times[i]||0})
 });
 save('ca1results',history);save('ca2rec',rec);persistExam();render()
}
function reportControl(id){return shared?'<details><summary>Sinalizar problema</summary><form class="report" data-q="'+esc(id)+'">'+picker('Categoria','reason',['Gabarito','Imagem','Enunciado','Outro'])+'<button>Enviar sinalização</button><small role="status"></small></form></details>':''}
async function sendReport(f){
 const b=f.querySelector('button');b.disabled=true;
 try{const r=await fetch('/api/activity',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:newId(),kind:'problema',group:f.dataset.q,result:f.elements.reason.value})});if(!r.ok)throw Error();f.querySelector('small').textContent=' Sinalização enviada.'}
 catch{f.querySelector('small').textContent=' Falha no envio. Tente novamente.';b.disabled=false}
}
function examView(){
 const r=run,{q,source}=r.items[r.i],blank=r.ids.length-Object.keys(r.picks).length;
 panel.innerHTML='<small>'+esc(r.title)+' · Questão '+(r.i+1)+' de '+r.ids.length+' · <span id="timer"></span></small><p>'+esc(source)+' · '+esc(q[0])+'</p><h2>'+illustrated(q[2])+'</h2>'+q[3].map((v,i)=>'<button class="choice" aria-pressed="'+(r.picks[r.i]===i)+'" data-pick="'+i+'"><b>'+String.fromCharCode(65+i)+'</b><span>'+illustrated(v)+'</span></button>').join('')+'<div class="actions">'+btn(r.flags[r.i]?'Desmarcar revisão':'Marcar para revisar','flag')+(r.i?'<button data-jump="'+(r.i-1)+'">Anterior</button>':'')+(r.i+1<r.ids.length?'<button data-jump="'+(r.i+1)+'">Próxima</button>':'')+'</div><details><summary>Navegar pelas questões · '+blank+' em branco</summary><p>✓ respondida · ★ marcada · ○ em branco</p>'+r.ids.map((_,i)=>'<button data-jump="'+i+'">'+(i+1)+' '+(r.picks[i]!=null?'✓':'○')+(r.flags[i]?' ★':'')+'</button>').join(' ')+'</details>'+reportControl(r.ids[r.i])+btn('Entregar simulado','submitExam','primary');tick()
}
function sheetMeta(r){return [r.q[9]?.[0]||(r.id.startsWith('u')?'UTFPR':''),r.q[9]?.[1]||(r.id.startsWith('u')?'2027':''),r.q[9]?.[2]||r.source]}
function searchPanel(){const data=rows().map(r=>[r.q[0],r.q[1],...sheetMeta(r)]);return '<div id="searchBank"><label>Buscar no enunciado<input type="search"></label><div class="fields">'+['Matéria','Assunto','Instituição','Ano','Origem'].map((label,i)=>picker(label,'bank'+i,['Todos',...new Set(data.map(r=>r[i]).filter(Boolean))])).join('')+'</div></div>'}
function filterBank(){
 const box=$('#searchBank'),filters=[...box.querySelectorAll('select')].map(x=>x.value),term=box.querySelector('input').value.toLocaleLowerCase().trim(),map=new Map(rows().map(r=>[r.id,r]));
 for(const tr of $('#sheet').querySelectorAll('tr[data-row]')){const r=map.get(tr.dataset.row),values=[r.q[0],r.q[1],...sheetMeta(r)];tr.hidden=!r.q[2].toLocaleLowerCase().includes(term)||filters.some((v,i)=>v!=='Todos'&&v!==values[i])}
}
function areaOf(r){return r.area||({Português:L,Literatura:L,Inglês:L,Espanhol:L,Arte:L,História:H,Geografia:H,Filosofia:H,Sociologia:H,Biologia:N,Química:N,Física:N,Matemática:M})[r.q[0]]||'Outras'}
function quota(type){return type.includes('1º')?{[L]:45,[H]:45}:type.includes('2º')?{[N]:45,[M]:45}:{Total:type.includes('UTFPR')?(type.includes('60')?60:40):60}}
function builder(){return '<details><summary>Montar simulado</summary><form id="buildExam">'+input('Nome do simulado','title')+picker('Formato','type',Object.keys(format))+'<label>Data no calendário (opcional)<input type="date" name="examDate"></label><p id="remaining"></p><div style="max-height:340px;overflow:auto">'+rows().filter(r=>!/^\d+$/.test(r.id)||Number(r.id)<initial.length).map(r=>'<label><input style="display:inline;width:auto" type="checkbox" name="item" value="'+esc(r.id)+'" data-area="'+esc(areaOf(r))+'"> '+esc(r.q[0])+' · '+esc(r.q[2].slice(0,100))+'</label>').join('')+'</div><button>Publicar simulado</button></form></details>'}
function remaining(f){const limits=quota(f.elements.type.value),counts={};for(const el of f.querySelectorAll(':checked')){if(el.type!=='checkbox')continue;const key=limits.Total?'Total':el.dataset.area;counts[key]=(counts[key]||0)+1}
 $('#remaining').textContent=Object.keys(limits).map(k=>k+' · '+(counts[k]||0)+' de '+limits[k]).join(' | ');
 return Object.keys({...counts,...limits}).every(k=>counts[k]===limits[k])
}
function customExams(){return records.filter(r=>r.type==='prova')}
function modelMap(){return {...models,...officialModels,...Object.fromEntries(customExams().map(r=>[r.id,[r.data[0],r.data[2]]]))}}
function modelType(key){return customExams().find(r=>r.id===key)?.data[1]||officialTypes[key]||key}
function launchModel(key,language='ingles'){const m=modelMap()[key];if(!m||!availableModels().includes(key))return;page='Simulados';start(m[1],m[0],format[modelType(key)][0],language)}
async function reportsPanel(){
 const box=$('#reportsBody');try{const response=await fetch('/api/metrics',{cache:'no-store'});if(!response.ok)throw Error();const entries=(await response.json()).filter(x=>x.kind==='problema'),bank=allRows();
 box.innerHTML=entries.map(x=>{const r=bank.find(r=>r.id===x.group);return '<p>'+esc(r?.q[2]||x.group)+'<br>'+Object.entries(x.counts).map(([k,v])=>esc(k)+' ('+v+')').join(' · ')+(r?' <button data-edit="'+esc(r.id)+'">Abrir questão</button>':'')+'</p>'}).join('')||'Nenhuma sinalização recebida.'}catch{box.textContent='Entre com uma conta autorizada e tente novamente.'}
}
