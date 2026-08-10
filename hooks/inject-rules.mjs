#!/usr/bin/env node
// SessionStart·SubagentStart 훅: 세션 시작(startup/resume/clear/compact)과 서브에이전트
// 생성 시점마다 Rule 1(결정론 규칙) 규칙을 컨텍스트에 주입한다. 응답을 사후 차단하지 않고,
// 애초에 위반을 안 쓰도록 사전 유도한다.
//
// 두 이벤트의 출력 계약이 다르다. SessionStart는 plain stdout이 그대로 컨텍스트에 실리지만
// (공식 docs: "stdout is added as context"), SubagentStart는 그 예외 목록에 없고
// hookSpecificOutput.additionalContext를 요구한다("String added to the subagent's context
// at the start of its conversation, before its first prompt"). 규칙 본문은 하나만 두고
// 감싸는 형식만 이벤트에 따라 가른다.
//
// Rule 1 목록은 규칙 SoT인 S1_PATTERNS에서 파생해 동기화 지점을 늘리지 않는다.
import { S1_PATTERNS } from '../lib/prose-checks.js'

// 이름을 백틱으로 감싼다. 이중 피동 이름엔 예시 리터럴(되어진다 등)이 들어 있어,
// stripExempt가 인라인 코드로 제외해야 주입 텍스트가 자기 결정론 규칙을 준수한다(repo 관례).
const forbidden = S1_PATTERNS.map(p => `- \`${p.name}\``).join('\n')

// 판단 규칙 쪽 주입. 결정론이 아니라 큐레이션한 소수다. 주입은 오탐을 못 내니(게이트가
// 아니다) 결정론 규칙을 넘어 방어해도 안전하다. 규칙 본문의 「판정 절차」 1~3단계와
// Rule 2에 대응하므로, 이 목록을 고칠 땐 그쪽도 함께 본다(파일 게이트는 여전히
// 결정론 규칙만 검사한다).
const RULES =
  `[korean-writing] 한국어로 글을 쓸 때 다음 패턴은 코드 블록 밖 본문에 쓰지 않는다. ` +
  `한 번만 나와도 AI 티가 확정되는 패턴이다.\n${forbidden}\n` +
  `대신 이렇게 쓴다. em dash는 쉼표·괄호·문장 분리로, 이모지는 텍스트로, ` +
  `세미콜론은 마침표로 문장을 나눠서, 이중 피동은 능동이나 단순 피동(된다·보인다·잊힌다·쓰인다)으로.\n\n` +
  `나머지 결함은 판정 절차로 거른다. 의심스러운 표현을 만나면 순서대로 태운다.\n` +
  `1. 뜻이 바뀌었나. "동의를 물린다"는 동의에 안 붙는 뜻이라 "철회한다"로 바꾼다. ` +
  `여기서 걸리면 표현을 다듬지 말고 대응어를 다시 찾는다.\n` +
  `2. 이 동사가 부르는 상황 틀이 대상과 맞나. 선다·딛는다·못박는다·걷어낸다·박아둔다·앉힌다·부른다는 ` +
  `손으로 만지는 물건의 틀을 부른다. 대상이 문서·규칙·설계·이미지처럼 형체가 없으면 3으로 넘긴다.\n` +
  `3. 한국어에서 실제로 그 결합을 쓰나. 못 쓰면 중립 동사로 바꾼다. ` +
  `명시한다·없앤다·배치한다·호출한다·하드코딩한다, 그리고 공간 명사 "자리"는 곳·지점·경우로. ` +
  `이미 굳은 결합("화면을 그린다")은 통과시킨다. 확신이 안 서면 바꾸는 쪽을 고른다.\n\n` +
  `출발어 통사 간섭도 함께 본다.\n` +
  `- 연결어미(-고·-며·-지만·-면서·-아서·-어서·-는데) 뒤 쉼표. 한국어 LLM의 최강 단일 신호다.\n` +
  `- 행위자를 주어로 세운다. "서버에 의해 처리된다"가 아니라 "서버가 처리한다".\n` +
  `- "-의" 연쇄와 이중 조사(-에서의·-으로의·-로부터의)를 절로 푼다.\n` +
  `판정 절차의 전체 단계와 근거는 writing-korean 스킬(판정 절차 0~4단계, Rule 2~Rule 4)을 따른다.\n`

// stdin은 훅 입력 JSON이다. 읽지 못해도(TTY 실행, 깨진 JSON) 세션을 막지 않는다.
// 그 경우 SessionStart로 보고 plain stdout을 낸다(fail-open).
async function readStdin() {
  if (process.stdin.isTTY) return ''
  const chunks = []
  for await (const c of process.stdin) chunks.push(c)
  return Buffer.concat(chunks).toString('utf8')
}

let event = ''
try {
  event = JSON.parse((await readStdin()) || '{}')?.hook_event_name ?? ''
} catch {
  event = ''
}

if (event === 'SubagentStart') {
  // JSON을 낼 때 stdout에 다른 텍스트가 섞이면 파싱이 깨진다(공식 docs).
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: { hookEventName: 'SubagentStart', additionalContext: RULES },
    }),
  )
} else {
  process.stdout.write(RULES)
}
