# korean-writing

korean-writing은 에이전트에 한국어 글쓰기 지침을 제공하는 Claude Code 플러그인이다.
에이전트는 이 저장소를 수정하기 전에 규칙의 정본과 검사 및 주입 훅의 역할을 확인한다.

- `skills/writing-korean/SKILL.md`: 규칙 SoT
- `lib/prose-checks.js`: 결정론 규칙 검사
- `hooks/check-written-file.mjs`: 파일 검사(PostToolUse)
- `hooks/inject-rules.mjs`: 규칙 주입(SessionStart·SubagentStart)

## 사용자 대면 용어

사용자 대면 이름과 문서에 "산문(prose)"을 쓰지 않는다.
도메인 용어는 "한국어 글쓰기"다.
코드 식별자(`lib/prose-*.js`)는 불필요한 대규모 코드 변경을 막기 위해 유지한다.

## 규칙 SoT

규칙 본문은 `skills/writing-korean/SKILL.md` 한 곳에서만 고친다.
README와 훅 주입은 참조다.

### 동기화

결정론 규칙은 다음 두 곳을 함께 고친다.

- `skills/writing-korean/SKILL.md`: Rule 1 표
- `lib/prose-checks.js`: `S1_PATTERNS` 정규식

### 자기 준수

repo의 모든 한국어 문서는 결정론 규칙을 지킨다.
예외 문서는 없다.
`SKILL.md` 본문에 위반 리터럴을 넣지 않는다.
em dash는 "U+2014"로 표기한다.
인용 원문은 인용 블록에 두어 보존한다.

## 훅의 역할

파일 훅은 저장물을 사후 검사한다.
주입 훅은 시작 시 규칙을 컨텍스트에 넣어 사전 유도한다.
응답은 사후 차단하지 않는다.

### 검사 범위

파일 훅은 게이트이므로 결정론 규칙만 검사한다.
번역투와 만연체처럼 판단이 필요한 규칙은 오탐 노이즈 때문에 강제하지 않는다.
주입은 게이트가 아니며 결정론 규칙 밖의 문제도 방어한다.

### 주입 대상

주입은 메인 루프와 서브에이전트 양쪽에 건다.
SessionStart는 서브에이전트에 걸리지 않는다.
2026-08-07 실측에서 주입군 대 비주입군이 만 한글자당 6.52 대 27.21이었다.
전수조사 근거는 CHANGELOG 2.1.0에 있다.

### 출력 계약

규칙 본문은 `RULES` 상수 하나로 관리하고 출력 형식만 달리한다.

- SessionStart: plain stdout
- SubagentStart: `hookSpecificOutput.additionalContext`(JSON)

JSON을 낼 땐 stdout에 다른 텍스트를 섞지 않는다.

### fail-open

stdin 파싱에 실패하거나 파일이 없으면 exit 0으로 세션을 막지 않는다.
stdin을 읽지 못하면 SessionStart로 보고 plain stdout을 낸다.
TTY 실행 시 stdin을 읽지 않는다.

### 주입 본문

Rule 1 목록은 `S1_PATTERNS`에서 파생한다.
나머지는 큐레이션한 하드코딩이며 「판정 절차」 1~3단계와 Rule 2에 대응한다.
중립 동사 대체안과 정착 결합 통과 규정을 함께 넣는다.
프레임 어긋남만 알리면 "화면을 그린다" 같은 굳은 결합까지 고쳐 과잉 교정이 된다.

### 예외 구간

예외는 파일이 아니라 구간이다.
`stripExempt`는 코드(펜스·인라인)와 인용 블록(`>` 줄)만 뺀다.
인용의 세미콜론과 em dash를 규칙대로 고치면 인용이 날조된다(Rule 4).
파일 단위 opt-out은 v3.0.0에서 없앴다.
한글 없는 파일과 코드 파일은 자동 통과한다.

## 코드 패턴

문서 속 코드 예시는 펜스 블록으로 쓴다.
4칸 들여쓰기 블록은 `stripCode`가 제외하지 않아 훅이 오탐한다.
`/g` 정규식으로 존재 여부를 볼 때 `.test()`를 쓰지 않는다(`lastIndex` 상태 버그).
`(str.match(re) || []).length`를 쓴다.

## 테스트 실행

```bash
nvm use
node --test
```

fresh 셸은 PATH에 v22를 잡으므로 `nvm use`를 먼저 한다(`.nvmrc` = Node 24).
훅 테스트는 spawnSync로 실제 스크립트를 실행해 exit code와 stderr를 검증한다.

## 버전 관리

SoT는 `.claude-plugin/plugin.json`의 `version`이다.

- `package.json`: 미러
- `CHANGELOG.md`: 한국어 항목(Keep a Changelog)
- `v{version}`: 태그

`marketplace.json`엔 version 필드를 넣지 않는다.
`marketplace.json`의 version 필드는 plugin.json 값을 조용히 override해 stale 버전을 가린다.
