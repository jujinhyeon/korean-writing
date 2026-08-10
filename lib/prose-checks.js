// 결정론 규칙: 한 번만 나와도 AI 티가 확정되는 패턴. 코드·인용 제외한 본문에만 적용한다.
//
// 셋 다 표기 체계 층위다. 한국어 문장부호 체계에 em dash와 세미콜론이 없고, 격식 산문 관행에
// 장식 이모지가 없다. 나타나면 외래 표기라 오탐이 구조적으로 0에 수렴하고, 그래서 게이트로 쓴다.
//
// 이 목록에 형태론 층위를 넣지 마라. v3.0.0에서 이중 피동을 뺀 이유가 그것이다. 한국어가
// 자체 생산하는 구성이라 정규식이 사동 어간과 구분하지 못해 `밝혀지다`·`알려지다`·`옮겨지다`를
// 오검출했고, 배격론의 근거도 확보되지 않았다. 상세는
// skills/writing-korean/references/theory-korean.md의 「이중 피동을 게이트에서 뺀 이유」.
export const S1_PATTERNS = [
  { id: 'em-dash', name: 'em dash 삽입구', regex: /—/g },
  { id: 'emoji', name: '이모지 장식', regex: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu },
  { id: 'semicolon', name: '세미콜론(산문 부적합)', regex: /;/g },
]

// 검사에서 빼는 구간. 3종이다.
// 1) 펜스 코드 블록, 2) 인라인 코드, 3) 인용 블록(`>` 줄).
// 인용을 빼는 이유는 원문을 그대로 실어야 하기 때문이다. 영어 논문 인용에는 세미콜론과
// em dash가 정당하게 들어 있고, 그것을 규칙에 맞춰 고치면 인용이 날조된다(Rule 4).
// 파일 단위 우회(옛 `korean-writing:ignore` 마커)를 이 예외가 대신한다. 예외를 파일이 아니라
// 구간으로 좁혀, 인용 밖 본문은 그 파일에서도 검사받는다.
export function stripExempt(text) {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/^[ \t]*>.*$/gm, '')
    .replace(/`[^`\n]*`/g, '')
}

export function detectS1(text) {
  return S1_PATTERNS.map(p => {
    const matches = [...text.matchAll(p.regex)].map(m => ({ index: m.index, text: m[0] }))
    return { id: p.id, name: p.name, count: matches.length, matches }
  }).filter(r => r.count > 0)
}

// 만연체 soft 측정: 문장 분할 후 임계 글자수 초과 문장만 반환한다. 하드 게이트가 아니다.
// "길수록 어렵다"는 단조 상관은 실증에서 반박됐으므로 0/1 판단이 아닌 참고 지표로만 쓴다.
export function longSentences(text, { maxChars = 90 } = {}) {
  const prose = stripExempt(text)
  return prose
    .split(/(?<=[.!?。])\s+|\n+/)
    .map(s => s.trim())
    .filter(Boolean)
    .filter(s => s.length > maxChars)
    .map(s => ({ sentence: s, length: s.length }))
}

export function proseScore(text) {
  const prose = stripExempt(text)
  const s1 = detectS1(prose)
  return { s1, clean: s1.length === 0 }
}
