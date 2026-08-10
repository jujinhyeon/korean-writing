import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const skill = readFileSync(new URL('../skills/writing-korean/SKILL.md', import.meta.url), 'utf8')

function stepBody(n) {
  const start = skill.indexOf(`### ${n}단계.`)
  const next = skill.indexOf('\n### ', start + 1)
  return skill.slice(start, next === -1 ? skill.indexOf('\n## ', start + 1) : next)
}

test('0단계: 목적이 용어 보존과 뜻 환원을 가른다', () => {
  const body = stepBody(0)
  assert.ok(body.includes('레지스터'), '판단 기준이 레지스터')
  assert.ok(body.includes('그대로 남긴다'), '용어 보존 갈래')
  assert.ok(body.includes('뜻으로 되돌린다'), '환원 갈래')
})

test('0단계: 용어를 남기는 레지스터 목록이 닫힌다', () => {
  const body = stepBody(0)
  assert.ok(body.includes('그 밖은 전부'), '폴백이 열린 채로 남지 않는다')
})

test('1단계: 의미 선택 오류는 표현 교정으로 안 닫힌다', () => {
  const body = stepBody(1)
  assert.ok(body.includes('대응어를 다시 찾는다'), '처방이 대응어 교체')
  assert.ok(body.includes('뜻이 틀렸기 때문이다'), '표현 교정이 무효인 이유')
})

test('2단계: 프레임 판정이 동사의 원래 목적어를 기준으로 선다', () => {
  const body = stepBody(2)
  assert.ok(body.includes('원래 취하는 목적어'), '판정 기준')
  assert.ok(body.includes('손으로 만질 수 있는'), '구체성 판별')
  assert.ok(body.includes('3단계로 넘긴다'), '2단계가 판정을 끝내지 않는다')
})

test('2단계: 한국어 고유 공간 은유를 과잉 차단하지 않는다', () => {
  const body = stepBody(2)
  assert.ok(body.includes('전부 결함인 것은 아니다'), '과잉 차단 방지 문장')
  for (const ok of ['앞뒤', '쌓다']) {
    assert.ok(body.includes(ok), `${ok} 통과 사례`)
  }
})

test('3단계: 정착 결합은 통과시키고 미정착만 바꾼다', () => {
  const body = stepBody(3)
  assert.ok(body.includes('이미 굳은 결합이면 통과시킨다'), '정착 통과 규정')
  assert.ok(body.includes('떠올릴 수 없으면 바꾼다'), '판정 기준')
  assert.ok(body.includes('바꾸는 쪽을 고른다'), '불확실할 때의 기본값')
})

test('3단계: 판정이 사용 빈도에 근거한다 (사전 뜻이 아니라)', () => {
  const body = stepBody(3)
  assert.ok(body.includes('사전의 뜻이 아니라 실제 사용 빈도'), '사용 기반 근거')
})
