# 기여 안내

`korean-writing`는 Claude Code가 한국어 글쓰기 규칙을 따르도록 돕는 플러그인이다.
이 문서는 개발 환경을 준비하고 규칙과 문서를 안전하게 수정한 뒤 검증하는 방법을 안내한다.

## 개발 환경

이 저장소는 Node 24를 사용한다.
저장소 루트의 `.nvmrc`가 필요한 버전을 지정한다.

```bash
export NVM_DIR="$HOME/.nvm"
. "$NVM_DIR/nvm.sh"
nvm use
node --test
```

새 셸은 PATH에서 오래된 Node 버전을 먼저 찾을 수 있다.
테스트 전에 `nvm use`를 실행한다.

## 선택 검사 도구

`skills-ref`는 agentskills.io가 제공하는 스킬 레퍼런스 검증기다.
이 도구는 `SKILL.md` frontmatter가 규격에 맞는지 검사한다.

도구를 설치하면 `test/skills-ref.test.js`가 스킬 묶음을 검증한다.
도구를 설치하지 않으면 이 테스트만 건너뛴다.
나머지 테스트는 그대로 실행하므로 설치는 선택 사항이다.
frontmatter나 스킬 디렉터리 이름을 바꿀 때는 이 도구도 실행하는 편이 좋다.

이 도구는 PyPI 패키지가 아니므로 저장소를 받아 설치한다.

```bash
git clone https://github.com/agentskills/agentskills.git
cd agentskills/skills-ref
uv sync && source .venv/bin/activate
# 또는
python -m venv .venv && source .venv/bin/activate && pip install -e .
```

설치가 끝나면 다음 명령으로 동작을 확인한다.

```bash
skills-ref --help
skills-ref validate <저장소-루트>/skills/writing-korean
```

도구 저자는 이 도구를 데모용이라고 설명한다.
검사 범위가 프로덕션 게이트에 쓸 만큼 넓지 않으므로 이 도구는 `test/skill-*.test.js`의 구조 검사를 대체하지 않고 보완한다.

## 규칙을 고친다

`skills/writing-korean/SKILL.md`가 규칙 본문의 단일 출처다.
README는 규칙을 복제하지 않고 이 파일을 가리킨다.

결정론 규칙의 Rule 1 표를 고치면 `lib/prose-checks.js`의 정규식도 함께 고친다.
두 곳이 어긋나면 훅과 문서가 서로 다른 규칙을 안내한다.

새 이론 근거는 `skills/writing-korean/references/`에 둔다.
각 참조 문서의 「확인 범위」 절에는 원문으로 확인한 내용과 대조하지 못한 내용을 함께 적는다.
확인하지 않은 사실은 확인한 것처럼 쓰지 않는다.

## 문서를 작성한다

이 저장소의 한국어 문서도 Rule 1을 지켜야 한다.
PostToolUse 훅은 파일을 저장한 뒤 결정론 규칙을 검사한다.
파일 전체를 검사에서 제외하는 방법은 없다.

인용 원문은 인용 블록(`>` 줄)에 둔다.
코드 예시는 펜스 코드 블록에 둔다.
`stripExempt`는 `lib/prose-checks.js`에 있는 함수로 펜스 코드 블록과 인라인 코드, `>`로 시작하는 인용 블록 줄만 검사에서 제외한다.

`SKILL.md` 본문에는 결정론 규칙을 위반하는 리터럴을 쓰지 않는다.
em dash는 `U+2014`로 표기한다.
테스트는 이 표기 규칙을 검사해 훅이 자체 규칙 문서를 오탐하지 않도록 한다.

문서의 코드 예시는 항상 펜스 코드 블록으로 작성한다.
네 칸 들여쓰기 블록은 검사기가 코드로 인식하지 않는다.
따라서 그 안의 세미콜론은 결정론 규칙 위반으로 검사될 수 있다.
