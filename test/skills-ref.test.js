import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

// skills-ref는 agentskills.io 공식 레퍼런스 검증기(Python)다. 선택 도구라 의존성으로 잡지
// 않는다. 설치돼 있으면 돌리고 없으면 건너뛴다. 설치법은 CONTRIBUTING.md 참조.
const SKILLS = ['writing-korean', 'fixing-korean-text', 'planning-korean-writing']

const probe = spawnSync('skills-ref', ['--help'], { encoding: 'utf8' })
const installed = probe.status === 0
const skip = installed ? false : 'skills-ref 미설치 (선택 도구). 설치법은 CONTRIBUTING.md'

test('skills-ref validate: 스킬 셋이 agentskills 규격을 통과한다', { skip }, () => {
  for (const name of SKILLS) {
    const dir = fileURLToPath(new URL(`../skills/${name}`, import.meta.url))
    const r = spawnSync('skills-ref', ['validate', dir], { encoding: 'utf8' })
    assert.equal(r.status, 0, `${name} 검증 실패:\n${r.stdout}${r.stderr}`)
  }
})
