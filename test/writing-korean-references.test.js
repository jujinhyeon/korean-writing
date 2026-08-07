import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { detectS1, stripCode } from '../lib/prose-checks.js'

const read = rel => readFileSync(new URL(`../skills/writing-korean/${rel}`, import.meta.url), 'utf8')

const THEORY = ['references/theory-diagnosis.md', 'references/theory-repair.md', 'references/theory-korean.md']
const ALL = [...THEORY, 'references/examples.md']

test('참조 문서: 전부 결정론 규칙 자기 준수', () => {
  for (const rel of ALL) {
    const s1 = detectS1(stripCode(read(rel)))
    assert.equal(s1.length, 0, `${rel} 결정론 규칙 위반: ${JSON.stringify(s1.map(x => x.id))}`)
  }
})

test('이론 문서: 확인 범위를 명시한다 (날조 금지, Rule 5)', () => {
  for (const rel of THEORY) {
    const md = read(rel)
    assert.ok(/##\s*확인 범위/.test(md), `${rel} 확인 범위 절`)
    assert.ok(/원문 대조/.test(md), `${rel} 원문 대조 여부 표기`)
    assert.ok(/대조하지 않은 것|특히 불확실/.test(md), `${rel} 미대조 항목 표기`)
  }
})

test('이론 문서: 규칙 SoT를 참조하되 규칙 본문을 복제하지 않는다', () => {
  for (const rel of THEORY) {
    const md = read(rel)
    assert.ok(md.includes('SKILL.md'), `${rel} SoT 참조`)
    assert.ok(!md.includes('| em dash'), `${rel} Rule 1 규칙 표 비복제`)
  }
})

test('theory-diagnosis: 통합 이론이 없다는 사실을 먼저 밝힌다', () => {
  const md = read('references/theory-diagnosis.md')
  assert.ok(/통합 이론은 없다/.test(md), '통합 이론 부재 명시')
  for (const n of ['Orwell', 'Sword', 'Halliday', 'Hyland', 'Biber']) {
    assert.ok(md.includes(n), `${n} 수록`)
  }
})

test('theory-repair: 교정 규칙의 이론 앵커를 단다', () => {
  const md = read('references/theory-repair.md')
  for (const n of ['Williams', 'Gopen', 'Flower']) {
    assert.ok(md.includes(n), `${n} 수록`)
  }
})

test('theory-korean: 한국어 수치의 출처를 단다', () => {
  const md = read('references/theory-korean.md')
  assert.ok(md.includes('이오덕'), '이오덕 수록')
  assert.ok(md.includes('KatFishNet'), 'KatFishNet 수록')
  assert.ok(md.includes('국립국어원'), '국립국어원 수록')
})
