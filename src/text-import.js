import {icon} from './icons.js'
import {languages,t,currentLanguage} from './i18n.js'
import {textDraft,MAX_TEXT_LENGTH} from './text-document.js'
import './text-import.css'

export function createTextImport({openDocument,canTranslate=true}) {
  const picker=document.getElementById('file-dialog'),button=document.createElement('button')
  button.id='bring-text';button.className='text-button';button.innerHTML=`${icon('note')}Traer texto`
  document.getElementById('choose-folder').after(button)
  const dialog=document.createElement('dialog');dialog.id='text-import-dialog';dialog.className='text-import-dialog';dialog.setAttribute('aria-labelledby','text-import-title')
  dialog.innerHTML=`<div class="panel-heading"><h2 id="text-import-title">Traer texto</h2><button class="icon-button dialog-close" aria-label="Cerrar">${icon('close')}</button></div><form id="text-import-form"><label class="field">Título opcional<input id="pasted-title" maxlength="160" data-user-content></label><label class="field">Idioma del texto<select id="pasted-language"><option value="und">Detectar en el navegador</option>${Object.entries(languages).map(([code,name])=>`<option value="${code}" data-user-content>${name}</option>`).join('')}</select></label><label class="field">Texto<textarea id="pasted-text" rows="12" maxlength="${MAX_TEXT_LENGTH}" placeholder="Pega aquí el texto…" data-user-content></textarea></label><div class="editor-actions"><button id="open-pasted-text" class="primary-button" type="submit">Abrir texto</button><button id="translate-pasted-text" class="text-button" type="button">Vista para traducir</button></div><p id="pasted-translation-help" class="small muted">Usa «Traducir» de Chrome o Edge en la vista de texto y lleva el resultado al lector.</p><p id="pasted-error" class="small error" role="alert" hidden></p></form>`
  document.getElementById('app').append(dialog)
  const title=dialog.querySelector('#pasted-title'),language=dialog.querySelector('#pasted-language'),text=dialog.querySelector('#pasted-text'),error=dialog.querySelector('#pasted-error'),translate=dialog.querySelector('#translate-pasted-text')
  translate.hidden=dialog.querySelector('#pasted-translation-help').hidden=!canTranslate
  let returnToPicker=false,pending
  function show(value){
    returnToPicker=returnToPicker||picker.open;if(picker.open)picker.close()
    if(value){title.value=value.title;text.value=value.text;language.value=languages[value.language]?value.language:'und'}
    error.hidden=true;if(!dialog.open)dialog.showModal();text.focus({preventScroll:true})
  }
  function failure(problem){error.textContent=t(problem.message);error.hidden=false}
  const draft=()=>textDraft({title:title.value,text:text.value,language:language.value})
  button.onclick=()=>show()
  dialog.addEventListener('close',()=>{if(returnToPicker&&!picker.open)picker.showModal();returnToPicker=false})
  dialog.querySelector('#text-import-form').onsubmit=async event=>{
    event.preventDefault()
    try{
      const value=draft();returnToPicker=false;dialog.close();await openDocument(value)
    }catch(problem){if(!dialog.open)dialog.showModal();failure(problem)}
  }
  translate.onclick=()=>{
    try{
      const value=draft(),token=crypto.randomUUID(),url=new URL('texto.html',document.baseURI);url.hash=token
      const popup=window.open(url.href,'lector-text-translation')
      if(!popup)throw Error('Permite abrir la vista de texto en otra pestaña y vuelve a intentarlo.')
      pending?.();let sent=false
      const receive=event=>{
        if(event.origin!==location.origin||event.source!==popup||event.data?.token!==token)return
        if(event.data.type==='lector-text-ready'&&!sent){
          sent=true
          const style=getComputedStyle(document.documentElement),colors={}
          for(const key of ['paper','surface','ink','muted','line','accent'])colors[key]=style.getPropertyValue(`--${key}`).trim()
          popup.postMessage({type:'lector-text-source',token,value,uiLanguage:currentLanguage(),colors},location.origin)
        }else if(sent&&event.data.type==='lector-text-result'){
          try{show(textDraft(event.data.value));popup.postMessage({type:'lector-text-accepted',token},location.origin);window.focus()}catch(problem){failure(problem)}finally{cleanup()}
        }
      }
      const timer=setTimeout(()=>cleanup(),30*60*1000)
      function cleanup(){clearTimeout(timer);window.removeEventListener('message',receive);if(pending===cleanup)pending=undefined}
      pending=cleanup;window.addEventListener('message',receive)
    }catch(problem){failure(problem)}
  }
}
