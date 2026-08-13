import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = rel => readFileSync(new URL(`../${rel}`, import.meta.url), 'utf8')

const README = read('README.md')
const SKILL = read('skills/writing-korean/SKILL.md')
const INJECTOR = read('hooks/inject-rules.mjs')
const GAP_AUDIT = read('docs/im-not-ai-갭-심사.md')

test('Rule 1 설명은 플러그인의 기계 검사 정책으로 한정한다', () => {
  for (const [name, text] of [['README', README], ['SKILL', SKILL], ['injector', INJECTOR]]) {
    assert.match(text, /플러그인.*기계 검사|기계 검사.*플러그인/, `${name}: 플러그인 정책 한정`)
    assert.ok(!text.includes('AI 티가 확정'), `${name}: AI 티 확정 단정 없음`)
    assert.ok(!text.includes('오탐이 구조적으로 0에 수렴'), `${name}: 오탐률 단정 없음`)
  }
})

test('README와 SKILL은 출발어 간섭 범위와 갭 심사의 역사성을 밝힌다', () => {
  for (const [name, text] of [['README', README], ['SKILL', SKILL]]) {
    assert.ok(text.includes('일반 생성 결함'), `${name}: 일반 생성 결함 범위`)
    assert.match(text, /조사 이력|역사 기록/, `${name}: 갭 심사 역할`)
  }
})

test('갭 심사는 이중 피동과 Rule 1 네 종이 당시 상태임을 밝힌다', () => {
  assert.match(GAP_AUDIT, /A-8.*당시.*Rule 1.*v3\.0\.0.*제거/s)
  assert.match(GAP_AUDIT, /결정론 규칙 4종.*당시.*v3\.0\.0.*제거/s)
})
