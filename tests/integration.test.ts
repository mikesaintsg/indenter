import { describe, it } from 'node:test'
import assert from 'node:assert'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { TextIndenter } from '../src'

describe('Integration Tests', () => {
	const indenter = new TextIndenter()

	it('should process the real input.txt file without errors', () => {
		try {
			const inputPath = join(process.cwd(), 'examples', 'input.txt')
			const content = readFileSync(inputPath, 'utf-8')

			// Should not throw an error
			const result = indenter.indentText(content)

			// Basic validation - result should be a string and not empty
			assert.strictEqual(typeof result, 'string')
			assert.ok(result.length > 0)

			// Should contain the original content (just indented)
			const originalLines = content.split('\n').length
			const resultLines = result.split('\n').length
			assert.strictEqual(resultLines, originalLines, 'Line count should be preserved')
		}
		catch (error: unknown) {
			if (error instanceof Error && (error as NodeJS.ErrnoException).code === 'ENOENT') {
				// Skip test if input.txt doesn't exist
				console.log('⚠️  Skipping integration test - input.txt not found')
				return
			}
			throw error
		}
	})

	it('should properly indent known patterns from input.txt', () => {
		const sampleContent = `A. Coverage
1. Covered Property
a. Building, meaning the building or structure described in the Declarations, including:
(1) Completed additions;
(2) Fixtures, including outdoor fixtures;
(3) Permanently installed:
(a) Machinery; and
(b) Equipment;
(i) Roman numeral item
(ii) Another roman numeral
2. Property Not Covered`

		const result = indenter.indentText(sampleContent)

		// Verify specific indentation patterns
		const lines = result.split('\n')

		// A. should be at level 0 (no indent)
		assert.ok(lines[0].startsWith('A. Coverage'))

		// 1. should be at level 1 (4 spaces)
		assert.ok(lines[1].startsWith('    1. Covered Property'))

		// a. should be at level 2 (8 spaces)
		assert.ok(lines[2].startsWith('        a. Building'))

		// (i) should be at level 5 (20 spaces)
		const romanLine = lines.find(line => line.trim().startsWith('(i) Roman'))
		assert.ok(romanLine?.startsWith('                    (i) Roman'))
	})

	it('should debug and validate actual indentation output', () => {
		// Test cases that were in debug-indentation.ts
		const testCases = [
			{
				name: 'Parenthetical lettered hierarchy',
				input: `(1) Nested item
(a) Sub-nested item one
(b) Sub-nested item two
(c) Sub-nested item three`,
				expectedPattern: {
					'(1)': 12, // Level 3
					'(a)': 16, // Level 4
					'(b)': 16, // Level 4
					'(c)': 16  // Level 4
				}
			},
			{
				name: 'Roman numerals hierarchy',
				input: `(b) Sub-nested item
(i) Roman numeral one
(ii) Roman numeral two
(iii) Roman numeral three`,
				expectedPattern: {
					'(b)': 16,  // Level 4
					'(i)': 20,  // Level 5
					'(ii)': 20, // Level 5
					'(iii)': 20 // Level 5
				}
			},
			{
				name: 'Complete hierarchy chain',
				input: `A. Coverage
1. Covered Property
a. Building
(1) Completed additions
(a) Machinery
(i) Roman numeral`,
				expectedPattern: {
					'A.': 0,   // Level 0
					'1.': 4,   // Level 1
					'a.': 8,   // Level 2
					'(1)': 12, // Level 3
					'(a)': 16, // Level 4
					'(i)': 20  // Level 5
				}
			}
		]

		testCases.forEach((testCase) => {
			const result = indenter.indentText(testCase.input)
			const lines = result.split('\n')

			// Validate each expected pattern
			Object.entries(testCase.expectedPattern).forEach(([marker, expectedSpaces]) => {
				const matchingLine = lines.find(line => line.trim().startsWith(marker))
				assert.ok(matchingLine, `Should find line starting with ${marker}`)

				const actualSpaces = matchingLine!.length - matchingLine!.trimStart().length
				assert.strictEqual(
					actualSpaces,
					expectedSpaces,
					`${testCase.name}: ${marker} should be indented ${expectedSpaces} spaces, got ${actualSpaces}`
				)
			})
		})
	})
})
