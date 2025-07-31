import { readFileSync, writeFileSync } from 'fs'

class TextIndenter {
	private readonly INDENT_SIZE = 4

	public indentText(input: string): string {
		const lines = input.split('\n')
		const result: string[] = []
		const indentStack: number[] = [0] // Track indent levels
		let inTable = false

		for (let i = 0; i < lines.length; i++) {
			const line = lines[i].trim()

			// Skip empty lines
			if (line === '') {
				result.push('')
				continue
			}

			// Detect table rows (lines with multiple | characters)
			if (this.isTableRow(line)) {
				inTable = true
				const currentLevel = Math.max(0, indentStack.length - 1)
				const indent = ' '.repeat(currentLevel * this.INDENT_SIZE)
				result.push(indent + line)
				continue
			}
			else if (inTable && !this.isTableRow(line) && !this.isTableSeparator(line)) {
				inTable = false
			}

			// Handle table separators
			if (this.isTableSeparator(line)) {
				const currentLevel = Math.max(0, indentStack.length - 1)
				const indent = ' '.repeat(currentLevel * this.INDENT_SIZE)
				result.push(indent + line)
				continue
			}

			// Skip title/header lines (all caps, no list markers)
			if (this.isTitleLine(line)) {
				result.push(line)
				continue
			}

			// Handle special example headers
			if (this.isExampleHeader(line)) {
				const currentLevel = Math.max(0, indentStack.length - 1)
				const indent = ' '.repeat(currentLevel * this.INDENT_SIZE)
				result.push(indent + line)
				continue
			}

			// Detect list marker and determine hierarchy level
			const markerInfo = this.detectListMarker(line)

			if (markerInfo) {
				const { level, content } = markerInfo

				// Adjust indent stack based on hierarchy level
				this.adjustIndentStack(indentStack, level)

				// Calculate indent based on hierarchy level
				const indent = ' '.repeat(level * this.INDENT_SIZE)
				result.push(indent + content)
			}
			else {
				// For continuation lines, use the current indent level
				const currentLevel = Math.max(0, indentStack.length - 1)
				const indent = ' '.repeat(currentLevel * this.INDENT_SIZE)
				result.push(indent + line)
			}
		}

		return result.join('\n')
	}

	private isTitleLine(line: string): boolean {
		// Check if it's a title (all caps, no list markers, not a table)
		const titlePattern = /^[A-Z\s\d.-]+$/
		const hasListMarker = this.detectListMarker(line) !== null
		const isTable = this.isTableRow(line) || this.isTableSeparator(line)

		return titlePattern.test(line) && !hasListMarker && !isTable && line.length > 0
	}

	private isTableRow(line: string): boolean {
		// Check if line contains multiple pipe characters (table structure)
		const pipeCount = (line.match(/\|/g) || []).length
		return pipeCount >= 2
	}

	private isTableSeparator(line: string): boolean {
		// Check if line is a table separator (dashes and pipes)
		return /^[|\-\s]+$/.test(line) && line.includes('|')
	}

	private isExampleHeader(line: string): boolean {
		// Check for example headers like "Example 1", "Example 2", etc.
		return /^Example\s+\d+/.test(line)
	}

	private detectListMarker(line: string): { level: number, content: string } | null {
		// Define hierarchy patterns in order of precedence
		const patterns = [
			// Level 0: Main sections (A., B., C., etc.)
			{ regex: /^([A-Z]\.)\s+(.*)$/, level: 0 },

			// Level 1: Numbered items (1., 2., 3., etc.)
			{ regex: /^(\d+\.)\s+(.*)$/, level: 1 },

			// Level 2: Lettered sub-items (a., b., c., etc.)
			{ regex: /^([a-z]\.)\s+(.*)$/, level: 2 },

			// Level 3: Parenthetical numbered ((1), (2), (3), etc.)
			{ regex: /^(\(\d+\))\s+(.*)$/, level: 3 },

			// Level 5: Parenthetical roman numerals ((i), (ii), (iii), (iv), (v), etc.) - Check BEFORE alphabetic
			{ regex: /^(\((i{1,3}|ii|iii|iv|v|vi{0,3}|vii|viii|ix|x|xi{0,3}|xii|xiii)\))\s+(.*)$/, level: 5 },

			// Level 4: Parenthetical lettered ((a), (b), (c), etc.) - excluding roman numerals
			{ regex: /^(\([a-hj-z]\))\s+(.*)$/, level: 4 },
		]

		for (const pattern of patterns) {
			const match = line.match(pattern.regex)
			if (match) {
				return {
					level: pattern.level,
					content: match[1] + ' ' + match[match.length - 1], // Use the last capture group which is the text content
				}
			}
		}

		return null
	}

	private adjustIndentStack(indentStack: number[], newLevel: number): void {
		// Adjust the stack to match the new hierarchy level
		if (newLevel >= indentStack.length) {
			// Going deeper - add new levels
			while (indentStack.length <= newLevel) {
				indentStack.push(indentStack.length)
			}
		}
		else {
			// Going back up - remove levels
			indentStack.length = newLevel + 1
		}
	}
}

const indenter = new TextIndenter()

try {
	const content = readFileSync('input.txt', 'utf-8')
	const indented = indenter.indentText(content)

	writeFileSync('output.txt', indented, 'utf-8')

	console.log('✅ Successfully indented text and saved to: output.txt')

	console.log('\n📝 Input (first 50 lines):')
	console.log(content.split('\n').slice(0, 50).join('\n'))
	console.log('\n📝 Output (first 50 lines):')
	console.log(indented.split('\n').slice(0, 50).join('\n'))
}
catch (error) {
	console.error('❌ Error processing file:', error)
}
