#!/usr/bin/env node
// Copies a shakedown's screenshots into out/ beside its shakedown.json, named the way board.mjs
// names them, without tldraw: for -pr-comments runs, which have no board.
//   <scenario id>-step-<n>.jpg       each step's shot
//   <scenario id>-base-step-<n>.jpg  each Base step's shot
//   <scenario id>-<title slug>.jpg   the scenario's result shot
// Shrinks them to JPEGs at most 1120 wide with sips (macOS) when it is installed, otherwise
// copies them as they are, keeping their extension. A copy at least as new as its source is reused.
// Prints { out, files: { <scenario id>: { steps: [...], base_steps: [...], image } } } with the
// file names written, so the report links to what is really there.
// Usage: node shots.mjs <shakedown.json>
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { dirname, extname, join, resolve } from 'node:path'

const [jsonPath] = process.argv.slice(2)
if (!jsonPath) {
	console.error('Usage: node shots.mjs <shakedown.json>')
	process.exit(1)
}

const data = JSON.parse(readFileSync(jsonPath, 'utf8'))
const outDir = join(dirname(resolve(jsonPath)), 'out')
mkdirSync(outDir, { recursive: true })

const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50)
const missing = []

function prepare(src, name) {
	if (!src) return null
	if (!existsSync(src)) {
		missing.push(src)
		return null
	}
	const fresh = (f) => existsSync(join(outDir, f)) && statSync(join(outDir, f)).mtimeMs >= statSync(src).mtimeMs
	const jpg = `${name}.jpg`
	if (fresh(jpg)) return jpg
	try {
		execFileSync('sips', ['-s', 'format', 'jpeg', '-Z', '1120', src, '--out', join(outDir, jpg)], { stdio: 'ignore' })
		return jpg
	} catch {
		const file = `${name}${extname(src).toLowerCase()}`
		if (!fresh(file)) copyFileSync(src, join(outDir, file))
		return file
	}
}

const files = {}
for (const f of data.features ?? []) {
	for (const s of f.scenarios ?? []) {
		const steps = (shots, prefix) => (s.steps ?? []).map((_, i) => prepare(shots?.find((x) => x.step === i + 1)?.image, `${s.id}-${prefix}step-${i + 1}`))
		const entry = {
			steps: steps(s.shots, ''),
			base_steps: s.base_shots?.length ? steps(s.base_shots, 'base-') : [],
			image: prepare(s.image, `${s.id}-${slug(s.title ?? '')}`),
		}
		if (entry.image || entry.steps.some(Boolean)) files[s.id] = entry
	}
}

if (missing.length) console.error(`Not found, so left out:\n${missing.map((m) => `- ${m}`).join('\n')}`)
console.log(JSON.stringify({ out: outDir, files }, null, 2))
