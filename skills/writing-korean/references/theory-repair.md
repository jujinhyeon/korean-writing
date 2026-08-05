# 수리 쪽 이론: 어떻게 고치는가

`SKILL.md`의 「핵심 수리 규칙」과 「채점」이 무엇에 근거하는지 담는다.
수리 규칙이나 채점 단위를 바꾸자는 제안이 나오면 연다.

## 진단보다 이쪽이 정립돼 있다

무엇이 나쁜지 분류하는 통합 이론은 없다([theory-diagnosis.md](theory-diagnosis.md)).
반면 어떻게 고치는지는 몇십 년 된 합의가 있다. 그래서 이 플러그인은
금지 목록보다 생성 규칙 한 줄을 앞에 둔다.

## Williams: 등장인물을 주어로, 행위를 동사로

Joseph M. Williams, *Style: Toward Clarity and Grace*(University of Chicago Press, 1981).

원칙 둘로 압축된다. 행위자를 주어 자리에 놓고, 행위를 동사로 되돌린다.
Halliday의 문법적 은유를 역방향으로 푸는 절차다.

이 한 수가 `SKILL.md` R2의 과잉 명사화·자동 피동·이중 조사와
R4의 형식명사 의존을 동시에 덮는다. 진단은 여러 갈래인데 수리는 한 수다.

## Gopen과 Swan: 자리 규칙

George D. Gopen, Judith A. Swan, "The Science of Scientific Writing"
(*American Scientist*, 1990).

독자 기대에 맞춘 자리 배치를 규정한다. 문장 앞(topic position)에는 독자가 이미 아는 것,
끝(stress position)에는 새 정보를 놓는다.

"이 결정이 딛고 선 전제들이다"가 강조 자리를 "전제들이다"라는 라벨로 채워 낭비한다.
"이 결정은 다음을 전제한다"로 바꾸면 그 자리가 뒤에 올 내용으로 넘어간다.

## Flower: writer-based prose

Linda Flower, "Writer-Based Prose: A Cognitive Basis for Problems in Writing"
(*College English*, 1979).

초고는 글쓴이가 생각을 정리한 순서를 담고 독자가 필요한 순서를 담지 않는다.
예고 문장이 초고에 남는 이유가 이것이다. 그것은 글쓴이의 사고 단계이지
독자의 필요가 아니다.

`SKILL.md`가 R6에서 예고 문장을 지우라고 하는 근거이고,
groundwork `writing-for-junior`의 「제작 사정 누출」 축과 같은 출처다.

## Flower와 Hayes, Sommers: 퇴고는 재귀 과정

- Linda Flower, John R. Hayes, "A Cognitive Process Theory of Writing"(*CCC*, 1981).
  글쓰기를 목표가 이끄는 재귀 과정으로 모형화한다. 감지, 진단, 전략 선택 단계를 둔다.
- Nancy Sommers, "Revision Strategies of Student Writers and Experienced Adult Writers"
  (*CCC*, 1980). 초보는 단어를 바꾸고 숙련자는 구조를 바꾼다.

`fixing-korean-text`가 교정을 한 번의 마지막 수리가 아니라 재귀 과정으로 규정하는 근거다.
`planning-korean-writing`이 쓰기 전에 목표를 고정하는 근거도 Flower와 Hayes다.

## 응집성은 항상 이득이 아니다

Danielle S. McNamara et al.(1996). 배경지식이 많은 독자에게는 응집 장치를 걷어낸 글이
오히려 학습을 돕는다. 역응집성 효과로 불린다.

R6이 예고 문장과 신호 장치를 무조건 금지하지 않고 독자 지식수준에 따라 갈리게 둔 근거다.
`planning-korean-writing`의 "누구에게" 항목이 이 분기를 구동한다.

실증은 영어 연구다. 한국어로의 과확장에 주의한다.

## 형식화 계열

- Barbara J. Grosz, Aravind K. Joshi, Scott Weinstein, "Centering: A Framework for Modeling
  the Local Coherence of Discourse"(*Computational Linguistics*, 1995).
  국소 응집성을 개체 전이로 모형화한다.
- Coh-Metrix(Graesser, McNamara 등). 응집성 자동 측정 도구.

이 플러그인은 둘 다 구현하지 않는다. 채점을 자동화하자는 제안이 나올 때
"이런 계열이 있고 우리는 안 쓴다"의 근거로 둔다.

## 표준

- ISO 24495-1(쉬운 언어 원칙, 2023).
- 국립국어원 「공공언어 바로 쓰기」와 공공언어 진단 기준.

둘 다 이 플러그인의 규칙 채택에 직접 쓰이지 않았다. 외부 표준과 대조할 필요가 생기면 여기서 시작한다.

## 채점 단위

집계는 규칙별 **이진 위반 유무**로 한다. 건수와 인용 스팬은 판정자 간 비교 기준으로 쓰지 않는다.

**관측**: 위반을 여럿 담은 같은 한국어 샘플을 독립된 판정자 둘에게 채점시켰다.
두 판정자 모두 `SKILL.md`를 SoT로 읽고 R2부터 R7까지 이진 위반 여부와 건수와 인용을 반환했다.

- 이진 위반 유무: 여섯 규칙 전부 일치.
- 건수: R3, R4, R6은 완전 일치. R2만 근접 불일치.
- 인용 스팬: 같은 위반을 가리키되 경계가 달랐다.

**관측 조건**: 2026-08-05 세션, `general-purpose` 서브에이전트 둘, 샘플 하나, 각 1회.
표본이 하나이고 반복이 없으므로 합치도의 크기를 주장하지 않는다.
주장하는 것은 "건수 단위보다 이진 단위가 안정적이다"라는 방향뿐이다.

**결정론 검사의 한계**: `lib/prose-checks.js`가 노출하는 것은 S1(R1 네 패턴),
S2 마커 밀도(R2의 하위집합과 R4의 결산 상투구), 문장 길이(비게이트 프록시)다.
R5, R6, R7에는 대응 검출기가 없다. 그래서 채점에 판정자가 필요하다.

## 확인 범위

- **원문 대조함**: 없음. 이 파일의 서지는 세션 안에서 원문을 열어 확인하지 않았다.
- **직접 관측함**: 위 「채점 단위」의 판정자 합치도 관측. 이 repo에서 이번에 실행했다.
  `lib/prose-checks.js`가 덮는 범위도 소스를 직접 읽어 확인했다.
- **확인 방식**: 저자와 저작명, 연도, 각 개념의 정의는 모델 지식을 근거로 적었다.
  Williams, Gopen과 Swan, Flower, Flower와 Hayes, Sommers, Grosz 등의 저작은
  실재를 확신하지만 쪽수와 원문 표현은 대조하지 않았다.
- **특히 불확실**: ISO 24495-1의 정확한 제목 구성과 조항 구조는 확인하지 않았다.
  Coh-Metrix의 발표 연도와 저자 목록도 대조하지 않았다.
  McNamara et al. 1996의 서지 세부는 이 repo의 3차 딥리서치 리포트를 경유한 것이다.
- **옮길 때**: 이 표기를 함께 옮긴다. 외부 문서에 인용할 때는 먼저 원문을 확인한다.
