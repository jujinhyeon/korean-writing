# Changelog


이 프로젝트의 주요 변경 사항을 기록한다.
형식은 [Keep a Changelog](https://keepachangelog.com/ko/1.1.0/)를 따른다.
버전 체계는 [SemVer](https://semver.org/lang/ko/)를 따른다.

권위 버전은 `.claude-plugin/plugin.json`의 `version`이며, `package.json`이 이를 미러링한다.
버전을 범프할 때마다 이 파일에 항목을 추가한다.

## [Unreleased]

## [3.0.2] - 2026-08-19

Git이 추적하는 Markdown 문서를 자연스러운 한국어 기술 문서로 다시 썼다.
문서가 기록한 사실과 결정, 인용 원문, 규칙의 의미는 바꾸지 않았다.
훅과 `lib/prose-checks.js`도 그대로다.

### Added
- `docs/designs/DESIGN-0001-markdown-rewrite.md`.
  이번 재작성의 범위, 제외 범위, 문서 유형별 작성 기준을 담았다.

### Changed
- README, CONTRIBUTING, NOTICE, CHANGELOG의 본문을 독자와 목적에 맞게 다시 썼다.
- `skills/writing-korean/SKILL.md`와 참조 문서 세 종의 문장을 한 줄에 하나씩 나눴다.
  Rule 1 표와 `lib/prose-checks.js`의 `S1_PATTERNS`는 동기화된 상태 그대로다.
- `theory-korean.md`의 수치 절을 근거 유형별 소제목으로 나눴다.
  불릿 중첩으로 분류하던 부분이다.
- 설계와 계획 문서, 조사 기록의 본문을 다시 썼다.
  절 구조와 기록한 결정은 그대로 뒀다.
- `test/fixtures/golden-reference.md`의 "산문 검사"를 "한국어 글쓰기 검사"로 바꿨다.
  사용자 대면 용어 규칙에 맞췄다.

## [3.0.1] - 2026-08-13

Rule 1을 "한 번만 나와도 AI 티가 확정되는 패턴"이라고 적어 왔다.
근거 없는 단정이었다.
인간이 쓴 글에도 세미콜론과 em dash는 나온다.
이 플러그인은 그 빈도를 측정한 적이 없다.
Rule 1은 언어 보편의 문체 판정이 아니라 이 플러그인이 기계 검사 대상으로 고른 표기 패턴이다.
문서와 주입 문구를 그렇게 고쳤다.
훅의 검사 대상과 동작은 그대로다.

문서 서식도 지침에 맞췄다.
종결 방식, 한 줄에 한 문장, 불릿 용도를 정리하고 다이어그램을 더했다.

### Added
- README와 SKILL.md에 Mermaid 다이어그램.
  훅 3종의 발동 시점과 판정 절차 0~4단계의 분기를 나타낸다.
  2단계에서 걸린 표현이 3단계를 통과하는 갈래도 여기서 드러난다.
- `test/slop-documentation.test.js`. Rule 1의 한정 설명이 README, 스킬, 주입 문자열 세 곳에 있는지 검사한다.
  제거 대상 단정문이 그 세 곳에 없는지도 검사한다.
  갭 심사를 조사 이력으로 설명하는지도 함께 본다.
- `docs/specs/SPEC-0002-ai-slop-documentation.md`. 이번 교정의 범위, 제외 범위, 완료 판정을 담았다.
- `AGENTS.md`. 프로젝트 에이전트 지침을 이 파일로 옮기고 `CLAUDE.md`는 참조만 한다.

### Changed
- Rule 1 설명을 플러그인의 기계 검사 정책으로 한정했다.
  "AI 티가 확정"과 "오탐이 구조적으로 0에 수렴"을 README, SKILL.md, `hooks/inject-rules.mjs`에서 뺐다.
- 다루는 범위를 출발어 간섭으로 명시했다.
  출력 패턴으로 간섭을 판단하되 실제 출발어를 확정하지는 않는다고 적었다.
  출발어 간섭으로 설명할 수 없는 일반 생성 결함은 이 플러그인의 평가 범위 밖이라고 적었다.
- 갭 심사를 역사 기록으로 표기했다.
  A-8 이중 피동 행과 수입 결과 요약에 당시 상태와 v3.0.0 제거 사실을 병기했다.
- 문서 종결을 "~한다"로 통일했다.
  README의 존댓말 36곳과 SKILL.md의 명령형 6곳을 바꿨다.
- SKILL.md의 Rule 2~Rule 4 「처방」을 불릿에서 평서문으로 풀었다.
  「경계가 헷갈리는 지점」의 세 항목은 소제목으로 올렸고 3단계 판정 예시는 표로 바꿨다.
- 한 줄에 한 문장으로 맞췄다.
  README, CONTRIBUTING.md, SKILL.md, SPEC-0002에서 한 줄에 여러 문장이 몰린 곳과 하드랩을 정리했다.

### Fixed
- CONTRIBUTING.md의 조사 오타.
  "결정론 규칙로"를 "결정론 규칙으로"로 고쳤다.
- README의 판정 절차 표에서 "용어를 남길 자리"를 "곳"으로 바꿨다.
  스킬 3단계가 "자리"를 곳·지점·경우로 바꾸라고 규정하는데 README가 그것을 어기고 있었다.

## [3.0.0] - 2026-08-10

규칙이 목록이라 목록 밖을 못 잡았다.
블랙리스트에 동사를 더할수록 한국어 고유 은유("쌓다", "앞뒤")까지 막는다.
정착한 표현("화면을 그린다")과 안 굳은 표현("이미지를 앉힌다")을 가르지도 못했다.
그래서 규칙 SoT를 목록에서 판정 절차로 바꿨다.
절차는 목록에 없는 표현에도 돈다.

범위도 좁혔다.
새 절차가 딛는 MQM과 Skopos는 원문 대비 평가 틀이라 옮길 원문이 없는 생성 결함에는 안 맞는다.
AI슬롭과 글 구성과 서식 규칙을 폐기하고 출발어 간섭 계열만 남겼다.

### Added
- 판정 절차 0~4단계.
  목적(Skopos) → 뜻(의미 선택) → 상황 틀(프레임 의미론) → 결합(연어·사용 기반) → 분류와 교정(MQM) 순서로 태운다.
  앞 단계에서 걸리면 거기서 고치고 멈춘다.
  2단계가 판정을 끝내지 않고 3단계로 넘겨, 프레임이 어긋나도 이미 굳은 결합은 통과시킨다.
- Rule 2~Rule 4에 「판정」 슬롯.
  표에 없는 사례의 최종 기준을 한 줄로 준다.
- 「경계가 헷갈리는 지점」 절.
  직역과 의미 선택 오류와 연어 부적합이 같은 낱말에서 갈리는 지점을 가른다.
- `references/theory-translation.md`. Skopos(Reiß·Vermeer 1984), 프레임 의미론(Fillmore 1982), 연어(Firth 1957·Halliday 1966·Sinclair 1991), 사용 기반 언어학, MQM 2.0, Baker의 번역 보편소, Vinay·Darbelnet 1958, 개념적 은유와 이미지 스키마.

### Changed
- 규칙 축이 Rule 1~Rule 7에서 Rule 1~Rule 4로 재편됐다.
  Rule 1(결정론)은 그대로이다.
  Rule 2는 출발어 통사 간섭, Rule 3은 문장 구조, Rule 4는 일관성·정직이다.
- `hooks/inject-rules.mjs`의 주입 본문이 신호 목록에서 판정 절차 1~3단계로 바뀌었다.
  중립 동사 대체안과 정착 결합 통과 규정을 함께 넣어 과잉 교정을 막는다.
- MQM 차원 이름을 현행 명세로 맞췄다.
  themqm.org 공식 typology를 직접 확인했다.
  MQM 1.0의 Fluency가 2.0에서 Linguistic Conventions로 개명된 사실을 근거에 적었다.

### Removed
- 결정론 규칙에서 이중 피동을 뺐다.
  Rule 1은 표기 3종(em dash·이모지·세미콜론)만 남는다.
  게이트 자격 기준 2가지를 다 못 맞췄다.
  첫째, repo가 가진 유일한 정량 근거(방원 2024, 2022년 신문 말뭉치)는 배격론을 지지하지 않는다.
  그 논문의 논지가 이중 피동에 역동성· 피영향성 의미 기능이 있다는 쪽이다.
  2차 보강 리포트가 그 사실을 이미 적어뒀다.
  배격론의 1차 출처는 확보된 적이 없다.
  둘째, 인간 신문에서 `보여지다` 333문장·`잊혀지다` 288문장이 나오므로 "한 번만 나와도 AI 티가 확정된다"가 성립하지 않고, LLM 대비 과다 사용 측정도 없다.
  덧붙여 정규식이 피동 어간과 사동 어간을 구분하지 못해 `밝혀지다`·`알려지다`·`옮겨지다`· `그려지다`·`좁혀지다`·`여겨지다`를 전부 위반으로 잡았다.
  판정 근거는 `references/theory-korean.md`의 「이중 피동을 게이트에서 뺀 이유」에 남겼고, 다시 넣으려면 무엇을 먼저 닫아야 하는지도 거기 적었다.
- 파일 단위 검사 우회 `korean-writing:ignore` 마커.
  `text.includes`로 판정해 마커를 본문에서 언급하기만 해도 그 문서 전체가 검사에서 빠졌다.
  README·CONTRIBUTING·CLAUDE.md가 실제로 그 상태였다.
  대신 `stripExempt`가 인용 블록(`>` 줄)을 코드처럼 제외해, 예외를 파일이 아니라 구간으로 좁혔다.
  인용 밖 본문은 같은 파일에서도 검사받는다.
- `planning-korean-writing` 스킬.
  스킬 1개와 훅 2개만 남는다.
- AI슬롭 규칙(슬롭 어휘군, 형식명사, 문두 접속사, hedging, rule of three, 균일한 리듬).
- 글 구성·전개 규칙과 서식·강조 절제 규칙.
  분류사 앞 숫자 표기도 여기 딸려 빠졌다.
- `references/theory-diagnosis.md`와 `references/theory-repair.md`. 담고 있던 Orwell, Sword, Hyland, Williams, Gopen, Flower가 전부 폐기된 규칙의 앵커였다.

### Fixed
- 저장소의 한국어 문서를 전량 자기 준수로 맞췄다.
  옛 마커로 검사를 피하던 8개 파일에서 em dash 118건, 이모지 39건, 세미콜론 4건, 이중 피동 10건을 교정했다.
  영어 원문 인용과 이중 피동 어형 데이터는 뜻이 바뀌지 않게 백틱으로 감싸 보존했다.
- `stripCode`를 `stripExempt`로 개명했다.
  코드만 빼던 함수가 인용도 빼게 돼 이름이 실제 동작과 어긋났다.
- Baker의 normalization 정의를 바로잡아 근거에 실었다.
  표준 정의는 "도착어의 전형적 패턴에 과잉 순응해 원문의 특이성을 평탄하게 만드는 경향"이다.
  도착어 능력 부족으로 생기는 어색한 분포는 Baker가 1993년 각주에서 translationese로 따로 구분했다.

## [2.1.0] - 2026-08-07

세션 로그 전수조사에서 2가지가 드러났다.
규칙이 잡지 못하는 은유가 반복됐고 주입이 닿지 않는 자리가 있었다.
서브에이전트는 한국어 산출량의 46%를 내면서 위반의 78%를 냈는데 SessionStart 주입을 받지 않는다.
그 구멍을 SubagentStart로 막았다.
실측으로 확인한 은유 2종과 숫자 표기를 규칙에 넣었다.
규칙 이름의 약칭도 걷어냈다.

### Added
- SubagentStart 훅.
  서브에이전트가 뜰 때마다 `hooks/inject-rules.mjs`가 같은 규칙을 넣는다.
  matcher를 걸지 않아 모든 `agent_type`에 적용된다.
  SessionStart는 plain stdout이 컨텍스트가 되지만 SubagentStart는 `hookSpecificOutput.additionalContext`(JSON)를 요구해, 규칙 본문은 `RULES` 상수 하나로 두고 감싸는 형식만 이벤트에 따라 가른다.
- Rule 4에 물리 동작 은유 항목.
  규칙·설계·근거처럼 형체가 없는 것에 "선다", "딛는다", "못박는다", "걷어낸다", "박아둔다"를 얹지 않는다.
  영어 원문 없이도 나오므로 Rule 2의 은유 직역과 기전이 다르다.
- Rule 4 슬롭 어휘군에 「물리 동작 은유」와 「공간 명사 반복」 2행.
- Rule 7에 분류사 앞 숫자 표기.
  "세 가지"가 아니라 "3가지"이다.
  수사만 남기지 않는다 ("이유는 셋이다"가 아니라 "이유는 3가지다").
  굳은 표현("둘 다", "한 번")은 예외다.
- SessionStart·SubagentStart 주입의 판단 규칙 신호를 4항목에서 6항목으로.
  물리 동작 은유와 분류사 앞 숫자 표기를 더했다.

### Changed
- 규칙 이름을 `R1`~`R7`에서 `Rule 1`~`Rule 7`로.
  약칭이 무엇의 줄임인지 문서에 없었다.
- `S1`을 `결정론 규칙`으로, `비-S1`을 `판단 규칙`으로, `S2`를 `번역투 표지`로 바꿔 약칭을 없앴다.
  `S1`은 Rule 1과 같은 것을 가리키는 두 번째 이름이었다.
  코드 식별자 (`S1_PATTERNS`, `detectS1`, `S2_MARKERS`, `countS2`)는 export API라 그대로 둔다.
- 낱말 3가지를 한국어답게 고쳤다.
  `판정`을 `판단`으로, `상황별 진입`을 `상황별 갈래`와 `메타 진입`을 `메타 언급`으로, `수리 규칙`을 `교정 규칙`으로.
  `수리`는 기계와 건물에 쓰는 말이고 영어 repair를 옮기며 기계 이미지가 되살아난 사례다.
- 규범 문서의 공간 명사 `자리` 밀도를 만 한글자당 4.9에서 2.7로 낮췄다.
  실측에서 이 낱말은 노출 반향형이었다.
  최초 산출 직전 노출원의 58%가 이전 산출물 읽기였고, 빈도가 같은 대조어(`확인한`)보다 노출 선행률이 유의하게 높았다(92% 대 71%).

### Removed
- 규칙 SoT의 「경로 기준」 절.
  `references/` 상대 링크의 기준을 문서에 적던 문단이다.

## [2.0.0] - 2026-08-06

판정 점수와 표지 집계를 걷어냈다.
둘 다 표본을 넘어 일반화되지 않고 통과 여부를 가르지도 않아 읽는 쪽에 해석 부담만 남겼다.
서브에이전트를 부르는 경로도 함께 사라져 플러그인은 규칙 문서와 결정론 검사만 남는다.

### Removed
- 교정 스킬 `skills/fixing-korean-text/`. 규칙을 담지 않고 절차만 담았다.
- `agents/`의 층위별 리뷰어 셋(sentence·surface·discourse).
  교정 스킬의 다단 경로에서만 불렸다.
- 채점 렌즈 `skills/writing-korean/score-prompt.md`와 규칙 SoT의 채점 절, `references/theory-repair.md`의 채점 단위 규약.
- `lib/prose-checks.js`의 `S2_MARKERS`와 `countS2`. `proseScore` 반환에서 `s2` 필드도 뺐다.
- 명령줄 진입점 `lib/prose-cli.js`.

  대체 경로는 이렇다.
  교정은 같은 문구로 요청하면 `writing-korean`이 받고, 파일로 저장하면 PostToolUse 훅이 결정론 규칙을 강제한다.
  잃는 것도 셋이다.
  교정 시 결정론 규칙 검사와 재교정 반복이 자동으로 강제되지 않는다.
  파일로 저장하지 않는 텍스트에는 자동 게이트가 남지 않는다.
  판정 렌즈와 명령줄 진입점에는 대체 경로가 아예 없다.

### Changed
- `writing-korean`이 교정 요청을 직접 받는다.
  description의 영문 서술을 작성과 교정 양쪽으로 넓히고 한국어 트리거를 가져왔다.
  본문에 상황별 진입 절을 신설해 판정 순서와 세 갈래를 정의한다.
  고치는 갈래는 보존 의무와 출력 계약을 함께 진다.
- Rule 2 은유 직역 항목에 판정 조건을 붙였다.
  용어를 남길지 뜻으로 환원할지를 독자로 정한다.
  독자를 알 수 없으면 레지스터로 대신 판정한다.

## [1.7.0] - 2026-08-05

### Added
- 채점 렌즈 `skills/writing-korean/score-prompt.md`. 이미 쓰인 한국어 텍스트가 Rule 1~Rule 7을 지켰는지 격리 서브에이전트가 판정한다.
  집계 단위는 규칙별 이진 위반 유무다.
  독립 판정자 둘의 이진 판정은 전부 일치했고 건수와 인용 스팬만 어긋나, 건수를 비교 기준에서 뺐다.
  교정 리뷰어 3종과 역할이 다르다.
  이쪽은 판정만 하고 글을 고치지 않는다.
- 이론 근거 문서 3종(`references/theory-diagnosis.md`, `theory-repair.md`, `theory-korean.md`).
  규칙마다 어느 이론에서 왔는지 대고 파일마다 「확인 범위」 절에 무엇을 원문 대조했고 무엇을 안 했는지 밝힌다.
- `writing-korean`에 실행 계약 절(입력·주체·출력·경로 기준)과 「핵심 수리 규칙」.
  "행위자를 주어 자리에 놓고 행위를 동사로 되돌린다" 한 줄이 Rule 2의 과잉 명사화·자동 피동· 이중 조사와 Rule 4의 형식명사 의존을 함께 덮는다.
- `CONTRIBUTING.md`. 개발 환경, 선택 검증기 `skills-ref` 설치법, 규칙 수정 시 동기화 지점.
- 선택 테스트 `test/skills-ref.test.js`. agentskills.io 공식 검증기가 설치돼 있으면 돌고 없으면 건너뛴다.
- README에 `업데이트` 섹션.
  `marketplace update` + `/reload-plugins` 흐름과, add는 repo 이름·update는 마켓플레이스 이름으로 부르는 인자 차이를 안내한다.

### Changed
- Rule 2~Rule 7을 금지 목록 단독에서 **결함**과 **처방** 쌍으로 재구성했다.
  무엇이 나쁜지만 적으면 에이전트가 회피만 배우고 판단을 기르지 못한다.
- `planning-korean-writing`의 description에서 다른 스킬로의 인계 절차를 뺐다.
  description이 워크플로를 요약하면 에이전트가 본문 대신 그것을 따른다.
  인계 절차는 본문에 남아 있다.
- `writing-korean`의 description에 채점 트리거를 더했다.

## [1.6.0] - 2026-07-10

### Changed
- 응답 품질을 지키는 방식을 사후 차단에서 사전 주입으로 바꿨다.
  파일 저장물은 그대로 사후 검사·교정하되(PostToolUse), 응답은 세션 시작 때 규칙을 넣어 처음부터 안 쓰도록 유도한다.
  나간 응답은 되돌릴 수 없어 사후 차단의 실익이 정정 턴 추가에 그쳤다.

### Added
- SessionStart 훅(`inject-rules.mjs`).
  세션 시작(startup·resume·clear·compact)마다 글쓰기 규칙을 컨텍스트에 주입한다.
  Rule 1(결정론 규칙) 목록은 규칙 SoT인 `S1_PATTERNS`에서 파생하고, 빈발하는 판단 규칙 신호(연결어미 뒤 쉼표·에의해류 남용·할 수 있다 남발·결산 상투구)를 함께 넣는다.
  주입은 게이트가 아니라 오탐 비용이 없어 결정론 규칙을 넘어 방어한다.
  스킬이 로드되지 않는 기술 세션에서도 세션 무관으로 작동한다.

### Removed
- Stop 훅(`check-response.mjs`)과 그 테스트.
  한국어 응답의 결정론 규칙 위반 시 exit 2로 정지를 1회 차단하던 방식이다.
  이미 표시된 응답을 지우지 못하고 재작성 턴만 붙이던 한계로 뺐다.

## [1.5.0] - 2026-07-04

### Added
- 교정 감사 라우팅.
  `agents/`에 언어 층위별 리뷰어 3종(sentence·surface·discourse)을 번들한다.
  각 리뷰어는 격리 컨텍스트에서 자기 층위 규칙만 독립 판단해, 글을 쥔 메인의 낙관 편향을 끊는다.
  근거는 다른 세션의 subagent-driven 실측(독립 리뷰어가 자기검토였다면 통과됐을 실질 결함을 반복 검출).
- `fixing-korean-text`에 감사 모드.
  파일 모드나 철저한 교정 명시 시 세 리뷰어를 상향식 순차 파이프라인(sentence → surface → discourse)으로 디스패치한다.
  원본 무수정과 findings 유보를 규율로 둔다.
  짧은 텍스트는 단일 패스를 유지한다.

## [1.4.0] - 2026-07-03

### Added
- 3차 딥리서치 리포트(`docs/작문-딥리서치-리포트-3차-적극원칙.md`).
  좋은 글을 만드는 적극 원칙 33개 주장을 3표 적대 검증으로 확정한다(기각 3건 포함).
  1·2차에서 두 번 실패한 Zinsser 원문 인용 7건을 판본·쪽 특정으로 해소한다.
  한국어 쓰기 평가 연구 3건(이은하 2015, 조남민 2012, 김병길 2009)을 서지 특정으로 확보한다.
- Rule 6에 구성 권고 2항: 문단 하나에 화제 하나와 앞쪽 주제문(관행 30~55%를 명시해 권고로 한정), 긴 문서의 헤딩·개요·요약 신호 장치.
- planning-korean-writing에 적극 원칙 3항: 독자 사전지식 수준에 따른 응집성 조절 (McNamara 조건부), 정보성 글의 핵심 선배치(역피라미드), 브리프의 이론 기반 (Flower & Hayes 목표 네트워크).
- fixing-korean-text에 재귀 퇴고 프로세스 문장과 Zinsser 퇴고 정전 각주.

### Fixed
- planning·fixing 스킬의 규칙 범위 표기를 Rule 1~Rule 7로 갱신 (v1.3.0 동기화 누락).
- fixing-korean-text의 nvm 명령 예시를 펜스 코드 블록으로 전환.
  들여쓰기 블록은 `stripCode`가 제외하지 않아 코드 속 세미콜론을 훅이 결정론 규칙로 오탐했다.

## [1.3.0] - 2026-07-03

### Added
- Rule 7 서식·강조 절제 규칙 신설(볼드·따옴표·괄호 병기·숫자 인덱싱·콜론 부제 헤딩·헤딩 안내문·불릿 남용).
  서술형 글 기준이고 레퍼런스 문서의 목록·표는 예외로 명시한다.
- Rule 4에 슬롭 어휘군 표 9종(결산 상투구, 의의 과장, hype 수식, 열거 도입, 변환 공식, 결말 공식, 의인화 주어, 메타 진입, 균형 상투구)과 형식명사·문두 접속사·이중 완곡· 종결어미 반복·수식 중복 항목을 추가한다.
- Rule 2에 번역투 마커 표(have 직역, 자동 피동, 이중 조사, 대명사 직역, 명사 나열)와 연결어미 뒤 쉼표 규칙을 추가한다.
  연결어미 뒤 쉼표는 KatFishNet(ACL 2025) 1차 확인 수치(에세이 인간 4.10% vs LLM 19.83%)를 인용한다.
- Rule 3에 단문 일변도·쉼표 긴 절 사슬 항목을 추가한다.
- 번역투 표지 밀도 마커 4종 신설: `connectiveComma`, `haveAux`, `doubleParticle`, `conclusive`. 게이트가 아니라 카운트만 한다(결정론 규칙 훅 동작 불변).
- im-not-ai taxonomy 갭 심사 문서(`docs/im-not-ai-갭-심사.md`).
  수입/커버됨/배제/보류 판정과 1차 검증 노트(KatFishNet 확인 3건, 원본의 "KatFish 검증 lexicon" 딱지 반박, 어절 아닌 형태소 단위로 교정)를 기록한다.

### Changed
- `references/examples.md`에 Rule 2 신규 마커·Rule 3 단문 일변도·Rule 4 어휘군·Rule 7 서식 예시를 보강한다.
- NOTICE.md의 im-not-ai 귀속 범위에 v1.3.0 수입분(어휘군·패턴 선정)을 명시한다.

## [1.2.0] - 2026-07-03

### Added
- `planning-korean-writing` 스킬.
  새 한국어 글을 쓰기 전 6하원칙 브리프로 내용과 방향을 확보하고 `writing-korean`으로 인계한다.
  조건부 게이트(핵심 3항목 중 2개 이상 결손 시만 질의)라 이미 내용이 충분한 요청에는 마찰을 주지 않는다.
  브리프의 매체·레지스터 항목이 Rule 6 구성 규칙을 구동한다.
  판단 규칙이라 훅으로 강제하지 않는다.
  브리프를 파일로 저장하지 않는다(범위 선언 준수).

## [1.1.0] - 2026-07-02

### Added
- `writing-korean` Rule 6 (글 구성·전개) 판단 규칙.
  한국어 기술 글을 레지스터별로 조사해 추린 구성 규칙이다.
  장면 도입, 소제목 레지스터 맞춤(설득=질문형·레퍼런스=명사구), 병렬 항목 동일 틀, 비유, 열거 개수, 결론 응축, 매체 관용구 복제 금지.
  훅으로 강제하지 않는 판단 규칙이라 `lib/prose-checks.js` 동기화 대상이 아니다.
- `skills/writing-korean/references/examples.md` 예시 뱅크.
  Rule 2~Rule 6의 good과 나쁜 예 대조쌍을 담아 SKILL.md에서 참조한다(progressive disclosure).
  예시는 특정 매체 문장을 복제하지 않고 패턴을 드러내도록 새로 썼다.

### Fixed
- `SKILL.md` Rule 1 표의 이중 피동 예시를 인라인 코드로 감쌌다.
  평문 리터럴이 자기 파일의 결정론 규칙 훅과 자기검증 테스트를 red로 만들던 문제를 해소했다(규칙 내용은 불변, 표현만 조정).

## [1.0.0] - 2026-07-02

### Changed
- **정체성 피벗: 문서 생성 파이프라인 → 한국어 글쓰기 지침 플러그인.** "문서 생성은 deep-research로 충분하다.
  한국어 답변 생성을 지침(스킬·훅)으로 제어하는 게 맞다"는 리뷰를 수용했다.
  플러그인·repo 이름을 `korean-writing`으로 변경.
- 스킬 개명·재구성: `fix-korean-prose` → `fixing-korean-text` (공식 gerund 네이밍, "산문" 용어 제거).
  규칙 본문은 신설 `writing-korean`으로 이동하고 교정 스킬은 절차만 남김 (규칙 SoT 단일화, 복제 동기화 지점 3곳 → 2곳).

### Added
- `writing-korean` 지침 스킬: 한국어 글쓰기 규칙 SoT (Rule 1 절대 금지 결정론 규칙, Rule 2 번역투, Rule 3 문장 구조, Rule 4 슬롭 회피, Rule 5 일관성·정직.
  3표 적대 검증 딥리서치 근거 부기).
- PostToolUse 훅(`check-written-file.mjs`): 한글 텍스트 파일(.md/.markdown/.txt) 저장 시 결정론 규칙 검사, 위반 피드백.
  `korean-writing:ignore` 마커로 파일 단위 opt-out.
- Stop 훅(`check-response.mjs`): 한국어 응답(한글 20자 이상)의 결정론 규칙 위반 시 1회 재작성 유도.
  session+prompt 마커 파일로 무한 루프 방지.
- 규칙 근거 리포트 2건을 repo에 포함 (`docs/작문-딥리서치-리포트*.md`).

### Removed
- `/korean-docs` 워크플로우(생성·편집 파이프라인)와 `write-korean-docs` pre-flight 스킬.
- SessionStart 워크플로우 설치 훅(#66032 워크어라운드).
  워크플로우 소멸로 불필요.
- `lib/assign.js`, `lib/ingest.js` (워크플로우 전용).
- INSTALL.md. 표준 플러그인 설치로 단순해져 README로 통합.

### Migration
- 기존 korean-docs 설치자는 재설치가 필요하다: `claude plugin marketplace add jujinhyeon/korean-writing` 후 `claude plugin install korean-writing@korean-writing-marketplace`. (구 마켓은 `claude plugin marketplace rm korean-docs-marketplace`로 제거)
- `~/.claude/workflows/korean-docs.js`는 더 이상 관리되지 않는다.
  수동 삭제를 권장한다.

## [0.5.0] - 2026-06-25

### Changed
- **검증 구조를 전역 캡(push) → claim 선언-섹션 배정 후 per-section 검증(pull 수확)으로 재설계**: 전역 `MAX_VERIFY_TOTAL(13)` 단일 캡이 8섹션을 두고 *전역* 랭킹 경쟁시켜 상위 1~2섹션이 검증 슬롯을 독식하고 나머지 섹션이 0건으로 굶던 구조를 제거.
  이제 claim을 먼저 선언 섹션에 배정한 뒤 섹션마다 독립적으로 `MAX_VERIFY_PER_SECTION(5)`까지 검증한다.
  이러면 섹션이 서로의 검증 예산을 못 뺏는다.
  실측 붕괴(AWS WAF 주제: 8섹션 → 검증 후 2섹션)의 근본 원인(섹션 기아 → 게이트3 드롭) 차단.
- **딥리서치식 전역 수확 단계 도입**: 주제 전체에서 검색 앵글(`MAX_SEARCH_ANGLES(8)`)을 도출해 병렬 검색 → 상위 소스 fetch(`MAX_FETCH(15)`)로 claim을 한 풀(`allClaims`)에 평탄화한 뒤, 배정 단계가 선언 섹션으로 분배한다.
  기존 섹션-로컬 리서치를 대체.

### Added
- **Salvage 단계**: 배정·검증 후에도 0건인 섹션은 그 섹션 주제로 검색+fetch 1회 재시도 후 재검증한다(`MAX_SALVAGE_FETCH(5)`).
  그래도 0건이면 섹션을 드롭하지 않고 제목 + "검증된 출처를 확보하지 못해" caveat 스텁으로 골격을 보존한다, 빈 껍데기 드롭으로 인한 문서 붕괴를 막는다.
- `lib/assign.js`, claim→섹션 결정론적 배정·캡 함수 + 단위 테스트.
- `stats`에 `searchAngles`·`fetched`·`harvestedClaims`·`assignedDropped`·`salvageFired`·`salvageRecovered`·`caveatSections`를 노출(pull 수확·배정·salvage 관측).

### Fixed
- `AGENTS_MAX` 닫힌-형식 천장에 angle-derivation 호출 누락(off-by-one) 보정, 천장이 실제 최악 호출 수를 엄밀히 상회하도록.

## [0.4.0] - 2026-06-24

### Changed
- **모든 fan-out 차원에 닫힌-형식 캡 도입(deep-research식)**: `MAX_SECTIONS(8)`로 아웃라인 섹션 수를 잘라, 섹션 차원이 리서치·초안·문체·자연스러움을 무제한 곱하던 구조를 제거.
  최악 에이전트 수가 입력(섹션·사실 수)과 무관하게 `AGENTS_MAX` 상수로 고정된다(≈96).
  실측 폭주(편집 모드 1회에 862 에이전트·15.5M 토큰·서버 레이트리밋 819건)의 근본 원인을 차단.
- **검증을 인용문 기반으로 전환**: 검증마다 출처 전문을 `WebFetch`로 재페치하던 것을 제거하고, 리서치 단계가 추출한 근거 인용문(`quote`)으로 판정하며 의심 시에만 `WebSearch`로 반증을 찾는다.
  검증 배리어의 동시 풀페이지 페치가 서버 레이트리밋을 트립시키고 재시도 폭주로 번지던 경로를 끊는다.
- **검증 캡 조정**: `MAX_VERIFY_TOTAL` 30→13(검증 호출 ≈39로 축소).
  다수결 견고성을 위해 `VOTES_PER_FACT(3)`·`VERIFY_QUORUM(2)`는 유지.
  `MAX_REDO` 2→1.
- **단계별 모델 티어링**: 전 서브에이전트를 세션 모델(Opus[1m], 최고가)로 돌리던 것을 분리, outline·자연스러움 리뷰=Opus, 리서치·추출·검증·초안·문체 교정·재작성=Sonnet. 회당 토큰 비용을 크게 낮춘다.
  (초기 스모크에서 문체 교정을 Haiku로 내렸더니 긴 지시+내장 문서에서 이탈해 본문을 영어 거부문으로 날리는 사고가 나, 교정 단계 하한을 Sonnet으로 상향.)

### Fixed
- **인용 보존 가드(모델 무관 방어층)**: 문체 교정·재작성 에이전트가 지시를 이탈해 본문(과 인용 `[n]`)을 메타·거부문으로 대체하면, 초안 대비 인용 수가 절반 이하로 붕괴한 것을 감지해 초안으로 폴백한다.
  재작성이 인용을 줄이면 폐기하고 직전본을 유지한다.
  게이트 미통과 salvage도 붕괴 시 마지막 교정본 대신 초안을 반환한다.
  스모크에서 드러난 "섹션 본문이 프로젝트 상태 횡설수설로 오염" 결함을 차단.

### Added
- `quote` 필드를 `FACT_SCHEMA`에 추가(검증 grounding 근거).
  편집 모드에서 추출된 기존 주장은 `quote=''`로 두어 검증자가 `WebSearch`로 대체 확인.
- `stats`에 `agentsMax`·`caps`·`models`를 노출해 닫힌-형식 천장과 적용 캡·모델 티어를 관측 가능하게.

## [0.3.0] - 2026-06-24

### Changed
- 사실 검증을 섹션-로컬 파이프라인에서 전역 배리어로 재구성(deep-research harness 원리).
  리서치 후 전 섹션 fact를 전역 풀로 모아 importance·sourceQuality로 랭킹한 뒤 상위 30건(`MAX_VERIFY_TOTAL`)만 검증한다.
  검증 서브에이전트 호출이 fact 총량과 무관하게 `30 × VOTES_PER_FACT(3) = 90`으로 상한된다(이전엔 섹션 수 × 섹션당 사실 수에 비례해 무제한 팽창, 런타임 제약 도달).
- 검증자에 출처 URL을 `WebFetch`로 직접 재조회하고 의심 시 `WebSearch`로 반증을 찾도록 지시(이전엔 주장·출처 문자열만 전달, 도구 재조회 지시 없음, 환각 검증 위험).
- 검증 정족수에 abstain(실패·기권 표)을 명시 처리: 유효표와 verified가 모두 `VERIFY_QUORUM(2)` 이상이어야 통과(과다 abstain → 통과 불가).

### Added
- 전역 출처/사실 dedup: `normURL`(www·trailing slash 정규화) 기반 출처 중복 통합 + `(정규화 출처 + 정규화 주장)` 키 결정론적 사실 중복 제거.
  fact에 `sourceQuality`(primary/secondary/blog/forum/unreliable) 등급 부여.
- `agent()` null 반환(user-skip/에러) 가드를 outline·draft·prose·review 전 지점에 추가.
  확정 사실이 있는 섹션이 0개면 빈 문서 대신 진단 객체를 반환한다.
- 최종 반환 `stats`에 `agentCalls` 추정치와 dedup/캡/드롭 카운트 추가(폭발을 사전 노출).

## [0.2.0] - 2026-06-24

### Added
- 편집 모드: 기존 한글 기술 레퍼런스 `.md`를 받아 구조를 재설계하고 검증 통과 내용만 보존해 개정본 생성.
  `existingDoc` args로 진입, topic 미지정 시 H1에서 추출.
- `lib/ingest.js`: 기존 문서를 에이전트 없이 파싱하는 결정론 함수(섹션 분할·출처 번호 파싱·H1 추출).
  워크플로우에 자기완결로 인라인 복제.

### Changed
- `write-korean-docs` 스킬에 편집 분기 + 원본 자동 덮어쓰기 금지 출력 정책 추가.

## [0.1.4] - 2026-06-24

### Added
- 이중 피동 결정론 검사(결정론 규칙) 확장, 빈출 축약형 `보여지다·잊혀지다·쓰여지다·닫혀지다·넘겨지다` 등 `-여/혀/려/겨 + 지/진/졌/질/져` 계열 검출(기존엔 `되어진다/지게 된다`만).
  어간 한글 1자 선행을 요구해 명사 '여지(餘地)'와 단일 `-어지다`(이루어지다/만들어지다) 오검출 방지
- 만연체 soft 측정 `longSentences()`, 문장 분할 후 임계 글자수 초과 문장 반환.
  하드 게이트가 아닌 참고 지표("길수록 어렵다"는 단조 상관이 실증에서 반박돼 0/1 판정에 쓰지 않음)
- 번역투 밀도 마커(번역투 표지) 2종, 일본어식 쉼표 과다(주제격 `는/은/도` 뒤 쉼표), 관형격 `-의` 연쇄 남용

### Changed
- `PROSE_RULES`(문체 교정 LLM 가이드)에 만연체·인지부하·쉼표/`-의` 번역투 지침 추가, 핵어–의존어 거리와 내포 깊이를 줄이도록 안내
- `lib/prose-checks.js`의 `S1_PATTERNS`와 워크플로우 인라인 `S1_INLINE` 이중 피동 패턴을 동일하게 동기화

> 근거: 한국어 작문 다출처 딥리서치(신문 말뭉치 이중피동 빈도, Gibson DLT 처리 비용, 일·영 번역투 연구). 한자어 남용 검사는 LLM이 남발하지 않아 제외.

## [0.1.3] - 2026-06-24

### Changed
- `write-korean-docs` pre-flight 스킬을 `/deep-research`식 대화형 진입으로 전환
  - JSON 옵션 폼(`{"topic":...,"audience":...}`) 핸드오프 제거 → 독자·톤을 주제 문장에 녹인 **자연어 문자열 한 줄**로 워크플로우에 전달(워크플로우 아웃라인 단계가 추출·추론)
  - 진입 시 5필드 일괄 수집 대신 **주제 하나만 확정**, 모호할 때만 한두 가지 되물음
  - `README.md`·`INSTALL.md`의 JSON 예시를 자연어 예시로 교체
- 워크플로우 코드 변경 없음, `korean-docs.js`는 이미 plain string args를 수용

### Added
- pre-flight 계약 회귀 방지 테스트(`test/skill.test.js`), JSON 객체 핸드오프 지시 시 실패

## [0.1.2] - 2026-06-23

### Added
- 문서 생성 품질 게이트 3종
  - 게이트1(폐루프): 자연스러움 검증을 검사→수정→**재검사** 루프로, `MAX_REDO`로 상한
  - 게이트2(하드게이트): 인라인 결정론 규칙 검사(em dash·이모지·세미콜론·이중피동)를 LLM 판정과 AND로 묶어 함께 확정
  - 게이트3(빈 섹션 드롭): 검증된 사실이 0건인 섹션을 초안 전에 제거
- 각 게이트 회귀 방지 테스트(`test/workflow-structure.test.js`)

### Changed
- 버전 관리 불변식화: `plugin.json`을 단일 진실원천(SoT)으로, `package.json`은 미러로 명문화
- `CLAUDE.md` 게이트3 원칙·버전 관리 규율 동기화

## [0.1.1] - 2026-06-23

### Fixed
- 중복 hooks 로드 에러 해결, `plugin.json`의 명시적 `hooks` 필드 제거
- 위 수정이 사용자 캐시에 도달하도록 버전 범프(코드 변경은 버전 범프 없이는 전파되지 않음)

## [0.1.0] - 2026-06-23

### Added
- 최초 릴리스: 마켓플레이스 플러그인 패키징(manifest + SessionStart 워크플로우 설치 훅)
- `/korean-docs` 워크플로우, 리서치·사실검증·문체교정·자연스러움 검증 파이프라인
- `write-korean-docs` pre-flight 스킬(트리거·비용 경고)

[Unreleased]: https://github.com/jujinhyeon/korean-writing/compare/v3.0.2...HEAD
[3.0.2]: https://github.com/jujinhyeon/korean-writing/compare/v3.0.1...v3.0.2
[3.0.1]: https://github.com/jujinhyeon/korean-writing/compare/v3.0.0...v3.0.1
[1.1.0]: https://github.com/jujinhyeon/korean-writing/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/jujinhyeon/korean-writing/compare/v0.5.0...v1.0.0
[0.1.3]: https://github.com/jujinhyeon/korean-docs/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/jujinhyeon/korean-docs/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/jujinhyeon/korean-docs/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/jujinhyeon/korean-docs/releases/tag/v0.1.0
