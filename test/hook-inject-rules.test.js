import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { S1_PATTERNS, detectS1, stripExempt } from '../lib/prose-checks.js'

const SCRIPT = new URL('../hooks/inject-rules.mjs', import.meta.url).pathname

function run() {
  // SessionStart 훅은 stdin JSON을 받지만 이 스크립트는 무시하고 상수를 print한다.
  return spawnSync('node', [SCRIPT], {
    input: JSON.stringify({ hook_event_name: 'SessionStart', source: 'startup' }),
    encoding: 'utf8',
  })
}

test('exit 0 + stdout에 Rule 1 규칙을 주입한다', () => {
  const r = run()
  assert.equal(r.status, 0)
  assert.ok(r.stdout.includes('[korean-writing]'), '식별 프리픽스')
})

test('S1_PATTERNS 이름을 모두 담는다 (SoT 파생, 개수 비의존)', () => {
  const r = run()
  for (const p of S1_PATTERNS) {
    assert.ok(r.stdout.includes(p.name), `주입에 "${p.name}" 포함`)
  }
})

test('판정 절차 1~3단계를 주입한다 (목록이 아니라 절차)', () => {
  const out = run().stdout
  for (const anchor of ['뜻이 바뀌었나', '상황 틀이 대상과 맞나', '실제로 그 결합을 쓰나']) {
    assert.ok(out.includes(anchor), `판정 단계 "${anchor}" 포함`)
  }
})

test('프레임 어긋난 동사와 중립 동사 대체를 함께 준다', () => {
  const out = run().stdout
  for (const anchor of ['못박는다', '걷어낸다', '앉힌다', '명시한다', '배치한다', '호출한다']) {
    assert.ok(out.includes(anchor), `판정 신호 "${anchor}" 포함`)
  }
  assert.ok(out.includes('통과시킨다'), '정착 결합 과잉 차단 방지')
})

test('출발어 통사 간섭 신호도 주입한다 (연결어미 쉼표·행위자 주어)', () => {
  const out = run().stdout
  for (const anchor of ['연결어미', '에 의해', '행위자를 주어로']) {
    assert.ok(out.includes(anchor), `간섭 신호 "${anchor}" 포함`)
  }
})

test('폐기된 생성 결함 신호는 주입하지 않는다', () => {
  const out = run().stdout
  for (const gone of ['결론적으로', '분류사', '슬롭']) {
    assert.ok(!out.includes(gone), `${gone} 폐기됨`)
  }
})

test('주입 텍스트 자체가 결정론 규칙을 준수한다 (자기 위반 없음)', () => {
  const violations = detectS1(stripExempt(run().stdout))
  assert.equal(violations.length, 0, `주입 텍스트에 결정론 규칙 위반: ${JSON.stringify(violations)}`)
})

// SubagentStart는 plain stdout이 컨텍스트로 가지 않는다. 공식 docs가 stdout 예외로
// UserPromptSubmit·UserPromptExpansion·SessionStart만 열거하고, SubagentStart는
// hookSpecificOutput.additionalContext를 요구한다.
function runSub(agentType = 'general-purpose') {
  return spawnSync('node', [SCRIPT], {
    input: JSON.stringify({
      hook_event_name: 'SubagentStart',
      session_id: 'abc123',
      agent_id: 'agent-abc123',
      agent_type: agentType,
    }),
    encoding: 'utf8',
  })
}

test('SubagentStart: additionalContext JSON으로 낸다 (plain stdout 아님)', () => {
  const r = runSub()
  assert.equal(r.status, 0)
  const out = JSON.parse(r.stdout)
  assert.equal(out.hookSpecificOutput.hookEventName, 'SubagentStart')
  assert.ok(out.hookSpecificOutput.additionalContext.includes('[korean-writing]'), '규칙 본문 포함')
})

test('SubagentStart와 SessionStart가 같은 규칙 본문을 낸다 (SoT 하나)', () => {
  assert.equal(JSON.parse(runSub().stdout).hookSpecificOutput.additionalContext, run().stdout)
})

test('SubagentStart 출력이 additionalContext 상한 10,000자 안이다', () => {
  assert.ok(JSON.parse(runSub().stdout).hookSpecificOutput.additionalContext.length < 10000)
})

test('fail-open: stdin이 깨져도 exit 0 + SessionStart 동작 (세션을 막지 않는다)', () => {
  const r = spawnSync('node', [SCRIPT], { input: '{not json', encoding: 'utf8' })
  assert.equal(r.status, 0)
  assert.ok(r.stdout.includes('[korean-writing]'), '폴백은 plain stdout')
})
