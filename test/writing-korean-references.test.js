import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { detectS1, stripExempt } from '../lib/prose-checks.js'

const read = rel => readFileSync(new URL(`../skills/writing-korean/${rel}`, import.meta.url), 'utf8')

const THEORY = ['references/theory-translation.md', 'references/theory-korean.md']
const ALL = [...THEORY, 'references/examples.md']

test('참조 문서: 전부 결정론 규칙 자기 준수', () => {
  for (const rel of ALL) {
    const s1 = detectS1(stripExempt(read(rel)))
    assert.equal(s1.length, 0, `${rel} 결정론 규칙 위반: ${JSON.stringify(s1.map(x => x.id))}`)
  }
})

test('이론 문서: 확인 범위를 명시한다 (날조 금지, Rule 4)', () => {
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

test('theory-translation: 통합 이론이 없다는 사실을 먼저 밝힌다', () => {
  const md = read('references/theory-translation.md')
  assert.ok(/통합 이론은 없다/.test(md), '통합 이론 부재 명시')
  assert.ok(md.indexOf('통합 이론은 없다') < md.indexOf('## 0단계'), '단계 서술보다 앞')
})

test('theory-translation: 판정 절차 각 단계의 앵커를 단다', () => {
  const md = read('references/theory-translation.md')
  for (const n of ['Vermeer', 'Fillmore', 'Firth', 'Sinclair', 'Bybee', 'MQM', 'Baker']) {
    assert.ok(md.includes(n), `${n} 수록`)
  }
})

test('theory-translation: normalization 오해를 정정한다 (1차 확인 결과)', () => {
  const md = read('references/theory-translation.md')
  assert.ok(md.includes('Normalization'), 'Baker 4경향 수록')
  assert.ok(md.includes('표준 정의는 반대다'), '통용 정의와의 어긋남 명시')
  assert.ok(md.includes('translationese'), '별도 개념 구분 표기')
})

test('theory-translation: MQM 버전 개명을 밝힌다', () => {
  const md = read('references/theory-translation.md')
  assert.ok(md.includes('Linguistic Conventions'), '현행 이름')
  assert.ok(md.includes('Fluency in version 1'), 'v1 이름과 개명 사실')
})

test('theory-korean: 한국어 수치의 출처를 단다', () => {
  const md = read('references/theory-korean.md')
  assert.ok(md.includes('이오덕'), '이오덕 수록')
  assert.ok(md.includes('KatFishNet'), 'KatFishNet 수록')
  assert.ok(md.includes('국립국어원'), '국립국어원 수록')
})

test('references: 폐기된 이론 문서를 가리키지 않는다', () => {
  const skill = readFileSync(new URL('../skills/writing-korean/SKILL.md', import.meta.url), 'utf8')
  for (const gone of ['theory-diagnosis', 'theory-repair']) {
    assert.ok(!skill.includes(gone), `${gone} 참조 잔재 없음`)
  }
})
