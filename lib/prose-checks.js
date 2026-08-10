// 결정론 규칙(결정적): 한 번만 나와도 AI 티가 확정되는 패턴. 코드·인용 제외한 본문에만 적용.
export const S1_PATTERNS = [
  { id: 'em-dash', name: 'em dash 삽입구', regex: /—/g },
  { id: 'emoji', name: '이모지 장식', regex: /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}]/gu },
  { id: 'semicolon', name: '세미콜론(산문 부적합)', regex: /;/g },
  // 되어진다/지게 된다 + 빈출 축약형(보여지다·잊혀지다·쓰여지다…): 피동접미사 이/히/리/기가
  // -어지-와 축약돼 여/혀/려/겨로 표면화한 뒤 지/진/졌/질/져로 활용한다. 어간 한글 1자를
  // 앞에 요구해 명사 '여지(餘地)'·단일 -어지다(이루어지다/만들어지다)의 오검출을 막는다.
  { id: 'double-passive', name: '이중 피동(되어진다/보여지다 등)', regex: /(되어[지진]|지게\s*된|[가-힣](여|혀|려|겨)(지|진|졌|질|져))/g },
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
