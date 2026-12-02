import {test,expect} from '@playwright/test'
import {mockSpeech} from './cast-fixture.js'
import {watchPrivateRequests} from './privacy-fixture.js'
test.setTimeout(90000)
test.beforeEach(async({page})=>{await page.route('https://www.gstatic.com/**',route=>route.abort())})
async function start(page){await mockSpeech(page);await page.goto('/');await page.locator('#bring-text').click();await expect(page.locator('#text-import-dialog')).toBeVisible()}
async function fill(page,text='The quiet garden.\n\nA second paragraph.',title='An article',language='en'){
  await page.locator('#pasted-title').fill(title);await page.locator('#pasted-language').selectOption(language);await page.locator('#pasted-text').fill(text)
}
const readerText=page=>page.evaluate(()=>document.querySelector('#reader').renderer.getContents()[0]?.doc?.body?.textContent??'')

test('pasted text is a local book with paragraphs, source language, safe markup and persistent position',async({page})=>{
  const external=watchPrivateRequests(page);await start(page)
  expect(await page.locator('#choose-folder').evaluate(el=>el.nextElementSibling.id)).toBe('bring-text')
  const text='The quiet garden.\n\n<script>bad()</script> <img src="https://tracker.invalid/x">\nA line break.\n\n'+('A longer paragraph for another page. '.repeat(350))
  await fill(page,text,'Article <one>');await page.locator('#open-pasted-text').click();await expect(page.locator('#audio-toggle')).toBeEnabled()
  await expect.poll(()=>readerText(page)).toContain('<script>bad()</script>')
  expect(await page.evaluate(()=>document.querySelector('#reader').renderer.getContents()[0].doc.querySelector('script,img'))).toBeNull()
  expect(await page.evaluate(()=>document.querySelector('#reader').book.metadata.language)).toBe('en')
  const initial=await page.evaluate(()=>document.querySelector('#reader').lastLocation.cfi)
  await page.locator('#next-page').click();await expect.poll(()=>page.evaluate(()=>document.querySelector('#reader').lastLocation.cfi)).not.toBe(initial)
  const {cfi:position,fraction}=await page.evaluate(()=>{const {cfi,fraction}=document.querySelector('#reader').lastLocation;return {cfi,fraction}})
  await expect.poll(()=>page.evaluate(async()=>{const {allBooks}=await import('/src/storage.js');return(await allBooks())[0]?.cfi})).toBe(position)
  await page.reload();await page.locator('.resume-button').first().click();await expect(page.locator('#audio-toggle')).toBeEnabled()
  expect(await page.evaluate(()=>document.querySelector('#reader').lastLocation.fraction)).toBeCloseTo(fraction,2)
  const saved=await page.evaluate(async()=>{const {allBooks}=await import('/src/storage.js');const b=(await allBooks())[0];return {title:b.title,language:b.textLanguage,file:Boolean(b.file)}})
  expect(saved).toEqual({title:'Article <one>',language:'en',file:true});expect(external).toEqual([])
})

test('cancel and validation retain the draft and do not interrupt the current narration',async({page})=>{
  await start(page);await fill(page);await page.locator('#open-pasted-text').click();await expect(page.locator('#audio-toggle')).toBeEnabled();await page.locator('#audio-toggle').click()
  const before=await page.evaluate(()=>({text:window.__utterance.text,cancels:window.__cancels}));await page.locator('#open-file').click();await page.locator('#bring-text').click()
  await page.locator('#pasted-text').fill(' \n ');await page.locator('#open-pasted-text').click();await expect(page.locator('#pasted-error')).toContainText('Pega un texto')
  await fill(page,'An unsaved draft.');await page.keyboard.press('Escape');await expect(page.locator('#file-dialog')).toBeVisible();await page.locator('#bring-text').click();await expect(page.locator('#pasted-text')).toHaveValue('An unsaved draft.')
  expect(await page.evaluate(()=>({text:window.__utterance.text,cancels:window.__cancels}))).toEqual(before)
})

test('browser translation view contains regular HTML and returns a reviewed copy without sending or replacing the original',async({page})=>{
  const external=watchPrivateRequests(page);await start(page);await fill(page);await page.locator('#open-pasted-text').click();await expect(page.locator('#audio-toggle')).toBeEnabled()
  const original=await readerText(page);await page.locator('#open-file').click();await page.locator('#bring-text').click();await fill(page)
  const popupPromise=page.waitForEvent('popup');await page.locator('#translate-pasted-text').click();const popup=await popupPromise;const popupExternal=watchPrivateRequests(popup)
  await expect(popup.locator('#translation-text p')).toHaveCount(2);await expect(popup.locator('html')).toHaveAttribute('lang','en');expect(popup.url()).not.toContain('quiet');await expect(popup.locator('iframe')).toHaveCount(0)
  expect(await popup.locator('#translation-text').evaluate(el=>el.getRootNode()===document)).toBe(true)
  // Simulate the DOM changes made by browser translation; no translation service is called.
  await popup.locator('#translation-text').evaluate(el=>{el.replaceChildren();for(const line of ['El jardín tranquilo.','Un segundo párrafo.']){const p=document.createElement('p'),span=document.createElement('font');span.textContent=line;p.append(span);el.append(p)}})
  await popup.locator('#result-language').selectOption('es');await popup.locator('#return-text').click()
  await expect(page.locator('#pasted-text')).toHaveValue('El jardín tranquilo.\n\nUn segundo párrafo.');await expect(page.locator('#pasted-language')).toHaveValue('es');expect(await readerText(page)).toBe(original)
  await page.locator('#open-pasted-text').click();await expect.poll(()=>readerText(page)).toContain('El jardín tranquilo.');expect(await page.evaluate(()=>document.querySelector('#reader').book.metadata.language)).toBe('es')
  expect(await page.evaluate(async()=>{const {allBooks}=await import('/src/storage.js');return(await allBooks()).length})).toBe(2)
  expect(external).toEqual([]);expect(popupExternal).toEqual([]);await popup.close()
})

test('translation messages are isolated and an unchanged return keeps the original language',async({page})=>{
  await start(page);await fill(page);const popupPromise=page.waitForEvent('popup');await page.locator('#translate-pasted-text').click();const popup=await popupPromise;await expect(popup.locator('#return-text')).toBeEnabled()
  await page.evaluate(()=>window.postMessage({type:'lector-text-result',token:'not-the-view-token',value:{text:'wrong',language:'es'}},location.origin));await expect(page.locator('#pasted-text')).toHaveValue('The quiet garden.\n\nA second paragraph.')
  await popup.locator('#result-language').selectOption('es');await popup.locator('#return-text').click();await expect(page.locator('#pasted-language')).toHaveValue('en');await expect(page.locator('#pasted-text')).toHaveValue('The quiet garden.\n\nA second paragraph.');await popup.close()
})

test('mobile text entry is translated, scrollable and supports explicit non-persistence',async({page})=>{
  await page.setViewportSize({width:320,height:640});await page.addInitScript(()=>localStorage.setItem('lector-settings',JSON.stringify({uiLanguage:'en'})));await mockSpeech(page);await page.goto('/');await page.locator('#remember-file').uncheck();await page.getByRole('button',{name:'Bring text',exact:true}).click()
  await fill(page,'A private temporary article.','Temporary');const box=await page.locator('#text-import-dialog').boundingBox();expect(box.x).toBeGreaterThanOrEqual(0);expect(box.x+box.width).toBeLessThanOrEqual(321)
  await page.screenshot({path:'test-results/214-text-mobile.png'});await page.locator('#open-pasted-text').click();await expect(page.locator('#audio-toggle')).toBeEnabled()
  await expect.poll(()=>page.evaluate(async()=>{const {allBooks}=await import('/src/storage.js');return Boolean((await allBooks())[0]?.file)})).toBe(false)
  expect(await page.evaluate(()=>JSON.stringify(localStorage))).not.toContain('A private temporary article.')
})

test('blocked popups give a clear retry without changing or losing pasted text',async({page})=>{
  await start(page);await fill(page);await page.evaluate(()=>window.open=()=>null);await page.locator('#translate-pasted-text').click();await expect(page.locator('#pasted-error')).toContainText('otra pestaña');await expect(page.locator('#pasted-text')).toHaveValue('The quiet garden.\n\nA second paragraph.')
})

test('a replaced reader tab cannot falsely confirm accepting the text',async({page})=>{
  await start(page);await fill(page);const popupPromise=page.waitForEvent('popup');await page.locator('#translate-pasted-text').click();const popup=await popupPromise;await expect(popup.locator('#return-text')).toBeEnabled()
  await page.reload();await expect(page.locator('#file-dialog')).toBeVisible();await popup.locator('#return-text').click();await expect(popup.locator('#translation-status')).toContainText('Vuelve a abrir',{timeout:10000});await expect(popup.locator('#translation-text')).toContainText('The quiet garden.');await popup.close()
})
