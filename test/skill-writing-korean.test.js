import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const skill = readFileSync(new URL('../skills/writing-korean/SKILL.md', import.meta.url), 'utf8')

test('writing-korean: 유효한 프론트매터 (gerund명 + 3인칭 Use when)', () => {
  assert.match(skill, /^---/)
  assert.match(skill, /name:\s*writing-korean/)
  assert.match(skill, /description:\s*Use when/)
})

test('writing-korean: Rule 1~Rule 4 규칙 골격', () => {
  for (const r of ['## Rule 1.', '## Rule 2.', '## Rule 3.', '## Rule 4.']) {
    assert.ok(skill.includes(r), `${r} 섹션 존재`)
  }
})

test('writing-korean: 판정 절차 0~4단계가 순서대로 있다', () => {
  const steps = ['### 0단계.', '### 1단계.', '### 2단계.', '### 3단계.', '### 4단계.']
  let prev = -1
  for (const s of steps) {
    const at = skill.indexOf(s)
    assert.ok(at > 0, `${s} 존재`)
    assert.ok(at > prev, `${s}가 앞 단계보다 뒤`)
    prev = at
  }
})

test('writing-korean: 판정 절차가 금지 목록보다 앞에 온다', () => {
  const proc = skill.indexOf('## 판정 절차')
  const r1 = skill.indexOf('## Rule 1.')
  assert.ok(proc > 0, '판정 절차 절 존재')
  assert.ok(proc < r1, '절차가 Rule 1 금지 목록보다 앞')
})

test('writing-korean: 각 단계가 판정 기준을 준다 (목록 밖도 잡히게)', () => {
  // 절차가 라벨만 나열하면 목록과 다를 바 없다. 단계마다 실행 가능한 물음이 붙어야 한다.
  assert.ok(skill.includes('판정은 이렇게 한다'), '실행 가능한 판정 기준')
  assert.ok(skill.includes('이 절차는 아래 Rule 표에 없는 표현에도 그대로 돈다'), '절차의 존재 이유')
})

test('writing-korean: 4단계가 MQM 분류를 교정 동작에 배정한다', () => {
  const start = skill.indexOf('### 4단계.')
  const body = skill.slice(start, skill.indexOf('\n## ', start + 1))
  for (const k of ['Accuracy', 'Terminology', 'Linguistic Conventions', 'Style']) {
    assert.ok(body.includes(k), `${k} 분류`)
  }
  assert.ok(body.includes('교정 동작'), '분류마다 처방이 붙는다')
})

test('writing-korean: 결정론 규칙 3종을 규칙으로 명시', () => {
  assert.ok(/em dash/i.test(skill), 'em dash 금지')
  assert.ok(skill.includes('이모지'), '이모지 금지')
  assert.ok(skill.includes('세미콜론'), '세미콜론 금지')
})

test('writing-korean: Rule 1이 표기 체계 층위임을 밝힌다 (형태론 배제 근거)', () => {
  const start = skill.indexOf('## Rule 1.')
  const body = skill.slice(start, skill.indexOf('\n## ', start + 1))
  assert.ok(body.includes('표기 체계 층위'), '게이트 자격 기준')
  assert.ok(body.includes('형태론 층위를 넣지 않는다'), '재추가 방지 규정')
})

test('writing-korean: Rule 1이 코드와의 동기화 계약을 밝힌다', () => {
  const start = skill.indexOf('## Rule 1.')
  const body = skill.slice(start, skill.indexOf('\n## ', start + 1))
  assert.ok(body.includes('S1_PATTERNS'), '동기화 상대 명시')
  assert.ok(body.includes('lib/prose-checks.js'), '동기화 파일 명시')
})

test('writing-korean: 본문에 결정론 규칙 위반이 없다 (자기 규칙 준수)', () => {
  // em dash 문자 자체를 예시로도 싣지 않는다(훅 오탐 방지) → U+2014 표기로 우회
  assert.ok(!skill.includes('—'), 'em dash 리터럴 없음')
  assert.ok(!/;\s*$/m.test(skill), '본문 세미콜론 없음')
})

test('writing-korean: 워크플로우 잔재 없음', () => {
  assert.ok(!skill.includes('/korean-docs'), '워크플로우 커맨드 참조 금지')
  assert.ok(!skill.includes('existingDoc'), '워크플로우 인자 참조 금지')
})

test('writing-korean: 용어 규칙 - 사용자 대면 텍스트에 "산문" 금지', () => {
  assert.ok(!skill.includes('산문'), '"산문" 표현 금지 (도메인 용어는 한국어 글쓰기)')
})

test('writing-korean: 실행 계약 3항목 (agentskills 스킬 델타 축)', () => {
  assert.ok(/##\s*입력·주체·출력/.test(skill), '실행 계약 절')
  for (const k of ['**입력**', '**주체**', '**출력**']) {
    assert.ok(skill.includes(k), `${k} 명시`)
  }
})

test('writing-korean: Rule 2~Rule 4가 결함·처방 쌍을 갖는다', () => {
  for (const r of ['Rule 2', 'Rule 3', 'Rule 4']) {
    const start = skill.indexOf(`## ${r}.`)
    const next = skill.indexOf('\n## ', start + 1)
    const body = skill.slice(start, next === -1 ? undefined : next)
    assert.ok(body.includes('**결함**'), `${r} 결함 슬롯`)
    assert.ok(body.includes('**처방**'), `${r} 처방 슬롯`)
    assert.ok(body.includes('**판정**'), `${r} 판정 슬롯 (목록 밖 최종 기준)`)
  }
})

test('writing-korean: 이론 앵커가 절차 옆에 붙는다', () => {
  for (const name of ['Skopos', 'Vermeer', 'Fillmore', 'Firth', 'MQM']) {
    assert.ok(skill.includes(name), `${name} 이론 앵커`)
  }
})

test('writing-korean: 인접 결함의 경계를 별도로 가른다', () => {
  const start = skill.indexOf('## 경계가 헷갈리는 지점')
  assert.ok(start > 0, '경계 절 존재')
  const body = skill.slice(start, skill.indexOf('\n## ', start + 1))
  assert.ok(body.includes('직역'), '직역과 의미 선택 오류의 경계')
  assert.ok(body.includes('과잉 교정'), '정착 표현을 고치는 실패 모드')
})

test('writing-korean: 생성 결함 규칙이 폐기됐다 (원문 없는 결함은 다루지 않는다)', () => {
  // MQM·스코포스가 원문 대비 평가 틀이라 원문 없는 생성 결함은 이 스킬 범위 밖이다.
  for (const gone of ['슬롭', '## Rule 5', '## Rule 6', '## Rule 7', '분류사']) {
    assert.ok(!skill.includes(gone), `${gone} 폐기됨`)
  }
})

test('writing-korean: 기획 스킬 참조 잔재 없음 (planning 삭제)', () => {
  assert.ok(!skill.includes('planning-korean-writing'), '삭제된 스킬 참조 금지')
})

test('writing-korean: references 읽기 트리거의 링크가 실재한다', () => {
  const links = [...skill.matchAll(/\]\((references\/[^)]+)\)/g)].map(m => m[1])
  assert.ok(links.length > 0, '참조 링크 존재')
  for (const rel of new Set(links)) {
    const p = new URL(`../skills/writing-korean/${rel}`, import.meta.url)
    assert.ok(existsSync(p), `${rel} 실재`)
  }
})
