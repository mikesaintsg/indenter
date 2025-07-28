import assert = require("node:assert");

// 1. Ordered marker patterns (prioritize Roman numerals over letters)
const notationPatterns = [
  // Numeric
  { key: "numericPeriod",        re: /^\d+\./ },
  { key: "numericParen",         re: /^\d+\)/ },
  { key: "numericParenthetical", re: /^\(\d+\)/ },
  { key: "numericBracket",       re: /^\[\d+\]/ },
  { key: "numericBrace",         re: /^\{\d+\}/ },
  { key: "numericAngle",         re: /^<\d+>/ },

  // Alphabetical
  { key: "alphaPeriodUpper",  re: /^[A-Z]\./ },
  { key: "alphaParenUpper",   re: /^[A-Z]\)/ },
  { key: "alphaPeriodLower",  re: /^[a-z]\./ },
  { key: "alphaParenLower",   re: /^[a-z]\)/ },
  { key: "alphaBracketUpper", re: /^\[[A-Z]\]/ },

  // Roman Numerals
  { key: "numeralPeriodUpper",  re: /^[IVXLCDM]+\./ },
  { key: "numeralParenUpper",   re: /^[IVXLCDM]+\)/ },
  { key: "numeralPeriodLower",  re: /^[ivxlcdm]+\./ },
  { key: "numeralParenLower",   re: /^[ivxlcdm]+\)/ },
  { key: "numeralBracketUpper", re: /^\[[IVXLCDM]+\]/ },

  // Bullets
  { key: "bulletSolid",        re: /^[\u2022]/ },
  { key: "bulletTriangular",   re: /^[\u2023]/ },
  { key: "bulletHollow",       re: /^[\u25CB]/ },
  { key: "bulletEnDash",       re: /^[\u2013]/ },
  { key: "bulletEmDash",       re: /^[\u2014]/ },
  { key: "bulletHyphen",       re: /^-/ },
  { key: "bulletAsterisk",     re: /^\*/ },
  { key: "bulletPlus",         re: /^\+/ },

  // Other & Region‐Specific
  { key: "circledDigit",       re: /^[\u2460-\u2473]/ },
  { key: "circledParenDigit",  re: /^[\u2474-\u2487]/ },
  { key: "squareBullet",       re: /^[\u25AA]/ },
  { key: "pointerBullet",      re: /^[\u25BA]/ },
  { key: "smallPointerBullet", re: /^[\u25B8]/ }
];

// Bullet keys that allow repeated nesting
const bulletKeys = new Set(['bulletHyphen','bulletAsterisk','bulletPlus']);

// Configuration
const INDENT_SIZE = 2;

// 2. Detect the smallest consistent indent unit from spacing-only lines
function detectIndentUnit(text) {
    const indents = [];
    for (let line of text.split('\n')) {
        if (!line.trim()) continue;
        const lead = line.match(/^ +(?=\S)/);
        if (lead && !detectMarker(line.trim())) {
            indents.push(lead[0].length);
        }
    }
    return indents.length ? Math.min(...indents) : null;
}

// 3. Try to match a marker in the given line
function detectMarker(line: string) {
    for (let { key, re } of notationPatterns) {
        const m = line.match(re);
        if (m) return { key, token: m[0] };
    }
    return null;
}


// 4. The main reindent function
function reindentAdvanced(text: string) {
    const indentUnit = detectIndentUnit(text);
    const stack      = [];
    let prevType     = 'other';   // 'marker' | 'continuation' | 'spacing' | 'other'
    let prevIndent   = '';

    return text
        .split('\n')
        .map(rawLine => {
            // 4a. Blank line → reset everything
            if (!rawLine.trim()) {
                prevType = 'other';
                stack.length = 0;
                prevIndent = '';
                return '';
            }

            // Compute leading spaces and trimmed content
            const trimmed     = rawLine.trimStart();
            const leading     = rawLine.length - trimmed.length;
            const markerInfo  = detectMarker(trimmed);

            // 4b. Marker-based item (only if not a deep spacing indent)
            if (markerInfo && (indentUnit === null || leading < indentUnit)) {
                const { key, token } = markerInfo;
                const content        = trimmed.slice(token.length).trimStart();

                // Reset on context switch (after non-list or spacing)
                if (prevType !== 'marker' && prevType !== 'continuation') {
                    stack.length = 0;
                }

                // Nest or reuse
                const idx = stack.indexOf(key);
                if (idx === -1) {
                    stack.push(key);
                } else {
                    stack.length = idx + 1;
                }

                const level    = stack.indexOf(key);
                const indent   = ' '.repeat(level * INDENT_SIZE);

                // For continuations: indent under the content, not the marker
                prevIndent     = indent + ' '.repeat(token.length + 1);
                prevType       = 'marker';

                return `${indent}${token} ${content}`;
            }

            // 4c. Continuation line of the previous list item
            if (prevType === 'marker' || prevType === 'continuation') {
                prevType = 'continuation';
                return prevIndent + trimmed;
            }

            // 4d. Spacing-only outline (tabs/spaces, no marker)
            if (indentUnit !== null && leading >= indentUnit) {
                const level = Math.floor(leading / indentUnit);
                const indent = ' '.repeat(level * INDENT_SIZE);

                // This is a separate outline context
                prevType = 'spacing';
                stack.length = 0;

                return indent + trimmed;
            }

            // 4e. Anything else: leave unchanged
            prevType = 'other';
            stack.length = 0;
            return rawLine;
        })
        .join('\n');
}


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
`.trim();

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

console.log('--- Original ---\n' + input);
console.log('\n--- Reindented ---\n' + actual);

assert.strictEqual(actual, expected);
