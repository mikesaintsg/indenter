import * as assert from 'node:assert'

// ----------------------------------------------------------------------------
// 1. Full, Ordered marker patterns
//
//    We order Roman‐numeral patterns before alphabetical to ensure `i)`
//    matches as a numeral, not a letter. Numeric, bullets, and region‐
//    specific markers follow.
// ----------------------------------------------------------------------------
const notationPatterns = [
	// Numeric List Markers
	{ key: 'numericPeriod', re: /^\d+\./ },
	{ key: 'numericParen', re: /^\d+\)/ },
	{ key: 'numericParenthetical', re: /^\(\d+\)/ },
	{ key: 'numericBracket', re: /^\[\d+\]/ },
	{ key: 'numericBrace', re: /^\{\d+\}/ },
	{ key: 'numericAngle', re: /^<\d+>/ },

	// Roman‐Numeral List Markers
	{ key: 'numeralPeriodUpper', re: /^[IVXLCDM]+\./ },
	{ key: 'numeralParenUpper', re: /^[IVXLCDM]+\)/ },
	{ key: 'numeralPeriodLower', re: /^[ivxlcdm]+\./ },
	{ key: 'numeralParenLower', re: /^[ivxlcdm]+\)/ },
	{ key: 'numeralBracketUpper', re: /^\[[IVXLCDM]+\]/ },

	// Alphabetical List Markers
	{ key: 'alphaPeriodUpper', re: /^[A-Z]\./ },
	{ key: 'alphaParenUpper', re: /^[A-Z]\)/ },
	{ key: 'alphaPeriodLower', re: /^[a-z]\./ },
	{ key: 'alphaParenLower', re: /^[a-z]\)/ },
	{ key: 'alphaBracketUpper', re: /^\[[A-Z]\]/ },

	// Bullet List Markers
	{ key: 'bulletSolid', re: /^[\u2022]/ },
	{ key: 'bulletTriangular', re: /^[\u2023]/ },
	{ key: 'bulletHollow', re: /^[\u25CB]/ },
	{ key: 'bulletEnDash', re: /^[\u2013]/ },
	{ key: 'bulletEmDash', re: /^[\u2014]/ },
	{ key: 'bulletHyphen', re: /^-/ },
	{ key: 'bulletAsterisk', re: /^\*/ },
	{ key: 'bulletPlus', re: /^\+/ },

	// Other & Region‐Specific Markers
	{ key: 'circledDigit', re: /^[\u2460-\u2473]/ },
	{ key: 'circledParenDigit', re: /^[\u2474-\u2487]/ },
	{ key: 'squareBullet', re: /^[\u25AA]/ },
	{ key: 'pointerBullet', re: /^[\u25BA]/ },
	{ key: 'smallPointerBullet', re: /^[\u25B8]/ },
]

// ----------------------------------------------------------------------------
// 2. Bullet keys that allow *repeated* nesting of the same marker.
// ----------------------------------------------------------------------------
const bulletKeys = new Set([
	'bulletHyphen',
	'bulletAsterisk',
	'bulletPlus',
])

// ----------------------------------------------------------------------------
// 3. Configuration
// ----------------------------------------------------------------------------
const INDENT_SIZE = 2

// ----------------------------------------------------------------------------
// 4. Detect the smallest consistent indent unit from spacing‐only lines.
// ----------------------------------------------------------------------------
function detectIndentUnit(text: string): number | null {
	const depths: number[] = []
	for (const line of text.split('\n')) {
		if (!line.trim()) continue
		const m = line.match(/^ +(?=\S)/)
		if (m && !detectMarker(line.trim())) {
			depths.push(m[0].length)
		}
	}
	return depths.length ? Math.min(...depths) : null
}

// ----------------------------------------------------------------------------
// 5. Try to match a marker in the given trimmed line.
//    Returns `{ key, token }` if found, else `null`.
// ----------------------------------------------------------------------------
function detectMarker(line: string): { key: string, token: string } | null {
	for (const { key, re } of notationPatterns) {
		const m = line.match(re)
		if (m) {
			return { key, token: m[0] }
		}
	}
	return null
}

// ----------------------------------------------------------------------------
// 6. Main re-indent function
//
//    - handles blank lines (reset context)
//    - marker‐based items with correct nesting & repeated bullets
//    - multi‐line continuations
//    - spacing‐only outlines
//    - everything else passes through
// ----------------------------------------------------------------------------
function reindentAdvanced(text: string): string {
	// Determine indent unit from pure-spacing lines
	const indentUnit = detectIndentUnit(text)

	// Stack of marker keys to compute nesting levels
	const stack: string[] = []

	// Track last line type & its indent for continuations
	let prevType = 'other' // "marker" | "continuation" | "spacing" | "other"
	let prevIndent = '' // prefix for continuation lines

	// Remember raw leading‐spaces of last marker line
	let lastMarkerLeading: number | null = null

	return text
		.split('\n')
		.map((rawLine) => {
			// 6a. Blank line → reset all context
			if (!rawLine.trim()) {
				prevType = 'other'
				stack.length = 0
				prevIndent = ''
				lastMarkerLeading = null
				return ''
			}

			// Compute trimmed content & leading‐spaces count
			const trimmed = rawLine.trimStart()
			const leading = rawLine.length - trimmed.length

			// Attempt to detect a list marker
			const info = detectMarker(trimmed)

			// Marker‐based list item
			if (info) {
				const { key, token } = info
				const content = trimmed.slice(token.length).trimStart()

				// Decide whether to push new nesting or reuse
				if (prevType === 'spacing' || prevType === 'continuation') {
					// spacing‐only or continuing lines always nest deeper
					stack.push(key)
				}
				else if (
					bulletKeys.has(key)
					&& lastMarkerLeading !== null
					&& leading > lastMarkerLeading
				) {
					// repeatable bullet & truly more indented → nest deeper
					stack.push(key)
				}
				else {
					// non‐repeatable or same‐level bullet: reuse existing level
					const idx = stack.indexOf(key)
					if (idx === -1) stack.push(key)
					else stack.length = idx + 1
				}

				// Record this marker's raw indent for next bullet check
				lastMarkerLeading = leading
				prevType = 'marker'

				// Build output indent from stack depth
				const level = stack.length - 1
				const indent = ' '.repeat(level * INDENT_SIZE)

				// Prepare continuation prefix
				prevIndent = indent + ' '.repeat(token.length + 1)

				// Emit normalized marker + content
				return `${indent}${token} ${content}`
			}

			// Continuation of previous list item
			if (prevType === 'marker' || prevType === 'continuation') {
				prevType = 'continuation'
				return prevIndent + trimmed
			}

			// Spacing‐only outline (no marker but indented)
			if (indentUnit !== null && leading >= indentUnit) {
				const level = Math.floor(leading / indentUnit)
				const indent = ' '.repeat(level * INDENT_SIZE)

				prevType = 'spacing'
				stack.length = 0 // break list context
				lastMarkerLeading = null // no marker to compare
				return indent + trimmed
			}

			// Anything else: leave unchanged, reset context
			prevType = 'other'
			stack.length = 0
			lastMarkerLeading = null
			return rawLine
		})
		.join('\n')
}

// ----------------------------------------------------------------------------
// 7. Example & Self‐Test
// ----------------------------------------------------------------------------
const input = `
1. Root item line one
   still part of root item
a) Child level 1
More of child line
i) Child level 2
ii) Another level 2
b) Back to level 1

    A spacing-only outline level 1
        Indent-only level 2

- Bullet at root
- Another bullet at same level
- Yet another
    - Nested bullet via spacing
* Repeated asterisk for deeper nesting
+ Plus for even deeper

1. New section root (reset on blank)
`.trim()

const expected = `
1. Root item line one
   still part of root item
  a) Child level 1
     More of child line
    i) Child level 2
    ii) Another level 2
  b) Back to level 1

  A spacing-only outline level 1
    Indent-only level 2

- Bullet at root
- Another bullet at same level
- Yet another
  - Nested bullet via spacing
    * Repeated asterisk for deeper nesting
      + Plus for even deeper

1. New section root (reset on blank)
`.trim()

const actual = reindentAdvanced(input)
console.log('--- Reindented ---\n' + actual)
assert.strictEqual(actual, expected)
