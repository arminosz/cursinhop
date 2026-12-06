const imageToken=/\[imagem:([a-f0-9-]{36})\|([^\]\n]*)\]/g;
function illustrated(text){
 if(typeof text==='string'&&/\[recorte:\d+\]/.test(text)){
  return text.split(/(\[recorte:\d+\])/).map(part=>{
   const match=part.match(/^\[recorte:(\d+)\]$/);
   return match?'<img class="exam-fragment" src="'+fragmentURL(match[1])+'" alt="'+esc(fragmentLabels[match[1]]||'Figura da questão')+'">':illustrated(part)
  }).join('')
 }
 let output='',end=0;
 for(const m of String(text).matchAll(imageToken)){
  output+=mathText(text.slice(end,m.index))+'<img class="illustration" data-picture="'+m[1]+'" alt="'+esc(m[2]||'Ilustração')+'">';
  end=m.index+m[0].length;
 }
 return output+mathText(text.slice(end));
}
let mediaDatabase;
function openMedia(){
 if(!mediaDatabase)mediaDatabase=new Promise((ok,fail)=>{
  const request=indexedDB.open('caderno-imagens',1);
  request.onupgradeneeded=()=>request.result.createObjectStore('files');
  request.onsuccess=()=>ok(request.result);request.onerror=()=>fail(request.error);
 });return mediaDatabase;
}
async function localMedia(id,blob){
 const db=await openMedia();
 return new Promise((ok,fail)=>{
  const tx=db.transaction('files',blob?'readwrite':'readonly'),store=tx.objectStore('files');
  const req=blob?store.put(blob,id):store.get(id);
  tx.oncomplete=()=>ok(req.result);tx.onerror=()=>fail(tx.error);tx.onabort=()=>fail(tx.error);
 });
}
const urls=new Map();
async function loadPicture(img){
 const id=img.dataset.picture;
 try{if(!urls.has(id)){const blob=await localMedia(id);urls.set(id,blob?URL.createObjectURL(blob):'/media/'+id)}img.src=urls.get(id)}
 catch{if(shared)img.src='/media/'+id}
}
function decorate(root){
 if(!(root instanceof Element))return;
 const find=selector=>[...(root.matches(selector)?[root]:[]),...root.querySelectorAll(selector)];
 for(const img of find('img[data-picture]'))loadPicture(img);
 for(const field of find('textarea')){
  if(!['prompt','A','B','C','D','E','front','back','extraFront','extraBack','body','why'].includes(field.name)||field.dataset.media)continue;
  field.dataset.media='1';
  const box=document.createElement('div');box.className='media-tools';
  box.innerHTML='<label>Adicionar imagem <input type="file" accept="image/png,image/jpeg,image/webp"></label><small role="status"></small><div class="thumbs"></div>';
  field.parentElement.after(box);
  const file=box.querySelector('input'),status=box.querySelector('small'),thumbs=box.querySelector('.thumbs');
  function preview(){thumbs.innerHTML=Array.from(field.value.matchAll(imageToken),m=>'<span>'+illustrated(m[0])+'<button type="button" data-remove="'+m[1]+'">Remover imagem</button></span>').join('')}
  preview();field.addEventListener('input',preview);
  const formula=document.createElement('button'),sample=document.createElement('div');
  formula.type='button';formula.textContent='Inserir fórmula';sample.className='formula-preview';
  box.append(formula,sample);
  const refresh=()=>{const formulas=field.value.match(/\$\$[\s\S]*?\$\$/g)||[];sample.innerHTML=formulas.map(mathText).join(' ')};
  formula.onclick=()=>openFormulaEditor(field);
  field.addEventListener('input',refresh);refresh();
  thumbs.onclick=e=>{const id=e.target.dataset.remove;if(!id)return;field.value=field.value.replace(imageToken,(token,key)=>key===id?'':token).trim();preview()};
  file.onchange=async()=>{
   const selected=file.files[0];if(!selected)return;
   const form=field.form;
   form.dataset.uploads=String(Number(form.dataset.uploads||0)+1);file.disabled=true;
   try{
    if(selected.size>12*1024*1024)throw Error('Escolha uma imagem de até 12 MB.');
    status.textContent='Preparando imagem…';
    const bitmap=await createImageBitmap(selected),scale=Math.min(1,2000/Math.max(bitmap.width,bitmap.height));
    const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
    const blob=await new Promise(ok=>canvas.toBlob(ok,'image/webp',.9));
    if(!blob||blob.type!=='image/webp')throw Error('O navegador não conseguiu converter a imagem.');
    let id=newId();
    if(shared&&form.id!=='newCard'){
     const res=await fetch('/api/media',{method:'POST',headers:{'Content-Type':'image/webp'},body:blob});
     if(!res.ok)throw Error(res.status===403?'Entre com uma conta autorizada para enviar imagens.':'Falha no envio da imagem.');
     id=(await res.json()).id;
    }else{await localMedia(id,blob);urls.set(id,URL.createObjectURL(blob))}
    const description=(prompt('Descrição da imagem para leitores de tela:',selected.name.replace(/\.[^.]+$/,''))||'Ilustração').replace(/[\]\n]/g,' ').slice(0,250);
    field.setRangeText('[imagem:'+id+'|'+description+']',field.selectionStart,field.selectionEnd,'end');
    preview();status.textContent='Imagem adicionada. Salve o formulário.';
   }catch(err){status.textContent=err.message||'Não foi possível adicionar a imagem.'}
   finally{form.dataset.uploads=String(Number(form.dataset.uploads)-1);file.value='';file.disabled=false}
  };
 }
}
new MutationObserver(changes=>{for(const change of changes)for(const node of change.addedNodes)decorate(node)}).observe(document.body,{childList:true,subtree:true});

const formulaSymbols={
 "Operações e relações": {
  "+": "mais",
  "−": "menos",
  "=": "igual",
  "×": "multiplicação",
  "÷": "divisão",
  "±": "mais ou menos",
  "≤": "menor ou igual",
  "≥": "maior ou igual",
  "≠": "diferente",
  "≈": "aproximadamente",
  "∝": "proporcional",
  "(": "abre parêntese",
  ")": "fecha parêntese"
 },
 "Letras gregas": {
  "Δ": "delta maiúsculo",
  "δ": "delta minúsculo",
  "θ": "teta",
  "Θ": "teta maiúsculo",
  "α": "alfa",
  "β": "beta",
  "γ": "gama",
  "λ": "lambda",
  "μ": "mi",
  "π": "pi",
  "ρ": "rô",
  "σ": "sigma",
  "Σ": "sigma maiúsculo",
  "φ": "fi",
  "ω": "ômega",
  "Ω": "ômega maiúsculo"
 },
 "Conjuntos e lógica": {
  "∈": "pertence",
  "∉": "não pertence",
  "⊂": "subconjunto próprio",
  "⊆": "subconjunto ou igual",
  "∪": "união",
  "∩": "interseção",
  "∅": "conjunto vazio",
  "ℕ": "naturais",
  "ℤ": "inteiros",
  "ℚ": "racionais",
  "ℝ": "reais",
  "ℂ": "complexos",
  "∀": "para todo",
  "∃": "existe",
  "⇒": "implica",
  "⇔": "equivalente"
 },
 "Cálculo e operadores": {
  "∑": "somatório",
  "∏": "produtório",
  "∫": "integral",
  "∂": "derivada parcial",
  "∇": "nabla",
  "∞": "infinito",
  "→": "tende a",
  "√": "raiz"
 }
};
function openFormulaEditor(field){
 const start=field.selectionStart,end=field.selectionEnd;
 const dialog=document.createElement('dialog');
 dialog.className='formula-dialog';
 dialog.setAttribute('aria-label','Inserir fórmula');
 dialog.innerHTML='<form><h2>Inserir fórmula</h2><label>Modelo<select></select></label><div class="formula-parts"></div><div class="symbols" aria-label="Símbolos matemáticos"></div><p>Prévia</p><div class="formula-preview" aria-live="polite"></div><div class="actions"><button class="primary">Inserir no texto</button><button type="button" data-cancel>Cancelar</button></div></form>';
 const templates=[
  ['Expressão',['Expressão'],([x])=>x],
  ['Fração',['Numerador','Denominador'],([x,y])=>'\\frac{'+x+'}{'+y+'}'],
  ['Potência',['Base','Expoente'],([x,y])=>'{'+x+'}^{'+y+'}'],
  ['Raiz quadrada',['Valor dentro da raiz'],([x])=>'\\sqrt{'+x+'}'],
  ['Raiz de outro índice',['Índice','Valor dentro da raiz'],([x,y])=>'\\sqrt['+x+']{'+y+'}'],
  ['Índice inferior',['Símbolo','Índice'],([x,y])=>'{'+x+'}_{'+y+'}'],
  ['Somatório',['Limite inferior (ex.: i=1)','Limite superior (ex.: n)','Termo (ex.: i)'],([a,b,t])=>'\\sum\\limits_{'+a+'}^{'+b+'} '+t],
  ['LaTeX avançado',['Código LaTeX'],([x])=>x]
 ];
 const select=dialog.querySelector('select'),parts=dialog.querySelector('.formula-parts'),preview=dialog.querySelector('.formula-preview'),form=dialog.querySelector('form');
 templates.forEach(([name],i)=>select.add(new Option(name,i)));
 const selected=field.value.slice(start,end),saved=new Map();let active,previous=null;
 if(selected.startsWith('$$')&&selected.endsWith('$$'))select.value=String(templates.length-1);
 function values(){return [...parts.querySelectorAll('input')].map(input=>input.value.trim())}
 function code(){return templates[+select.value][2](values().map(value=>+select.value===templates.length-1?value:value.replaceAll('∅','\\emptyset ').replaceAll('∑','\\sum ').replaceAll('∏','\\prod ').replaceAll('×','\\times ').replaceAll('÷','\\div ').replaceAll('√','\\surd ').replaceAll('π','\\pi ').replaceAll('≤','\\le ').replaceAll('≥','\\ge ').replaceAll('≠','\\ne ').replaceAll('±','\\pm ')))}
 function update(){const complete=values().every(Boolean);let valid=false;
  try{preview.innerHTML=katex.renderToString(code(),{output:'mathml',throwOnError:true,trust:false,maxExpand:250});valid=true}catch{preview.textContent='Confira a expressão.'}
  form.querySelector('.primary').disabled=!complete||!valid
 }
 function fields(){
  if(previous!==null)saved.set(previous,values());previous=select.value;
  parts.replaceChildren();templates[+select.value][1].forEach((name,i)=>{
   const label=document.createElement('label'),input=document.createElement('input');label.textContent=name;input.required=true;
   input.value=saved.get(select.value)?.[i]??(i===0?selected.replace(/^\$\$|\$\$$/g,''):'');
   input.onfocus=()=>{active=input};input.oninput=update;label.append(input);parts.append(label)
  });active=parts.querySelector('input');active.focus();update()
 }
 for(const [category,symbols] of Object.entries(formulaSymbols)){
  const group=document.createElement('details'),heading=document.createElement('summary');
  group.open=category==='Operações e relações';heading.textContent=category;group.append(heading);
  for(const [symbol,name] of Object.entries(symbols)){
   const button=document.createElement('button');button.type='button';button.textContent=symbol;
   button.title=name;button.setAttribute('aria-label',name);
   button.onclick=()=>{active.setRangeText(symbol,active.selectionStart,active.selectionEnd,'end');active.focus();update()};
   group.append(button)
  }
  dialog.querySelector('.symbols').append(group)
 }
 select.onchange=fields;
 form.onsubmit=e=>{e.preventDefault();field.setRangeText('$$'+code()+'$$',start,end,'end');field.dispatchEvent(new Event('input',{bubbles:true}));dialog.close()};
 dialog.querySelector('[data-cancel]').onclick=()=>dialog.close();dialog.onclose=()=>{dialog.remove();field.focus()};
 document.body.append(dialog);dialog.showModal();fields()
}
