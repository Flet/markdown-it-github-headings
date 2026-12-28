const test = require('tape')

const md = require('markdown-it')
const anchor = require('..')
const svg = '<svg aria-hidden="true" class="octicon octicon-link" height="16" version="1.1" viewbox="0 0 16 16" width="16"><path d="M4 9h1v1H4c-1.5 0-3-1.69-3-3.5S2.55 3 4 3h4c1.45 0 3 1.69 3 3.5 0 1.41-.91 2.72-2 3.25V8.59c.58-.45 1-1.27 1-2.09C10 5.22 8.98 4 8 4H4c-.98 0-2 1.22-2 2.5S3 9 4 9zm9-3h-1v1h1c1 0 2 1.22 2 2.5S13.98 12 13 12H9c-.98 0-2-1.22-2-2.5 0-.83.42-1.64 1-2.09V6.25c-1.09.53-2 1.84-2 3.25C6 11.31 7.55 13 9 13h4c1.45 0 3-1.69 3-3.5S14.5 6 13 6z"></path></svg>'

test('works as expected', function (t) {
  const result = md().use(anchor).render('# Hello')
  const expectedResult = `<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('resets slugger on every run', function (t) {
  const instance = md().use(anchor)

  let result = instance.render('# Hello')
  let expectedResult = `<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')

  result = instance.render('# Hello')
  expectedResult = `<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')

  t.end()
})

test('resetSlugger false does not reset on every run', function (t) {
  const instance = md().use(anchor, { resetSlugger: false })

  const result = instance.render('# Hello')
  const expectedResult = `<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')

  const result2 = instance.render('# Hello')
  const expectedResult2 = `<h1><a id="user-content-hello-1" class="anchor" href="#hello-1" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result2, expectedResult2, 'works')

  t.end()
})

test('multiple headers', function (t) {
  const input = `
## Hello
### World
`

  const expectedResult = `<h2><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h2>
<h3><a id="user-content-world" class="anchor" href="#world" aria-label="World">${svg}</a>World</h3>
`
  const result = md().use(anchor).render(input)
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('duplicate headers', function (t) {
  const input = `
# Hello
## Hello
### Hello
`

  const expectedResult = `<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>
<h2><a id="user-content-hello-1" class="anchor" href="#hello-1" aria-label="Hello">${svg}</a>Hello</h2>
<h3><a id="user-content-hello-2" class="anchor" href="#hello-2" aria-label="Hello">${svg}</a>Hello</h3>
`
  const result = md().use(anchor).render(input)
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('prefix: foo-', function (t) {
  const result = md().use(anchor, { prefix: 'foo-' }).render('# Hello')
  const expectedResult = `<h1><a id="foo-hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('prefixHeadingIds: false', function (t) {
  const result = md().use(anchor, { prefixHeadingIds: false }).render('# Hello')
  const expectedResult = `<h1><a id="hello" class="anchor" href="#hello" aria-label="Hello">${svg}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('enableHeadingLinkIcons: false', function (t) {
  const result = md().use(anchor, { enableHeadingLinkIcons: false }).render('# Hello')
  const expectedResult = '<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello"></a>Hello</h1>\n'
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('custom linkIcon', function (t) {
  const customContents = '<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 8 8"><path d="M5.88.03c-.18.01-.36.03-.53.09-.27.1-.53.25-.75.47a.5.5 0 1 0 .69.69c.11-.11.24-.17.38-.22.35-.12.78-.07 1.06.22.39.39.39 1.04 0 1.44l-1.5 1.5c-.44.44-.8.48-1.06.47-.26-.01-.41-.13-.41-.13a.5.5 0 1 0-.5.88s.34.22.84.25c.5.03 1.2-.16 1.81-.78l1.5-1.5c.78-.78.78-2.04 0-2.81-.28-.28-.61-.45-.97-.53-.18-.04-.38-.04-.56-.03zm-2 2.31c-.5-.02-1.19.15-1.78.75l-1.5 1.5c-.78.78-.78 2.04 0 2.81.56.56 1.36.72 2.06.47.27-.1.53-.25.75-.47a.5.5 0 1 0-.69-.69c-.11.11-.24.17-.38.22-.35.12-.78.07-1.06-.22-.39-.39-.39-1.04 0-1.44l1.5-1.5c.4-.4.75-.45 1.03-.44.28.01.47.09.47.09a.5.5 0 1 0 .44-.88s-.34-.2-.84-.22z"></path></svg><img/><h1>Hello<span><span>World</span></span></h1>'
  const result = md().use(anchor, { linkIcon: customContents }).render('# Hello')
  const expectedResult = `<h1><a id="user-content-hello" class="anchor" href="#hello" aria-label="Hello">${customContents}</a>Hello</h1>\n`
  t.equals(result, expectedResult, 'works')
  t.end()
})

test('labels the link with plain heading text and hides only the icon', function (t) {
  const result = md().use(anchor).render('# **A** & "B"')
  t.ok(result.includes('aria-label="A &amp; &quot;B&quot;"'))
  t.notOk(/<a [^>]*aria-hidden/.test(result))
  t.ok(result.includes('<svg aria-hidden="true"'))
  t.end()
})
