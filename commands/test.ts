import { spawn } from 'node:child_process'
import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

interface TestOptions {
	watch?: boolean
	integration?: boolean
	performance?: boolean
	log?: boolean
	verbose?: boolean
}

class TestRunner {
	private readonly logDir = join(process.cwd(), 'tmp')

	constructor() {
		// Don't create tmp directory here - only create when needed for logging
	}

	public async run(options: TestOptions = {}) {
		console.log('🧪 Hierarchical Text Indenter - Test Runner\n')

		// Show available options if no specific test type selected
		if (!options.integration && !options.performance && !options.watch) {
			this.showMenu()
			const choice = await this.getUserChoice()
			return this.handleChoice(choice)
		}

		// Run specific test based on options
		if (options.watch) {
			return this.runTests(['--watch'], 'Watch Mode')
		}
		if (options.integration) {
			return this.runTests(['tests/integration.test.ts'], 'Integration Tests')
		}
		if (options.performance) {
			return this.runTests(['tests/performance.test.ts'], 'Performance Tests')
		}

		// Default: run all tests
		return this.runTests(['tests/*.test.ts'], 'All Tests', options.log)
	}

	private showMenu() {
		console.log('📋 Test Options:')
		console.log('1. Run all tests')
		console.log('2. Run with detailed logging')
		console.log('3. Run in watch mode')
		console.log('4. Run integration tests only')
		console.log('5. Run performance tests only')
		console.log('6. Exit')
		console.log('')
	}

	private getUserChoice(): Promise<string> {
		return new Promise(async (resolve) => {
			const readline = await import('readline')
			const rl = readline.createInterface({
				input: process.stdin,
				output: process.stdout
			})

			rl.question('Choose an option (1-6): ', (answer: string) => {
				rl.close()
				resolve(answer.trim())
			})
		})
	}

	private async handleChoice(choice: string): Promise<void> {
		switch (choice) {
			case '1':
				return this.runTests(['tests/*.test.ts'], 'All Tests')
			case '2':
				return this.runTests(['tests/*.test.ts'], 'All Tests', true)
			case '3':
				return this.runTests(['--watch', 'tests/*.test.ts'], 'Watch Mode')
			case '4':
				return this.runTests(['tests/integration.test.ts'], 'Integration Tests')
			case '5':
				return this.runTests(['tests/performance.test.ts'], 'Performance Tests')
			case '6':
				console.log('👋 Goodbye!')
				process.exit(0)
				break
			default:
				console.log('❌ Invalid choice. Please try again.')
				const newChoice = await this.getUserChoice()
				return this.handleChoice(newChoice)
		}
	}

	private runTests(args: string[], testType: string, withLogging = false): Promise<void> {
		return new Promise((resolve) => {
			console.log(`🚀 Running ${testType}...\n`)

			const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
			let output = ''
			let hasErrors = false

			// Only create log directory if we're actually logging
			if (withLogging && !existsSync(this.logDir)) {
				mkdirSync(this.logDir, { recursive: true })
			}

			// Build command arguments
			const testArgs = ['--import=tsx', '--test', ...args]

			const testProcess = spawn('node', testArgs, {
				stdio: withLogging ? ['pipe', 'pipe', 'pipe'] : 'inherit',
				shell: true
			})

			if (withLogging) {
				testProcess.stdout?.on('data', (data) => {
					const text = data.toString()
					output += text
					process.stdout.write(text) // Still show in console
				})

				testProcess.stderr?.on('data', (data) => {
					const text = data.toString()
					output += `STDERR: ${text}`
					process.stderr.write(text)
					hasErrors = true
				})
			}

			testProcess.on('close', (code) => {
				const exitCode = code ?? 1 // Default to 1 if code is null

				if (withLogging) {
					this.saveTestLogs(output, exitCode, timestamp, hasErrors, testType)
				}

				if (exitCode === 0) {
					console.log(`\n✅ ${testType} completed successfully!`)
				} else {
					console.log(`\n❌ ${testType} failed with exit code ${exitCode}`)
				}

				resolve()
			})

			testProcess.on('error', (error) => {
				console.error(`❌ Error running tests: ${error.message}`)
				resolve()
			})
		})
	}

	private saveTestLogs(output: string, code: number, timestamp: string, hasErrors: boolean, testType: string) {
		// Add summary to output
		output += `\n\n========== TEST SUMMARY ==========\n`
		output += `Test Type: ${testType}\n`
		output += `Exit Code: ${code}\n`
		output += `Timestamp: ${new Date().toISOString()}\n`
		output += `Has Errors: ${hasErrors}\n`

		if (code !== 0) {
			output += `\n❌ Tests failed with exit code ${code}\n`
			hasErrors = true
		} else {
			output += `\n✅ All tests passed!\n`
		}

		// Write to log file
		const logFile = join(this.logDir, `test-results-${timestamp}.log`)
		writeFileSync(logFile, output, 'utf-8')

		console.log(`\n📝 Test results logged to: ${logFile}`)

		if (hasErrors) {
			console.log('❌ Some tests failed. Check the log file for details.')

			// Create failure summary
			const summaryFile = join(this.logDir, 'latest-test-failures.txt')
			const failureLines = output.split('\n').filter(line =>
				line.includes('✖') ||
				line.includes('AssertionError') ||
				line.includes('Error:') ||
				line.includes('FAIL') ||
				line.includes('not ok')
			)

			if (failureLines.length > 0) {
				const summary = `Test Failures Summary (${timestamp}):\n\n` + failureLines.join('\n')
				writeFileSync(summaryFile, summary, 'utf-8')
				console.log(`📋 Failure summary: ${summaryFile}`)
			}
		} else {
			console.log('✅ All tests passed!')
		}
	}
}

// Parse command line arguments
const args = process.argv.slice(2)
const options: TestOptions = {
	watch: args.includes('--watch') || args.includes('-w'),
	integration: args.includes('--integration') || args.includes('-i'),
	performance: args.includes('--performance') || args.includes('-p'),
	log: args.includes('--log') || args.includes('-l'),
	verbose: args.includes('--verbose') || args.includes('-v')
}

// Help text
if (args.includes('--help') || args.includes('-h')) {
	console.log(`
🧪 Test Runner Help

Usage: node --import=tsx commands/test.ts [options]

Options:
  --watch, -w          Run tests in watch mode
  --integration, -i    Run integration tests only
  --performance, -p    Run performance tests only
  --log, -l           Run with detailed logging
  --verbose, -v       Verbose output
  --help, -h          Show this help message

Interactive Mode:
  Run without arguments to see interactive menu

Examples:
  npm run test                    # Interactive menu
  npm run test -- --log          # All tests with logging
  npm run test -- --watch        # Watch mode
  npm run test -- --integration  # Integration tests only
`)
	process.exit(0)
}

// Run the test runner
const runner = new TestRunner()
runner.run(options).then(() => {
	if (!options.watch) {
		process.exit(0)
	}
}).catch((error) => {
	console.error('❌ Test runner error:', error)
	process.exit(1)
})
