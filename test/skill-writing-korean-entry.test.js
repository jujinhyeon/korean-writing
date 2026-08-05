import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const skill = readFileSync(new URL('../skills/writing-korean/SKILL.md', import.meta.url), 'utf8')

function entryBody() {
  const start = skill.indexOf('## 상황별 진입')
  const next = skill.indexOf('\n## ', start + 1)
  return skill.slice(start, next === -1 ? undefined : next)
}

test('writing-korean: description이 교정 요청을 한국어와 영어 양쪽에서 받는다', () => {
  for (const t of ['한글 교정', 'AI 냄새 제거', '번역투 고쳐', '한글 다듬어', '문장 자연스럽게']) {
    assert.ok(skill.includes(t), `${t} 트리거`)
  }
  assert.ok(skill.includes('Use when writing or fixing Korean text'), '영문 서술이 교정을 덮는다')
})

test('writing-korean: 상황별 진입 절이 판정 순서를 먼저 적는다', () => {
  assert.ok((skill.match(/##\s*상황별 진입/g) || []).length === 1, '상황별 진입 절 하나')
  const body = entryBody()
  assert.ok(body.includes('고쳐 달라고 했는가'), '판정 기준이 의도 기준')
  assert.ok(body.includes('planning-korean-writing'), '기획 스킬 인계 갈래')
  assert.ok(body.indexOf('판정 순서') < body.indexOf('- **딸려 온 텍스트'), '순서가 갈래보다 앞')
})

test('writing-korean: 쓰는 갈래와 기획 인계 갈래가 같은 기준으로 갈린다', () => {
  const body = entryBody()
  assert.ok(body.includes('하나 이하일 때'), '쓰는 갈래 조건')
  assert.ok(body.includes('둘 이상이 안 드러날 때'), '기획 인계 조건')
  assert.ok(body.includes('핵심 메시지'), '기획 스킬 게이트와 같은 3항목')
})

test('writing-korean: 고치는 갈래가 보존 의무와 출력 계약을 진다', () => {
  const body = entryBody()
  assert.ok(body.includes('있는 그대로 남기고 표현만 고친다'), '보존 의무')
  assert.ok(body.includes('요청이 저장을 명시했을 때만 만든다'), '새 파일 생성 조건')
  assert.ok(body.includes('덮어쓸 때는 그 전에 확인을 받는다'), '덮어쓰기 확인')
})
