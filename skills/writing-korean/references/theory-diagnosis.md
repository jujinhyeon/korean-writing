# 진단 쪽 이론: 왜 그것이 결함인가

`SKILL.md`의 Rule 2·Rule 4·Rule 6이 무엇에 근거하는지 담는다. 규칙에 이의가 제기되거나
"이건 왜 나쁜가"를 물을 때 연다.

## 먼저: 통합 이론은 없다

"AI slop"은 2024년 언론과 온라인에서 굳은 평가어이고 문체론의 범주가 아니다.
학계는 machine-generated text, LLM-generated text, AI-generated-content detection 같은
더 좁은 용어를 쓴다. 아래 이론들은 각각 이 플러그인이 잡으려는 결함의 **일부**만 덮는다.
넷을 겹쳐야 한 문장이 설명되는 경우가 흔하다.

예를 들어 "이 결정이 딛고 선 전제들이다"는 한 문장에 네 층이 포개져 있다.
내용 대신 다음을 예고하는 것(Hyland), 죽은 은유를 장식으로 쓴 것(Orwell),
행위를 명사로 굳혀 "~이다"로 닫은 것(Halliday), 영어 복수를 직역한 "-들"(Rule 2)이다.
어느 이론도 이 넷을 한 이름으로 부르지 않는다.

## Orwell: dying metaphor, verbal false limbs

George Orwell, "Politics and the English Language"(1946).

뜻을 새로 보태지 않으면서 문장을 격상시키는 관용 비유를 dying metaphor로 부른다.
글쓴이가 그 이미지를 의도해서가 아니라 품이 덜 들어서 쓰는 비유다.
"이 결정이 딛고 선"의 공간 비유가 여기 든다. 결정에는 발이 없고,
그 이미지는 아무것도 새로 보여주지 않는다.

verbal false limbs는 단순한 동사를 동사구로 부풀리는 것을 가리킨다.
Rule 4의 형식명사 항목("~할 필요가 있다", "핵심은 ~라는 점에 있다")이 한국어판이다.

규범적 에세이이지 형식 분류 체계가 아니다. 판단 기준으로 그대로 옮길 수 없다.

## Sword: zombie nouns

Helen Sword, *Stylish Academic Writing*(Harvard University Press, 2012).

행위와 성질을 추상 명사로 바꿔 행위자를 지우는 것을 zombie nouns로 부른다.
Rule 2의 과잉 명사화, Rule 4의 "~능력" 연쇄가 여기 대응한다.

모든 추상 명사가 대상은 아니다. 판단은 "행위자와 행위가 지워졌는가"로 한다.

## Halliday: 문법적 은유, relational process

M. A. K. Halliday, Christian M. I. M. Matthiessen, *Halliday's Introduction to
Functional Grammar*, 4th ed.(Routledge, 2014).

과정이나 성질을 명사로 바꾸는 것을 ideational grammatical metaphor로 부른다.
"결정한다"가 "결정"이 되고 "전제한다"가 "전제"가 되는 변환이 그것이다.
"X는 Y이다" 꼴로 닫는 절은 relational process에 든다.

**중요한 단서**: Halliday는 이것을 나쁜 글이라고 판단하지 않는다.
그런 글이 왜 추상적이고 관료적으로 들리는지 기술할 뿐이다.
한국어 "-이다"는 격식 서술의 기본이고 그 자체로 결함이 아니다.
판단은 문장 하나가 아니라 분포로 한다.

## Hyland: metadiscourse

Ken Hyland, *Metadiscourse: Exploring Interaction in Writing*(Continuum, 2005).

내용을 나르지 않고 독자의 독해 경로를 관리하는 표현을 metadiscourse로 분류한다.
그중 순서를 잡고 예고하고 화제를 전환하는 것이 **frame marker**,
문서의 다른 부분을 가리키는 것이 **endophoric marker**다.

Rule 6의 "예고 문장을 지워라"와 Rule 4 슬롭 어휘군의 「열거 도입」·「메타 언급」이 여기 걸린다.

**단서**: metadiscourse가 그 자체로 결함은 아니다. 긴 문서에서는 필요하고,
Rule 6도 헤딩과 도입 개요로 화제 구조를 신호하라고 권한다. 결함이 되는 것은
그 문장이 내용을 전혀 나르지 않아 지워도 아래 내용이 그대로 읽힐 때다.

## Biber: 다차원 레지스터 분석

Douglas Biber, *Variation Across Speech and Writing*(Cambridge University Press, 1988).

문장 하나를 판단하지 않고 문법·어휘 자질의 분포를 레지스터별로 비교한다.
명사구 밀도, 명사화, 행위자 은폐는 레지스터 경향이지 AI 저작의 증거가 아니다.

이 플러그인이 인용하는 배수 수치(KatFishNet의 4.8배 등)가 이 계열이다.
개별 문장을 잡는 규칙이 아니라 코퍼스 대비 과대표를 재는 방식이다.

## LLM 문체 연구와 그 한계

- Paech et al.(2025): 일부 슬롭 패턴이 인간 텍스트 대비 1,000배 이상 과대대표.
- Shaib et al.(2025): 정보 밀도와 관련성이 AI스러움 제거의 핵심 레버.
- Weixin Liang et al.(*Patterns*, 2023): GPT 탐지기가 비원어민 영어 필자를 체계적으로 오판한다.

세 번째가 이 플러그인 설계에 직접 걸린다. 격식체이고 perplexity가 낮은 글이 AI로 찍힌다는 뜻이라,
번역투 신호와 AI 신호는 겹친다. Rule 2~Rule 7을 게이트로 올리면 격식체 한국어 필자를 때린다.
훅이 결정론 규칙만 검사하고 나머지를 지침으로 남긴 설계가 이 결과와 맞는다.

"low burstiness", "low perplexity"는 탐지기 쪽 휴리스틱이고 안정된 문체 본질이 아니다.
모델·온도·프롬프트·도메인·편집 여부에 따라 흔들린다.

## 확인 범위

- **원문 대조함**: 없음. 이 파일의 서지는 세션 안에서 원문을 열어 확인하지 않았다.
- **확인 방식**: 저자와 저작명, 연도, 각 개념의 정의는 모델 지식과 이 repo의
  딥리서치 리포트를 근거로 적었다. Orwell, Sword, Halliday, Hyland, Biber의 저작은
  해당 분야의 표준 문헌이라 실재를 확신하지만, 쪽수와 원문 표현은 대조하지 않았다.
- **대조하지 않은 것**: 각 저작의 판본별 쪽수, 인용 문구의 원문 표현,
  Paech et al. 2025와 Shaib et al. 2025의 서지 세부(이 repo의 딥리서치 리포트 경유),
  Liang et al. 2023의 실험 조건과 표본.
- **옮길 때**: 이 표기를 함께 옮긴다. 외부 문서에 인용할 때는 먼저 원문을 확인한다.
