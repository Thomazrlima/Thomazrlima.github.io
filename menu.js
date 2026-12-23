const trigger=document.querySelector('#btn-menu'),menu=document.querySelector('#menu-mobile'),overlay=document.querySelector('#overlay-menu');
function closeMenu(){menu.classList.remove('abrir-menu');menu.inert=true;menu.setAttribute('aria-hidden','true');trigger.setAttribute('aria-expanded','false')}
function openMenu(){menu.inert=false;menu.classList.add('abrir-menu');menu.setAttribute('aria-hidden','false');trigger.setAttribute('aria-expanded','true');menu.querySelector('.btn-fechar').focus()}
trigger.addEventListener('click',openMenu);menu.querySelector('.btn-fechar').addEventListener('click',()=>{closeMenu();trigger.focus()});overlay.addEventListener('click',closeMenu);menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('abrir-menu')){closeMenu();trigger.focus()}})
const stages=['Extrair','Validar','Transformar','Carregar','Disponibilizar'],choices=['Transformar','Disponibilizar','Validar','Carregar','Extrair'],options=document.querySelector('#pipeline-options'),slots=[...document.querySelectorAll('#pipeline-slots li')],feedback=document.querySelector('#pipeline-feedback');
let cursor=0;
function reset(){cursor=0;options.replaceChildren();slots.forEach(s=>{s.classList.remove('connected','wrong');s.querySelector('strong').textContent='Conectar etapa'});feedback.textContent='Aguardando as conexões.';feedback.className='';choices.forEach(stage=>{let btn=document.createElement('button');btn.type='button';btn.textContent=stage;btn.addEventListener('click',()=>{if(stage!==stages[cursor]){slots[cursor].classList.add('wrong');feedback.className='wrong';feedback.textContent='Essa etapa ainda não pode ser conectada. Tente outra.';return}slots[cursor].classList.remove('wrong');slots[cursor].classList.add('connected');slots[cursor].querySelector('strong').textContent=stage;btn.disabled=true;cursor++;feedback.className='correct';feedback.textContent=cursor===stages.length?'Pipeline completo! Os dados estão prontos para uso.':cursor+' de '+stages.length+' etapas conectadas.';options.querySelector('button:not(:disabled)')?.focus()});options.append(btn)})}
document.querySelector('#pipeline-reset').addEventListener('click',()=>{reset();options.querySelector('button')?.focus()});reset();

// Cada card funciona como botão de visualização; os links permanecem separados.
document.querySelectorAll('.preview-toggle').forEach(button=>{
 const setPreview=show=>{
  button.classList.toggle('is-preview',show);
  button.setAttribute('aria-pressed',String(show));
  button.setAttribute('aria-label',(show?'Voltar à marca de ':'Mostrar tela de ')+button.dataset.project);
  button.querySelector('.project-preview-hint').textContent=show?'Ver logo':'Ver tela';
 };
 button.addEventListener('click',()=>setPreview(button.getAttribute('aria-pressed')!=='true'));
 button.addEventListener('keydown',event=>{if(event.key==='Escape'){setPreview(false);event.stopPropagation();}});
});
