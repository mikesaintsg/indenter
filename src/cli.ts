#!/usr/bin/env node

import { TextIndenter } from './index.js'
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join, dirname, basename, extname, resolve } from 'node:path'

interface CliOptions {
	input?: string
	output?: string
	demo?: boolean
	help?: boolean
}

function showHelp(): void {
	console.log(`
🎯 Hierarchical Text Indenter CLI

USAGE:
  indent [OPTIONS] [INPUT_FILE]

OPTIONS:
  --demo, -d         Run demonstration with sample hierarchical text
  --output, -o FILE  Specify output file (default: ./tmp/[filename]-indented.txt)
  --help, -h         Show this help message

EXAMPLES:
  indent --demo                    # Run demo with sample text
  indent document.txt              # Indent document.txt to ./tmp/document-indented.txt
  indent input.txt -o output.txt   # Indent input.txt to output.txt
  indent -d -o my-demo.txt         # Run demo and save to my-demo.txt

SUPPORTED HIERARCHICAL MARKERS:
  • Main sections: A., B., C...
  • Numbered items: 1., 2., 3...
  • Lettered sub-items: a., b., c...
  • Parenthetical numbers: (1), (2), (3)...
  • Parenthetical letters: (a), (b), (c)...
  • Parenthetical roman: (i), (ii), (iii)...

The indenter automatically detects hierarchy levels and applies proper indentation.
Tables and special formatting are preserved.
`)
}

function parseArgs(args: string[]): CliOptions {
	const options: CliOptions = {}
	let i = 0

	while (i < args.length) {
		const arg = args[i]

		switch (arg) {
			case '--help':
			case '-h':
				options.help = true
				break
			case '--demo':
			case '-d':
				options.demo = true
				break
			case '--output':
			case '-o':
				if (i + 1 >= args.length) {
					throw new Error('--output requires a filename')
				}
				options.output = args[++i]
				break
			default:
				if (arg.startsWith('-')) {
					throw new Error(`Unknown option: ${arg}`)
				}
				if (!options.input) {
					options.input = arg
				} else {
					throw new Error('Multiple input files not supported')
				}
				break
		}
		i++
	}

	return options
}

function createDemoContent(): string {
	return `RECIPE COLLECTION AND COOKING GUIDE

A. Breakfast Recipes
Start your day with these delicious and nutritious breakfast options.

1. Pancakes and Waffles
These fluffy breakfast treats are perfect for weekend mornings.

a. Classic Buttermilk Pancakes
A traditional recipe that never goes out of style, featuring:
(1) Basic ingredients needed:
(2) Flour, eggs, milk, and baking powder;
(3) Optional enhancements:
(a) Fresh blueberries; and
(b) Chocolate chips;
(i) Dark chocolate works best for rich flavor
(ii) Semi-sweet chips are great for kids
(4) Cooking techniques for perfect results:
(a) Heat griddle to medium temperature;
(b) Pour batter in circular motions;
(c) Flip when bubbles form on surface; and
(d) Serve immediately while hot;

b. Belgian Waffles
Crispy outside, fluffy inside - the perfect waffle experience:
(1) Equipment needed: waffle iron and mixing bowls;
(2) Ingredients: similar to pancakes but with extra butter;
(3) Topping suggestions: maple syrup, fresh fruit, whipped cream;

2. Egg Dishes
Versatile protein-rich options for any breakfast preference.

a. Scrambled eggs with herbs;
b. French toast with cinnamon;
c. Breakfast burritos with vegetables;

B. Lunch Options

1. Sandwiches and Wraps
Quick and satisfying midday meals.

a. Club sandwich preparation involves:
(1) Toasting bread to golden brown; and
(2) Layering ingredients in proper order.

2. Salads and Soups
Light yet filling options for health-conscious diners.

a. Garden salad with mixed greens; and
b. Tomato soup with fresh basil.

| Cooking Time Reference |           |          |
|------------------------|-----------|----------|
| Pancakes:              |           | 3-4 mins |
| Waffles:               |           | 4-5 mins |
| Scrambled Eggs:        |           | 2-3 mins |

The above table shows approximate cooking times for breakfast items.

C. Kitchen Safety Guidelines

1. Food Handling Best Practices
Always maintain proper hygiene and temperature control.

a. Wash hands thoroughly before cooking; and
b. Keep raw and cooked foods separated at all times.`
}

function ensureDirectory(filePath: string): void {
	const dir = dirname(filePath)
	if (!existsSync(dir)) {
		mkdirSync(dir, { recursive: true })
	}
}

function getDefaultOutputPath(inputPath: string): string {
	const tmpDir = join(process.cwd(), 'tmp')
	const inputName = basename(inputPath, extname(inputPath))
	const extension = extname(inputPath) || '.txt'
	return join(tmpDir, `${inputName}-indented${extension}`)
}

async function processFile(inputPath: string, outputPath?: string): Promise<void> {
	const resolvedInputPath = resolve(inputPath)

	if (!existsSync(resolvedInputPath)) {
		console.error(`❌ Error: Input file '${inputPath}' not found`)
		process.exit(1)
	}

	console.log(`📖 Reading input file: ${inputPath}`)
	const content = readFileSync(resolvedInputPath, 'utf-8')
	const finalOutputPath = outputPath || getDefaultOutputPath(resolvedInputPath)

	// Process the content
	console.log('🚀 Processing text with hierarchical indenter...')
	const indenter = new TextIndenter()
	const startTime = performance.now()
	const indentedContent = indenter.indentText(content)
	const endTime = performance.now()

	// Ensure output directory exists and write the file
	ensureDirectory(finalOutputPath)
	writeFileSync(finalOutputPath, indentedContent, 'utf-8')

	// Show results
	const processingTime = (endTime - startTime).toFixed(2)
	const inputLines = content.split('\n').length
	const outputLines = indentedContent.split('\n').length

	console.log(`\n✅ Processing complete!`)
	console.log(`📊 Statistics:`)
	console.log(`   • Input lines: ${inputLines}`)
	console.log(`   • Output lines: ${outputLines}`)
	console.log(`   • Processing time: ${processingTime}ms`)
	console.log(`   • Output saved to: ${finalOutputPath}`)
}

async function runDemo(outputPath?: string): Promise<void> {
	console.log('🎭 Hierarchical Text Indenter - Demo Mode\n')
	console.log('📝 Creating demo document with hierarchical structure...')

	const content = createDemoContent()
	const finalOutputPath = outputPath || join(process.cwd(), 'tmp', 'demo-indented.txt')

	console.log(`📄 Demo document contains ${content.split('\n').length} lines of unindented text\n`)

	// Process the demo content
	console.log('🚀 Processing demo text with hierarchical indenter...')
	const indenter = new TextIndenter()
	const startTime = performance.now()
	const indentedContent = indenter.indentText(content)
	const endTime = performance.now()

	// Ensure output directory exists and write the file
	ensureDirectory(finalOutputPath)
	writeFileSync(finalOutputPath, indentedContent, 'utf-8')

	// Show results
	const processingTime = (endTime - startTime).toFixed(2)
	const inputLines = content.split('\n').length
	const outputLines = indentedContent.split('\n').length

	console.log(`\n✅ Demo processing complete!`)
	console.log(`📊 Statistics:`)
	console.log(`   • Input lines: ${inputLines}`)
	console.log(`   • Output lines: ${outputLines}`)
	console.log(`   • Processing time: ${processingTime}ms`)
	console.log(`   • Output saved to: ${finalOutputPath}`)

	console.log(`\n🎉 Demo completed! Check the output file to see the hierarchical indentation in action.`)
	console.log(`\n💡 Try it with your own files:`)
	console.log(`   indent your-document.txt`)
	console.log(`   indent your-file.txt -o custom-output.txt`)
}

async function main(): Promise<void> {
	try {
		const args = process.argv.slice(2)

		if (args.length === 0) {
			showHelp()
			return
		}

		const options = parseArgs(args)

		if (options.help) {
			showHelp()
			return
		}

		if (options.demo) {
			await runDemo(options.output)
		} else if (options.input) {
			await processFile(options.input, options.output)
		} else {
			console.error('❌ Error: No input file specified and --demo not used')
			console.log('Use --help for usage information')
			process.exit(1)
		}

	} catch (error) {
		if (error instanceof Error) {
			console.error(`❌ Error: ${error.message}`)
		} else {
			console.error(`❌ Unknown error occurred: ${error}`)
		}
		process.exit(1)
	}
}

// Only run if this file is executed directly
if (import.meta.url.startsWith('file:') && process.argv[1]?.endsWith('cli.ts')) {
	main().catch((error) => {
		console.error('❌ Fatal error:', error)
		process.exit(1)
	})
}
