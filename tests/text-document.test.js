import {it,expect} from 'vitest'
import {textDraft,textFile,textLanguage,MAX_TEXT_LENGTH} from '../src/text-document.js'
import {importBook} from '../src/books.js'

it('preserves multilingual paragraphs as text and bounds names and languages',()=>{
  const value=textFile({text:'  Première ligne\r\n\r\n日本語 <script>alert(1)</script>  ',title:'A / B < C',language:'fr-FR'})
  expect(value.text).toBe('Première ligne\n\n日本語 <script>alert(1)</script>');expect(value.file.name).toBe('A   B   C.txt')
  expect(value.language).toBe('fr-FR');expect(textLanguage('" onload="bad')).toBe('und')
  expect(textDraft({text:'A useful title\nMore text'}).title).toBe('A useful title')
  expect(()=>textDraft({text:' \n\t '})).toThrow('Pega un texto');expect(()=>textDraft({text:'a'.repeat(MAX_TEXT_LENGTH+1)})).toThrow('dos millones')
})

it('imports plain text without executing HTML and gives narration the source language',async()=>{
  const text='First paragraph.\n\n<script>bad()</script> <img src="https://tracker.invalid/x">',book=await importBook({name:'text.txt',size:text.length,text:async()=>text},undefined,{textTitle:'A < B',textLanguage:'en'})
  expect(book.metadata).toEqual({title:'A < B',language:'en'})
  const doc=book.sections[0].createDocument();expect(doc.documentElement.lang).toBe('en');expect(doc.querySelectorAll('p')).toHaveLength(2)
  expect(doc.querySelector('script,img')).toBeNull();expect(doc.body.textContent).toContain('<script>bad()</script>');book.destroy()
})
