import { test } from 'node:test'
import assert from 'node:assert/strict'
import { S1_PATTERNS, detectS1, proseScore, stripExempt, longSentences } from '../lib/prose-checks.js'

test('detectS1 flags em-dash and emoji', () => {
  const ids = detectS1('이것은 — 삽입구 🚀 입니다').map(x => x.id)
  assert.ok(ids.includes('em-dash'))
  assert.ok(ids.includes('emoji'))
})

test('결정론 규칙은 표기 체계 3종뿐이다 (형태론 층위 없음)', () => {
  assert.deepEqual(S1_PATTERNS.map(p => p.id), ['em-dash', 'emoji', 'semicolon'])
})

test('stripExempt removes blockquotes (인용 원문 보존)', () => {
  const s = stripExempt('본문이다.\n> 인용: "cost; and — distance"\n다시 본문.')
  assert.ok(!s.includes(';'), '인용 안 세미콜론 제외')
  assert.ok(!s.includes('—'), '인용 안 em dash 제외')
  assert.ok(s.includes('본문이다.') && s.includes('다시 본문.'), '인용 밖 본문은 남는다')
})

test('stripExempt removes fenced and inline code', () => {
  const s = stripExempt('문장 ```\nconst a=1;\n``` 그리고 `x;` 끝')
  assert.ok(!s.includes('const a'))
  assert.ok(!s.includes('x;'))
})

test('proseScore is clean on natural Korean', () => {
  assert.equal(proseScore('이 함수는 사용자 ID를 받아 이름을 반환한다.').clean, true)
})

test('semicolons inside code are not flagged', () => {
  assert.equal(proseScore('설명입니다.\n```js\nconst a = 1;\n```\n').clean, true)
})

// ── v3.0.0: 이중 피동을 게이트에서 뺐다 ──
// 정규식이 피동 어간과 사동 어간을 구분하지 못해 정상 단일 피동을 잡았고, 배격론의 1차 출처도
// 확보되지 않았다. 근거는 references/theory-korean.md의 「이중 피동을 게이트에서 뺀 이유」.
test('정상 단일 피동을 위반으로 잡지 않는다 (사동 어간 오탐 회귀)', () => {
  for (const s of [
    '원인이 밝혀진다', '널리 알려진 사실이다', '파일이 옮겨진다',
    '도형이 그려진다', '범위가 좁혀진다', '정설로 여겨진다', '시야가 가려진다',
  ]) {
    assert.equal(detectS1(s).length, 0, `오검출: ${s}`)
  }
})

test('규범 논쟁이 있는 형태도 게이트가 막지 않는다', () => {
  for (const s of ['이 값은 판단되어진다', '그 결과가 보여진다', '이름이 잊혀졌다']) {
    assert.equal(detectS1(s).length, 0, `게이트 대상 아님: ${s}`)
  }
})

// ── 만연체: 문장 길이 soft 측정(하드 게이트 아님) ──
test('longSentences flags only sentences over the char threshold', () => {
  const text = '짧은 문장이다. ' + '가'.repeat(120) + '.'
  const r = longSentences(text, { maxChars: 100 })
  assert.equal(r.length, 1)
  assert.ok(r[0].length > 100)
})

test('longSentences ignores code blocks', () => {
  const text = '```\n' + 'x'.repeat(200) + '\n```\n짧다.'
  assert.equal(longSentences(text, { maxChars: 100 }).length, 0)
})
