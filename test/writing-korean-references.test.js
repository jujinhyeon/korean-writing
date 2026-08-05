import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { detectS1, stripCode } from '../lib/prose-checks.js'

const read = rel => readFileSync(new URL(`../skills/writing-korean/${rel}`, import.meta.url), 'utf8')

const THEORY = ['references/theory-diagnosis.md', 'references/theory-repair.md', 'references/theory-korean.md']
const ALL = [...THEORY, 'references/examples.md', 'score-prompt.md']

test('참조 문서: 전부 S1 자기 준수', () => {
  for (const rel of ALL) {
    const s1 = detectS1(stripCode(read(rel)))
    assert.equal(s1.length, 0, `${rel} S1 위반: ${JSON.stringify(s1.map(x => x.id))}`)
  }
})

test('이론 문서: 확인 범위를 명시한다 (날조 금지, R5)', () => {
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
    assert.ok(!md.includes('| em dash'), `${rel} R1 규칙 표 비복제`)
  }
})

test('theory-diagnosis: 통합 이론이 없다는 사실을 먼저 밝힌다', () => {
  const md = read('references/theory-diagnosis.md')
  assert.ok(/통합 이론은 없다/.test(md), '통합 이론 부재 명시')
  for (const n of ['Orwell', 'Sword', 'Halliday', 'Hyland', 'Biber']) {
    assert.ok(md.includes(n), `${n} 수록`)
  }
})

test('theory-repair: 채점 단위와 관측 조건을 함께 적는다', () => {
  const md = read('references/theory-repair.md')
  assert.ok(/##\s*채점 단위/.test(md), '채점 단위 절')
  assert.ok(/이진/.test(md), '이진 집계 명시')
  assert.ok(/관측 조건/.test(md), '관측 조건 명시 (표본·반복)')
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

test('score-prompt: 이진 판정과 종료 토큰 규약', () => {
  const md = read('score-prompt.md')
  assert.ok(/SCORE_VERDICT:\s*PASS/.test(md), 'PASS 토큰')
  assert.ok(/SCORE_VERDICT:\s*FAIL/.test(md), 'FAIL 토큰')
  assert.ok(/SCORE_VERDICT:\s*BLOCKED/.test(md), '입력 결손 시 BLOCKED')
  assert.ok(/건수를 세지 마라/.test(md), '건수 집계 금지')
  for (const r of ['R1', 'R2', 'R3', 'R4', 'R5', 'R6', 'R7']) {
    assert.ok(md.includes(r), `${r} 판정식`)
  }
})

test('score-prompt: 교정기가 아니라 판정기임을 못박는다', () => {
  const md = read('score-prompt.md')
  assert.ok(/고치지 마라|편집하지 않는다/.test(md), '편집 금지')
  assert.ok(md.includes('fixing-korean-text'), '교정 스킬과의 역할 구분')
  assert.ok(/격리/.test(md), '격리 판정 원칙')
})

test('score-prompt: 규칙을 기억이 아니라 SoT Read로 로드시킨다', () => {
  const md = read('score-prompt.md')
  assert.ok(/규칙을 기억으로 판정하지 않는다/.test(md), 'SoT Read 강제')
  assert.ok(!md.includes('| em dash'), 'R1 규칙 표 비복제')
})
