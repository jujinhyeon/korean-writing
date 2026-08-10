import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { writeFileSync, mkdtempSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'

const SCRIPT = new URL('../hooks/check-written-file.mjs', import.meta.url).pathname
const dir = mkdtempSync(join(tmpdir(), 'kw-hook-'))

function run(filePath) {
  return spawnSync('node', [SCRIPT], {
    input: JSON.stringify({ tool_name: 'Write', tool_input: { file_path: filePath } }),
    encoding: 'utf8',
  })
}

test('한글 .md에 결정론 규칙 위반(em dash)이 있으면 exit 2 + stderr 피드백', () => {
  const f = join(dir, 'bad.md')
  writeFileSync(f, '한국어 문장이다 — 이렇게 끼어든다.')
  const r = run(f)
  assert.equal(r.status, 2)
  assert.ok(r.stderr.includes('em dash'), 'stderr에 위반 종류')
  assert.ok(r.stderr.includes('writing-korean'), '스킬 규칙을 지칭')
})

test('한글 .md가 clean이면 exit 0', () => {
  const f = join(dir, 'clean.md')
  writeFileSync(f, '한국어 문장이다. 위반이 없다.')
  assert.equal(run(f).status, 0)
})

test('한글 없는 영어 .md는 em dash가 있어도 exit 0', () => {
  const f = join(dir, 'english.md')
  writeFileSync(f, 'An English doc — with em dash.')
  assert.equal(run(f).status, 0)
})

test('코드 파일(.js)은 검사하지 않는다', () => {
  const f = join(dir, 'code.js')
  writeFileSync(f, 'const s = "한국어 — 문자열";')
  assert.equal(run(f).status, 0)
})

test('코드 블록 내부 위반은 무시한다 (stripExempt)', () => {
  const f = join(dir, 'codeblock.md')
  writeFileSync(f, '한국어 본문이다.\n\n```js\nconst a = 1; // —\n```\n')
  assert.equal(run(f).status, 0)
})

test('인용 블록 내부 위반은 무시한다 (원문 보존)', () => {
  const f = join(dir, 'quote.md')
  writeFileSync(f, '한국어 본문이다.\n\n> Gibson (1998): "the greater is the cost; (2) the distance — matters."\n')
  assert.equal(run(f).status, 0)
})

test('파일 단위 우회 수단은 없다 (옛 ignore 마커도 통하지 않는다)', () => {
  const f = join(dir, 'ignored.md')
  writeFileSync(f, '<!-- korean-writing:ignore -->\n한국어 — 위반이 있으면 막힌다.')
  const r = run(f)
  assert.equal(r.status, 2, '마커가 있어도 검사한다')
  assert.ok(!r.stderr.includes('korean-writing:ignore'), '없어진 우회 수단을 안내하지 않는다')
})

test('인용 밖 위반은 같은 파일에서도 잡는다 (예외가 파일이 아니라 구간)', () => {
  const f = join(dir, 'mixed.md')
  writeFileSync(f, '> 인용 안 — 통과.\n\n한국어 본문 — 여기는 막힌다.\n')
  assert.equal(run(f).status, 2)
})

test('fail-open: stdin이 JSON이 아니면 exit 0', () => {
  const r = spawnSync('node', [SCRIPT], { input: 'not json', encoding: 'utf8' })
  assert.equal(r.status, 0)
})

test('fail-open: 파일이 없으면 exit 0', () => {
  assert.equal(run(join(dir, 'no-such-file.md')).status, 0)
})
