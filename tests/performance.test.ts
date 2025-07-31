import { describe, it } from 'node:test'
import assert from 'node:assert'
import { TextIndenter } from '../src'

describe('Performance Tests', () => {
	const indenter = new TextIndenter()

	it('should handle large documents efficiently', () => {
		// Generate a large hierarchical document
		const lines = []
		for (let i = 1; i <= 1000; i++) {
			lines.push(`A. Section ${i}`)
			lines.push(`1. Item ${i}`)
			lines.push(`a. Sub item ${i}`)
			lines.push(`(1) Nested item ${i}`)
			lines.push(`(a) Deep nested item ${i}`)
			lines.push(`(i) Roman numeral item ${i}`)
		}

		const largeInput = lines.join('\n')

		const startTime = performance.now()
		const result = indenter.indentText(largeInput)
		const endTime = performance.now()

		const processingTime = endTime - startTime

		// Should complete within reasonable time (under 1 second for 6000 lines)
		assert.ok(processingTime < 1000, `Processing took ${processingTime}ms, expected < 1000ms`)

		// Result should be properly formatted
		assert.strictEqual(typeof result, 'string')
		assert.ok(result.length > largeInput.length, 'Output should be longer due to indentation')

		console.log(`✅ Processed ${lines.length} lines in ${processingTime.toFixed(2)}ms`)
	})

	it('should handle deeply nested structures without stack overflow', () => {
		// Create a very deep nesting structure
		const deepInput = `A. Level 0
1. Level 1
a. Level 2
(1) Level 3
(a) Level 4
(i) Level 5 - deepest supported level`

		const result = indenter.indentText(deepInput)

		// Should not throw and should properly indent
		const lines = result.split('\n')
		assert.ok(lines[5].startsWith('                    (i)'), 'Deepest level should be properly indented')
	})

	it('should handle repetitive patterns efficiently', () => {
		// Test with many items at the same level
		const items = Array.from({ length: 1000 }, (_, i) => `${i + 1}. Item ${i + 1}`).join('\n')

		const startTime = performance.now()
		const result = indenter.indentText(items)
		const endTime = performance.now()

		const processingTime = endTime - startTime
		assert.ok(processingTime < 500, `Processing took ${processingTime}ms, expected < 500ms`)

		// All items should be indented at level 1
		const lines = result.split('\n')
		lines.forEach((line) => {
			if (line.trim()) {
				assert.ok(line.startsWith('    '), 'Each item should be indented')
			}
		})
	})
})
