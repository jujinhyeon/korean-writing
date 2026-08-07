import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const skill = readFileSync(new URL('../skills/writing-korean/SKILL.md', import.meta.url), 'utf8')

test('writing-korean: 유효한 프론트매터 (gerund명 + 3인칭 Use when)', () => {
  assert.match(skill, /^---/)
  assert.match(skill, /name:\s*writing-korean/)
  assert.match(skill, /description:\s*Use when/)
})

test('writing-korean: Rule 1~Rule 7 규칙 골격', () => {
  for (const r of ['Rule 1', 'Rule 2', 'Rule 3', 'Rule 4', 'Rule 5', 'Rule 6', 'Rule 7']) {
    assert.ok(skill.includes(r), `${r} 섹션 존재`)
  }
})

test('writing-korean: v1.4.0 구성 보강 (주제문·신호 장치·3차 리포트 근거)', () => {
  assert.ok(skill.includes('주제문'), 'Rule 6 주제문 권고')
  assert.ok(/헤딩.*개요.*요약|개요.*요약/.test(skill), 'Rule 6 신호 장치')
  assert.ok(skill.includes('3차-적극원칙'), '3차 리포트 근거 링크')
})

test('writing-korean: v1.3.0 수입 규칙 명시 (연결어미 쉼표·슬롭 어휘군·서식 절제)', () => {
  assert.ok(skill.includes('연결어미'), '연결어미 뒤 쉼표 규칙')
  assert.ok(skill.includes('슬롭 어휘군'), 'Rule 4 슬롭 어휘군 표')
  assert.ok(skill.includes('서식·강조 절제'), 'Rule 7 서식 절제')
  assert.ok(skill.includes('im-not-ai-갭-심사') || skill.includes('im-not-ai 갭 심사'), '심사 문서 근거 링크')
})

test('writing-korean: 결정론 규칙 4종을 규칙으로 명시', () => {
  assert.ok(/em dash/i.test(skill), 'em dash 금지')
  assert.ok(skill.includes('이모지'), '이모지 금지')
  assert.ok(skill.includes('세미콜론'), '세미콜론 금지')
  assert.ok(skill.includes('이중 피동'), '이중 피동 금지')
})

test('writing-korean: 본문에 결정론 규칙 위반이 없다 (자기 규칙 준수)', () => {
  // em dash 문자 자체를 예시로도 싣지 않는다(훅 오탐 방지) — U+2014 표기로 우회
  assert.ok(!skill.includes('—'), 'em dash 리터럴 없음')
  assert.ok(!/;\s*$/m.test(skill), '본문 세미콜론 없음')
})

test('writing-korean: 근거 리포트 링크', () => {
  assert.ok(skill.includes('작문-딥리서치-리포트'), '딥리서치 근거 링크')
})

test('writing-korean: 워크플로우 잔재 없음', () => {
  assert.ok(!skill.includes('/korean-docs'), '워크플로우 커맨드 참조 금지')
  assert.ok(!skill.includes('existingDoc'), '워크플로우 인자 참조 금지')
})

test('writing-korean: 용어 규칙 — 사용자 대면 텍스트에 "산문" 금지', () => {
  assert.ok(!skill.includes('산문'), '"산문" 표현 금지 (도메인 용어는 한국어 글쓰기)')
})

test('writing-korean: 실행 계약 3항목 (agentskills 스킬 델타 축)', () => {
  assert.ok(/##\s*입력·주체·출력/.test(skill), '실행 계약 절')
  for (const k of ['**입력**', '**주체**', '**출력**']) {
    assert.ok(skill.includes(k), `${k} 명시`)
  }
})

test('writing-korean: 핵심 교정 규칙이 금지 목록보다 앞에 온다', () => {
  const repair = skill.indexOf('핵심 교정 규칙')
  const r1 = skill.indexOf('## Rule 1.')
  assert.ok(repair > 0, '핵심 교정 규칙 절 존재')
  assert.ok(repair < r1, '교정 규칙이 Rule 1 금지 목록보다 앞')
  assert.ok(/행위자를 주어로 삼고, 행위를 동사로 되돌린다/.test(skill), '생성 규칙 한 줄')
})

test('writing-korean: Rule 2~Rule 7이 결함·처방 쌍을 갖는다', () => {
  for (const r of ['Rule 2', 'Rule 3', 'Rule 4', 'Rule 5', 'Rule 6', 'Rule 7']) {
    const start = skill.indexOf(`## ${r}.`)
    const next = skill.indexOf('\n## ', start + 1)
    const body = skill.slice(start, next === -1 ? undefined : next)
    assert.ok(body.includes('**결함**'), `${r} 결함 슬롯`)
    assert.ok(body.includes('**처방**'), `${r} 처방 슬롯`)
  }
})

test('writing-korean: Rule 4가 물리 동작 은유를 다룬다 (전수조사 2026-08-07 근거)', () => {
  const start = skill.indexOf('## Rule 4.')
  const body = skill.slice(start, skill.indexOf('\n## ', start + 1))
  assert.ok(body.includes('물리 동작'), '물리 동작 은유 항목')
  for (const w of ['못박', '걷어낸다', '자리']) {
    assert.ok(body.includes(w), `${w} 용례 제시`)
  }
})

test('writing-korean: Rule 7이 분류사 앞 숫자 표기를 정한다', () => {
  const start = skill.indexOf('## Rule 7.')
  const body = skill.slice(start, skill.indexOf('\n## ', start + 1))
  assert.ok(body.includes('분류사'), '분류사 표기 항목')
  assert.ok(body.includes('3가지'), '아라비아 숫자 표기 예')
})

test('writing-korean: 이론 앵커가 규칙 옆에 붙는다', () => {
  for (const name of ['Williams', 'Gopen', 'Flower', 'Orwell', 'Sword', 'Halliday', 'Hyland']) {
    assert.ok(skill.includes(name), `${name} 이론 앵커`)
  }
})

test('writing-korean: references 읽기 트리거의 링크가 실재한다', () => {
  const links = [...skill.matchAll(/\]\((references\/[^)]+)\)/g)].map(m => m[1])
  assert.ok(links.length > 0, '참조 링크 존재')
  for (const rel of new Set(links)) {
    const p = new URL(`../skills/writing-korean/${rel}`, import.meta.url)
    assert.ok(existsSync(p), `${rel} 실재`)
  }
})
