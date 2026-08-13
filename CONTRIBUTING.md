# 기여 안내

## 개발 환경

Node 24를 쓴다.
`.nvmrc`에 고정돼 있다.

```bash
export NVM_DIR="$HOME/.nvm"; . "$NVM_DIR/nvm.sh"; nvm use
node --test
```

fresh 셸은 PATH에 낮은 버전을 잡으니 `nvm use`를 먼저 돌린다.

## skills-ref (선택)

`skills-ref`는 agentskills.io가 내는 공식 레퍼런스 검증기다.
`SKILL.md`의 frontmatter가 규격을 지키는지 확인한다.

설치돼 있으면 `test/skills-ref.test.js`가 스킬 셋을 검증하고, 없으면 그 테스트만 건너뛴다.
나머지 테스트는 영향을 받지 않으므로 설치는 선택이다.
다만 스킬의 frontmatter나 디렉터리 이름을 건드릴 때는 설치해서 돌리기를 권한다.

PyPI에 올라와 있지 않아 저장소를 받아서 설치한다.

```bash
git clone https://github.com/agentskills/agentskills.git
cd agentskills/skills-ref
uv sync && source .venv/bin/activate
# 또는
python -m venv .venv && source .venv/bin/activate && pip install -e .
```

설치를 확인한다.

```bash
skills-ref --help
skills-ref validate <이 저장소>/skills/writing-korean
```

이 도구는 저자들이 데모 목적이라고 명시했다.
검사 결과가 프로덕션 게이트로 쓰일 만큼 넓지 않으니 `test/skill-*.test.js`의 구조 검사를 대체하지 않고 보완만 한다.

## 규칙을 고칠 때

규칙 본문의 단일 출처는 `skills/writing-korean/SKILL.md`다.
README는 참조만 하고 규칙을 복제하지 않는다.

결정론 규칙(Rule 1 표)을 고치면 `lib/prose-checks.js`의 정규식도 함께 고친다.
2곳이 어긋나면 훅과 문서가 다른 말을 한다.

새 이론 근거를 붙일 때는 `skills/writing-korean/references/`의 「확인 범위」 절에 무엇을 원문으로 확인했고 무엇을 대조하지 않았는지 함께 적는다.
확인하지 않은 것을 확인한 것처럼 적지 않는다(Rule 4).

## 문서를 쓸 때

이 저장소의 한국어 문서도 Rule 1(결정론 규칙)을 자기 준수한다.
PostToolUse 훅이 저장 시점에 검사한다.
파일 단위로 검사를 끄는 수단은 없다.
원문을 그대로 실어야 하는 인용은 인용 블록(`>` 줄)에 두고 코드는 코드 블록에 둔다.
`stripExempt`가 그 2가지만 검사에서 뺀다.

`SKILL.md` 본문에 결정론 규칙 위반 리터럴을 넣지 않는다.
em dash는 "U+2014"로 표기한다.
테스트가 이것을 검사하고, 훅이 자기 파일에서 오탐한다.

문서 속 코드 예시는 펜스 블록으로 쓴다.
4칸 들여쓰기 블록은 코드로 인식되지 않아 그 안의 세미콜론이 결정론 규칙으로 잡힌다.
