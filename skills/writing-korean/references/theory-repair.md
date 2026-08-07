# 교정 쪽 이론: 어떻게 고치는가

`SKILL.md`의 「핵심 교정 규칙」이 무엇에 근거하는지 담는다.
교정 규칙을 바꾸자는 제안이 나오면 연다.

## 진단보다 이쪽이 정립돼 있다

무엇이 나쁜지 분류하는 통합 이론은 없다([theory-diagnosis.md](theory-diagnosis.md)).
반면 어떻게 고치는지는 몇십 년 된 합의가 있다. 그래서 이 플러그인은
금지 목록보다 생성 규칙 한 줄을 앞에 둔다.

## Williams: 등장인물을 주어로, 행위를 동사로

Joseph M. Williams, *Style: Toward Clarity and Grace*(University of Chicago Press, 1981).

원칙 둘로 압축된다. 행위자를 주어로 삼고, 행위를 동사로 되돌린다.
Halliday의 문법적 은유를 역방향으로 푸는 절차다.

이 한 수가 `SKILL.md` Rule 2의 과잉 명사화·자동 피동·이중 조사와
Rule 4의 형식명사 의존을 동시에 덮는다. 진단은 여러 갈래인데 교정은 한 수다.

## Gopen과 Swan: 배치 규칙

George D. Gopen, Judith A. Swan, "The Science of Scientific Writing"
(*American Scientist*, 1990).

독자 기대에 맞춘 배치를 규정한다. 문장 앞(topic position)에는 독자가 이미 아는 것,
끝(stress position)에는 새 정보를 놓는다.

"이 결정이 딛고 선 전제들이다"가 강조 위치를 "전제들이다"라는 라벨로 채워 낭비한다.
"이 결정은 다음을 전제한다"로 바꾸면 그 위치가 뒤에 올 내용으로 넘어간다.

## Flower: writer-based prose

Linda Flower, "Writer-Based Prose: A Cognitive Basis for Problems in Writing"
(*College English*, 1979).

초고는 글쓴이가 생각을 정리한 순서를 담고 독자가 필요한 순서를 담지 않는다.
예고 문장이 초고에 남는 이유가 이것이다. 그것은 글쓴이의 사고 단계이지
독자의 필요가 아니다.

`SKILL.md`가 Rule 6에서 예고 문장을 지우라고 하는 근거이고,
groundwork `writing-for-junior`의 「제작 사정 누출」 축과 같은 출처다.

## Flower와 Hayes, Sommers: 퇴고는 재귀 과정

- Linda Flower, John R. Hayes, "A Cognitive Process Theory of Writing"(*CCC*, 1981).
  글쓰기를 목표가 이끄는 재귀 과정으로 모형화한다. 감지, 진단, 전략 선택 단계를 둔다.
- Nancy Sommers, "Revision Strategies of Student Writers and Experienced Adult Writers"
  (*CCC*, 1980). 초보는 단어를 바꾸고 숙련자는 구조를 바꾼다.

교정을 한 번의 마지막 손질이 아니라 재귀 과정으로 보는 근거다.
`planning-korean-writing`이 쓰기 전에 목표를 고정하는 근거도 Flower와 Hayes다.

## 응집성은 항상 이득이 아니다

Danielle S. McNamara et al.(1996). 배경지식이 많은 독자에게는 응집 장치를 걷어낸 글이
오히려 학습을 돕는다. 역응집성 효과로 불린다.

Rule 6이 예고 문장과 신호 장치를 무조건 금지하지 않고 독자 지식수준에 따라 갈리게 둔 근거다.
`planning-korean-writing`의 "누구에게" 항목이 이 분기를 구동한다.

실증은 영어 연구다. 한국어로의 과확장에 주의한다.

## 형식화 계열

- Barbara J. Grosz, Aravind K. Joshi, Scott Weinstein, "Centering: A Framework for Modeling
  the Local Coherence of Discourse"(*Computational Linguistics*, 1995).
  국소 응집성을 개체 전이로 모형화한다.
- Coh-Metrix(Graesser, McNamara 등). 응집성 자동 측정 도구.

이 플러그인은 둘 다 구현하지 않는다. 자동 판단을 도입하자는 제안이 나올 때
"이런 계열이 있고 우리는 안 쓴다"의 근거로 둔다.

## 표준

- ISO 24495-1(쉬운 언어 원칙, 2023).
- 국립국어원 「공공언어 바로 쓰기」와 공공언어 진단 기준.

둘 다 이 플러그인의 규칙 채택에 직접 쓰이지 않았다. 외부 표준과 대조할 필요가 생기면 여기서 시작한다.

## 확인 범위

- **원문 대조함**: 없음. 이 파일의 서지는 세션 안에서 원문을 열어 확인하지 않았다.
- **직접 관측함**: `lib/prose-checks.js`가 덮는 범위를 소스를 직접 읽어 확인했다.
- **확인 방식**: 저자와 저작명, 연도, 각 개념의 정의는 모델 지식을 근거로 적었다.
  Williams, Gopen과 Swan, Flower, Flower와 Hayes, Sommers, Grosz 등의 저작은
  실재를 확신하지만 쪽수와 원문 표현은 대조하지 않았다.
- **특히 불확실**: ISO 24495-1의 정확한 제목 구성과 조항 구조는 확인하지 않았다.
  Coh-Metrix의 발표 연도와 저자 목록도 대조하지 않았다.
  McNamara et al. 1996의 서지 세부는 이 repo의 3차 딥리서치 리포트를 경유한 것이다.
- **옮길 때**: 이 표기를 함께 옮긴다. 외부 문서에 인용할 때는 먼저 원문을 확인한다.
