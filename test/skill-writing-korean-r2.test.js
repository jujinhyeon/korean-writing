import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const skill = readFileSync(new URL('../skills/writing-korean/SKILL.md', import.meta.url), 'utf8')

function r2Body() {
  const start = skill.indexOf('## Rule 2.')
  const next = skill.indexOf('\n## ', start + 1)
  return skill.slice(start, next === -1 ? undefined : next)
}

test('Rule 2: 은유 직역 항목이 두 처방을 독자로 가른다', () => {
  const body = r2Body()
  assert.ok(body.includes('관용 은유'), '은유 직역 항목 존재')
  assert.ok(body.includes('독자로 정한다'), '1차 판단 기준이 독자')
})

test('Rule 2: 독자를 알 수 없을 때의 폴백이 레지스터로 닫힌다', () => {
  const body = r2Body()
  assert.ok(body.includes('독자를 알 수 없으면'), '폴백 조건')
  assert.ok(body.includes('레지스터로 대신 판단한다'), '폴백 기준')
  assert.ok(body.includes('나머지 레지스터는 전부'), '목록이 닫힘')
})
