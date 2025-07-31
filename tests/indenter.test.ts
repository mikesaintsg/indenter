import { describe, it } from 'node:test'
import assert from 'node:assert'
import { TextIndenter } from '../src'

describe('TextIndenter', () => {
	const indenter = new TextIndenter()

	describe('Basic List Markers', () => {
		it('should indent main sections (A., B., C.)', () => {
			const input = `A. First section
B. Second section
C. Third section`

			const expected = `A. First section
B. Second section
C. Third section`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should indent numbered items (1., 2., 3.)', () => {
			const input = `A. Main section
1. First item
2. Second item
3. Third item`

			const expected = `A. Main section
    1. First item
    2. Second item
    3. Third item`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should indent lettered sub-items (a., b., c.)', () => {
			const input = `1. First item
a. Sub item one
b. Sub item two
c. Sub item three`

			const expected = `    1. First item
        a. Sub item one
        b. Sub item two
        c. Sub item three`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should indent parenthetical numbered ((1), (2), (3))', () => {
			const input = `a. Sub item
(1) Nested item one
(2) Nested item two
(3) Nested item three`

			const expected = `        a. Sub item
            (1) Nested item one
            (2) Nested item two
            (3) Nested item three`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should indent parenthetical lettered ((a), (b), (c))', () => {
			const input = `(1) Nested item
(a) Sub-nested item one
(b) Sub-nested item two
(c) Sub-nested item three`

			const expected = `            (1) Nested item
                (a) Sub-nested item one
                (b) Sub-nested item two
                (c) Sub-nested item three`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should indent roman numerals ((i), (ii), (iii))', () => {
			const input = `(b) Sub-nested item
(i) Roman numeral one
(ii) Roman numeral two
(iii) Roman numeral three`

			const expected = `                (b) Sub-nested item
                    (i) Roman numeral one
                    (ii) Roman numeral two
                    (iii) Roman numeral three`

			assert.strictEqual(indenter.indentText(input), expected)
		})
	})

	describe('Hierarchy Navigation', () => {
		it('should handle complex nested hierarchy', () => {
			const input = `A. Coverage
1. Covered Property
a. Building, meaning the building or structure
(1) Completed additions;
(2) Fixtures, including outdoor fixtures;
(a) Machinery; and
(b) Equipment;
(i) Test roman numeral
(ii) Another roman numeral
2. Property Not Covered
B. Additional Coverage`

			const expected = `A. Coverage
    1. Covered Property
        a. Building, meaning the building or structure
            (1) Completed additions;
            (2) Fixtures, including outdoor fixtures;
                (a) Machinery; and
                (b) Equipment;
                    (i) Test roman numeral
                    (ii) Another roman numeral
    2. Property Not Covered
B. Additional Coverage`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should handle jumping back to higher levels', () => {
			const input = `A. First section
1. First item
a. Sub item
(i) Roman numeral
B. Second section
1. New numbered item`

			const expected = `A. First section
    1. First item
        a. Sub item
                    (i) Roman numeral
B. Second section
    1. New numbered item`

			assert.strictEqual(indenter.indentText(input), expected)
		})
	})

	describe('Special Content Handling', () => {
		it('should preserve title lines (all caps)', () => {
			const input = `COMMERCIAL PROPERTY CP 00 10 10 12
BUILDING AND PERSONAL PROPERTY COVERAGE FORM
A. Coverage`

			const expected = `COMMERCIAL PROPERTY CP 00 10 10 12
BUILDING AND PERSONAL PROPERTY COVERAGE FORM
A. Coverage`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should handle continuation lines', () => {
			const input = `A. Coverage
We will pay for direct physical loss of or damage to Covered Property
at the premises described in the Declarations caused by or resulting
from any Covered Cause of Loss.
1. Covered Property`

			const expected = `A. Coverage
We will pay for direct physical loss of or damage to Covered Property
at the premises described in the Declarations caused by or resulting
from any Covered Cause of Loss.
    1. Covered Property`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should handle table structures', () => {
			const input = `A. Example
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
B. Next section`

			const expected = `A. Example
| Column 1 | Column 2 | Column 3 |
|----------|----------|----------|
| Data 1   | Data 2   | Data 3   |
B. Next section`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should handle example headers', () => {
			const input = `a. Examples
Example 1
Some example content
Example 2
More example content`

			const expected = `        a. Examples
        Example 1
        Some example content
        Example 2
        More example content`

			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should preserve empty lines', () => {
			const input = `A. First section

B. Second section

1. Item with space above`

			const expected = `A. First section

B. Second section

    1. Item with space above`

			assert.strictEqual(indenter.indentText(input), expected)
		})
	})

	describe('Edge Cases', () => {
		it('should handle empty input', () => {
			assert.strictEqual(indenter.indentText(''), '')
		})

		it('should handle input with only whitespace', () => {
			const input = '   \n\t\n   '
			const expected = '\n\n'
			assert.strictEqual(indenter.indentText(input), expected)
		})

		it('should handle mixed case scenarios', () => {
			const input = `A. Section
Some regular text without markers
1. Numbered item
More continuation text
a. Lettered item`

			const expected = `A. Section
Some regular text without markers
    1. Numbered item
    More continuation text
        a. Lettered item`

			assert.strictEqual(indenter.indentText(input), expected)
		})
	})

	describe('Convenience Function', () => {
		it('should work with the convenience function', () => {
			const input = `A. Test
1. Item`

			const expected = `A. Test
    1. Item`

			assert.strictEqual(indenter.indentText(input), expected)
		})
	})
})
