import {languages,t} from './i18n.js'
import {textDraft,textLanguage} from './text-document.js'
import './text-translation.css'
const token=location.hash.slice(1),parent=window.opener,article=document.getElementById('translation-text'),title=document.getElementById('translation-title'),button=document.getElementById('return-text'),language=document.getElementById('result-language'),status=document.getElementById('translation-status')
let original,ui='es',before='',acknowledgment
function labels(){
  document.getElementById('translation-help').textContent=t('Traduce esta página con el navegador. La traducción la gestiona su servicio, no Lector.',ui)
  document.getElementById('result-language-label').textContent=t('Idioma del resultado',ui)
  button.textContent=t('Llevar al lector',ui)
  language.replaceChildren(...Object.entries(languages).map(([code,name])=>new Option(name,code)));language.value=ui
}
const content=()=>[...article.children].map(node=>node.innerText??node.textContent).join('\n\n').trim()
labels()
const timeout=setTimeout(()=>{if(!original)status.textContent=t('Abre esta vista desde «Traer texto» en Lector. El texto no se guarda en esta pestaña.',ui)},10000)
window.addEventListener('message',event=>{
  if(event.origin!==location.origin||event.source!==parent||event.data?.token!==token)return
  if(event.data.type==='lector-text-accepted'&&acknowledgment){clearTimeout(acknowledgment);acknowledgment=undefined;status.textContent=t('Texto preparado en Lector. Pulsa «Abrir texto» para leerlo.',ui);return}
  if(event.data.type!=='lector-text-source'||original)return
  try{
    original=textDraft(event.data.value);clearTimeout(timeout);ui=languages[event.data.uiLanguage]?event.data.uiLanguage:'es';labels()
    document.documentElement.lang=original.language;article.lang=original.language;title.lang=original.language
    title.textContent=original.title;document.title=original.title+' · Lector'
    for(const text of original.text.split(/\n\s*\n/)){const paragraph=document.createElement('p');paragraph.textContent=text;article.append(paragraph)}
    before=content()
    for(const key of ['paper','surface','ink','muted','line','accent']){const color=event.data.colors?.[key];if(typeof color==='string'&&/^#[a-f0-9]{3,8}$/i.test(color))document.documentElement.style.setProperty(`--${key}`,color)}
    button.disabled=false
  }catch{status.textContent=t('No se pudo preparar el texto.',ui)}
})
button.onclick=()=>{
  if(!parent||parent.closed){status.textContent=t('Vuelve a abrir la vista desde Lector para llevar el texto.',ui);return}
  try{
    const text=content(),value=textDraft({text,title:title.innerText,language:text===before?original.language:textLanguage(language.value)})
    button.disabled=true
    acknowledgment=setTimeout(()=>{acknowledgment=undefined;button.disabled=false;status.textContent=t('Vuelve a abrir la vista desde Lector para llevar el texto.',ui)},5000)
    parent.postMessage({type:'lector-text-result',token,value},location.origin);parent.focus()
  }catch(problem){status.textContent=t(problem.message,ui)}
}
if(parent&&/^[a-f0-9-]{36}$/i.test(token))parent.postMessage({type:'lector-text-ready',token},location.origin)
