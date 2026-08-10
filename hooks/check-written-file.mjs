#!/usr/bin/env node
// PostToolUse(Write|Edit) 훅: 한글 포함 텍스트 문서(.md/.markdown/.txt)의 결정론 규칙 검사.
// 위반 시 exit 2 + stderr 피드백(에이전트가 즉시 수정). 그 외 전부 fail-open(exit 0).
import { readFileSync } from 'node:fs'
import { detectS1, stripExempt } from '../lib/prose-checks.js'

// 파일 단위 우회는 없다. 예외는 `stripExempt`가 구간으로 좁혀 처리한다(코드·인용).
const TEXT_EXT = /\.(md|markdown|txt)$/i

let input
try {
  input = JSON.parse(readFileSync(0, 'utf8'))
} catch {
  process.exit(0)
}

const filePath = input?.tool_input?.file_path
if (typeof filePath !== 'string' || !TEXT_EXT.test(filePath)) process.exit(0)

let text
try {
  text = readFileSync(filePath, 'utf8')
} catch {
  process.exit(0)
}

if (!/[가-힣]/.test(text)) process.exit(0)

const violations = detectS1(stripExempt(text))
if (violations.length === 0) process.exit(0)

const lines = violations.map(v => `- ${v.name}: ${v.count}건 (예: "${v.matches[0].text}")`)
process.stderr.write(
  `[korean-writing] ${filePath} 결정론 규칙 위반:\n${lines.join('\n')}\n` +
  `writing-korean 스킬의 Rule 1 규칙에 따라 위 패턴을 제거하라. ` +
  `파일 단위로 검사를 끄는 수단은 없다. 원문을 그대로 실어야 하는 인용이면 인용 블록(> 줄)에 ` +
  `두고, 코드면 코드 블록에 둔다. 그 2가지만 검사에서 빠진다.\n`,
)
process.exit(2)
