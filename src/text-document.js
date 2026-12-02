export const MAX_TEXT_LENGTH=2_000_000
export function textLanguage(value='und') {
  return typeof value==='string'&&/^[a-z]{2,3}(?:-[a-z0-9]{2,8}){0,3}$/i.test(value)?value:'und'
}
export function textDraft(value) {
  if(typeof value?.text!=='string'||value.text.length>MAX_TEXT_LENGTH)throw Error('El texto supera el límite de dos millones de caracteres.')
  const text=value.text.replace(/\r\n?/g,'\n').trim()
  if(!text)throw Error('Pega un texto antes de continuar.')
  const title=(typeof value.title==='string'?value.title.trim():'').slice(0,160)||text.split('\n')[0].slice(0,80)
  return {text,title,language:textLanguage(value.language)}
}
export function textFile(value) {
  const draft=textDraft(value),name=draft.title.replace(/[\\/:*?"<>|\u0000-\u001f]/g,' ').slice(0,120).trim()||'Texto'
  return {...draft,file:new File([draft.text],`${name}.txt`,{type:'text/plain;charset=utf-8'})}
}
