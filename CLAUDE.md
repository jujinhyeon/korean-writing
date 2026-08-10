# korean-writing: 작업 지침

에이전트에게 한국어 글쓰기 지침을 제공하는 Claude Code 플러그인. 핵심 산출물은
`skills/writing-korean/SKILL.md`(규칙 SoT), `lib/prose-checks.js`(결정론 규칙 검사),
훅 2개(`hooks/check-written-file.mjs`, `hooks/inject-rules.mjs`).

## 용어
- 사용자 대면 이름·문서에 "산문(prose)" 표현 금지. 도메인 용어는 "한국어 글쓰기"다.
  코드 내부 식별자(`lib/prose-*.js`)는 churn 방지를 위해 유지.

## 규칙 SoT
- 규칙 본문은 `skills/writing-korean/SKILL.md` 한 곳. README는 참조만 한다.
- 결정론 규칙은 markdown 규칙(Rule 1 표) ↔ `lib/prose-checks.js` 정규식 2곳 동기화. 한쪽 수정 시 양쪽.
- `skills/writing-korean/SKILL.md` 본문에 결정론 규칙 위반 리터럴(em dash 문자 등)을 넣지 마라.
  테스트가 검사하고, 훅이 자기 파일에서 오탐한다. em dash는 "U+2014"로 표기.
- repo의 모든 한국어 문서가 결정론 규칙을 자기 준수한다. 예외 문서는 없다. 딥리서치 리포트
  3건도 v3.0.0에서 전량 교정했다. 인용 원문은 인용 블록에 두어 보존한다.

## 훅 원칙
- 두 갈래로 나눈다. 파일(PostToolUse `check-written-file`)은 저장물을 사후 검사·교정하고,
  응답(SessionStart·SubagentStart `inject-rules`)은 결정론 규칙을 시작 시 주입해 사전 유도한다.
  응답을 사후 차단하지 않는다. 나간 응답은 되돌릴 수 없어 통제 대상이 아니다.
- 주입은 메인 루프와 서브에이전트 양쪽에 건다. SessionStart는 서브에이전트에 안 걸린다.
  실측(2026-08-07)에서 서브에이전트가 한국어 산출량의 46%를 내면서 위반의 78%를 냈고,
  주입군 대 비주입군이 만 한글자당 6.52 대 27.21이었다. 그 구멍을 SubagentStart가 막는다.
- 두 이벤트의 출력 계약이 다르다. SessionStart는 plain stdout이 컨텍스트가 되지만
  SubagentStart는 `hookSpecificOutput.additionalContext`(JSON)를 요구한다(공식 docs가
  stdout 예외로 UserPromptSubmit·UserPromptExpansion·SessionStart만 열거). 규칙 본문은
  `RULES` 상수 하나이고 감싸는 형식만 갈린다. JSON을 낼 땐 stdout에 다른 텍스트를 섞지 않는다.
- fail-open: stdin 파싱 실패·파일 없음이면 exit 0 (세션을 막지 않는다). SessionStart는
  exit 2도 비차단이라(공식 docs) 세션을 못 막는다. stdin을 못 읽으면 SessionStart로 보고
  plain stdout을 낸다. TTY 실행 시 stdin을 읽지 않아 멈추지 않는다.
- 검사는 결정론 규칙만. 판단이 필요한 규칙(번역투·만연체)은 훅으로 강제하지 않는다(오탐 노이즈).
- 주입 내용: Rule 1 목록은 `S1_PATTERNS`에서 파생한다. 나머지는 큐레이션한 하드코딩이고
  규칙 본문의 「판정 절차」 1~3단계와 Rule 2에 대응한다. 고칠 땐 그쪽도 함께 본다. 주입은
  게이트가 아니라 오탐 비용이 없어 결정론 규칙을 넘어 방어한다. 반면 파일 훅(PostToolUse)은 게이트라
  결정론 규칙만 검사한다.
- 주입에 중립 동사 대체안과 정착 결합 통과 규정을 함께 넣는다. 프레임 어긋남만 알리면
  "화면을 그린다" 같은 굳은 결합까지 고쳐 과잉 교정이 된다.
- 예외는 파일이 아니라 구간이다. `stripExempt`가 코드(펜스·인라인)와 인용 블록(`>` 줄)만
  뺀다. 인용을 빼는 이유는 영어 논문 인용의 세미콜론·em dash를 규칙대로 고치면 인용이
  날조되기 때문이다(Rule 4). 파일 단위 opt-out은 v3.0.0에서 없앴다. 한글 없는 파일·코드
  파일은 자동 통과.

## 코드 패턴
- 문서 속 코드 예시는 펜스 블록(```)으로 쓴다. 4칸 들여쓰기 블록은 `stripCode`가
  제외하지 않아 코드 속 세미콜론을 훅이 결정론 규칙로 오탐한다.
- `/g` 정규식으로 존재 여부 판단 시 `.test()` 금지(`lastIndex` 상태 버그)
  → `(str.match(re) || []).length` 사용.

## 테스트·실행
- `node --test`. 훅 테스트는 spawnSync로 실제 스크립트를 실행해 exit code·stderr를 검증한다.
- node 실행 전 `nvm use`(`.nvmrc` = Node 24). fresh 셸은 PATH에 v22를 잡는다.

## 마켓플레이스·버전 관리
- 버전 불변식: **SoT = `plugin.json`** → `package.json` 미러 → `CHANGELOG.md` 항목(한국어,
  Keep a Changelog) → `v{version}` 태그. `marketplace.json`엔 version 필드를 넣지 않는다
  (plugin.json 값을 조용히 override해 stale 버전을 가린다).
