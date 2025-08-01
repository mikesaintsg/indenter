# Hierarchical Text Indenter

A TypeScript library and CLI tool for automatically indenting hierarchical text documents with support for various list markers, structured documents, and nested content.

[![npm version](https://badge.fury.io/js/hierarchical-text-indenter.svg)](https://badge.fury.io/js/hierarchical-text-indenter)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- ✅ **Multiple List Marker Support**: Handles A., 1., a., (1), (a), (i), (ii), etc.
- ✅ **Smart Hierarchy Detection**: Automatically detects and maintains proper nesting levels
- ✅ **Table Support**: Preserves table formatting with proper indentation
- ✅ **CLI Tool Included**: Command-line interface for processing files
- ✅ **Interactive Demo**: Built-in demo mode to try the indenter
- ✅ **Document Friendly**: Optimized for complex structured documents and policies
- ✅ **TypeScript Support**: Full type safety and IntelliSense support
- ✅ **Zero Dependencies**: Lightweight with no external dependencies

## Installation

```bash
# Install globally to use the CLI anywhere
npm install -g hierarchical-text-indenter

# Or install locally in your project
npm install hierarchical-text-indenter
```

## CLI Usage

The package includes a powerful command-line interface for processing text files.

### Quick Demo

```bash
# Try the demo to see how it works
indent --demo

# Run demo and save to a custom file
indent --demo -o my-demo-output.txt
```

### Process Files

```bash
# Process a file (saves to tmp/filename-indented.txt by default)
indent document.txt

# Process with custom output location
indent input.txt -o output.txt

# Get help
indent --help
```

### CLI Options

```
🎯 Hierarchical Text Indenter CLI

USAGE:
  indent [OPTIONS] [INPUT_FILE]

OPTIONS:
  --demo, -d         Run demonstration with sample hierarchical text
  --output, -o FILE  Specify output file (default: tmp/[input-name]-indented.txt)
  --help, -h         Show this help message

EXAMPLES:
  indent --demo                    # Run demo with sample text
  indent document.txt              # Indent document.txt to tmp/document-indented.txt
  indent input.txt -o output.txt   # Indent input.txt to output.txt
  indent -d -o custom-demo.txt     # Run demo and save to custom-demo.txt
```

## Library Usage

### Using the Convenience Function

```typescript
import { indentText } from 'hierarchical-text-indenter'

const input = `A. First section
1. First item
a. Sub item
(1) Nested item
(i) Roman numeral item`

const result = indentText(input)
console.log(result)
```

**Output:**
```
A. First section
    1. First item
        a. Sub item
            (1) Nested item
                    (i) Roman numeral item
```

### Using the Class API

```typescript
import { HierarchicalIndenter } from 'hierarchical-text-indenter'

const indenter = new HierarchicalIndenter()
const result = indenter.indentText(input)
```

## Examples

### Basic Hierarchy

**Input:**
```
A. First section
1. First item
a. Sub item
(1) Nested item
(i) Roman numeral item
```

**Output:**
```
A. First section
    1. First item
        a. Sub item
            (1) Nested item
                    (i) Roman numeral item
```

### Mixed Markers

**Input:**
```
A. Executive Summary
B. Implementation Plan
1. Phase One
a. Initial setup
b. Configuration
(1) Database setup
(2) Security configuration
(i) Authentication
(ii) Authorization
2. Phase Two
a. Testing
b. Deployment
C. Conclusion
```

**Output:**
```
A. Executive Summary
B. Implementation Plan
    1. Phase One
        a. Initial setup
        b. Configuration
            (1) Database setup
            (2) Security configuration
                    (i) Authentication
                    (ii) Authorization
    2. Phase Two
        a. Testing
        b. Deployment
C. Conclusion
```

### Complex Document Structure

**Input:**
```
A. POLICY OVERVIEW
1. Purpose and Scope
a. Applicability
(1) All employees
(2) Contractors
(i) Full-time contractors
(ii) Part-time contractors
b. Enforcement
2. Definitions
B. PROCEDURES
1. Access Control
a. User Authentication
(1) Multi-factor authentication required
(i) Hardware tokens
(ii) Software tokens
(iii) Biometric verification
(2) Password requirements
(i) Minimum 12 characters
(ii) Special characters required
(iii) Regular rotation policy
b. Authorization Levels
(1) Administrative access
(2) Standard user access
(3) Guest access
2. Data Classification
a. Confidential data
b. Internal data
c. Public data
C. COMPLIANCE AND MONITORING
```

**Output:**
```
A. POLICY OVERVIEW
    1. Purpose and Scope
        a. Applicability
            (1) All employees
            (2) Contractors
                    (i) Full-time contractors
                    (ii) Part-time contractors
        b. Enforcement
    2. Definitions
B. PROCEDURES
    1. Access Control
        a. User Authentication
            (1) Multi-factor authentication required
                    (i) Hardware tokens
                    (ii) Software tokens
                    (iii) Biometric verification
            (2) Password requirements
                    (i) Minimum 12 characters
                    (ii) Special characters required
                    (iii) Regular rotation policy
        b. Authorization Levels
            (1) Administrative access
            (2) Standard user access
            (3) Guest access
    2. Data Classification
        a. Confidential data
        b. Internal data
        c. Public data
C. COMPLIANCE AND MONITORING
```

### Table Support

**Input:**
```
A. Financial Report
1. Revenue Analysis
a. Q1 Results

| Quarter | Revenue | Growth |
|---------|---------|--------|
| Q1      | $1.2M   | 15%    |
| Q2      | $1.4M   | 17%    |

b. Breakdown by department
(1) Sales department
(2) Marketing department
2. Expense Analysis
B. Future Projections
```

**Output:**
```
A. Financial Report
    1. Revenue Analysis
        a. Q1 Results

        | Quarter | Revenue | Growth |
        |---------|---------|--------|
        | Q1      | $1.2M   | 15%    |
        | Q2      | $1.4M   | 17%    |

        b. Breakdown by department
            (1) Sales department
            (2) Marketing department
    2. Expense Analysis
B. Future Projections
```

### Deep Nesting

**Input:**
```
A. System Architecture
1. Frontend Layer
a. User Interface
(1) Web application
(i) React components
(ii) State management
(iii) Routing
(iv) Authentication flows
b. Mobile application
(1) iOS app
(i) Native components
(ii) API integration
(2) Android app
2. Backend Layer
a. API Gateway
b. Microservices
(1) User service
(2) Data service
(3) Notification service
B. Infrastructure
1. Cloud Services
2. Database Systems
a. Primary database
b. Cache layer
C. Security Framework
```

**Output:**
```
A. System Architecture
    1. Frontend Layer
        a. User Interface
            (1) Web application
                    (i) React components
                    (ii) State management
                    (iii) Routing
                    (iv) Authentication flows
        b. Mobile application
            (1) iOS app
                    (i) Native components
                    (ii) API integration
            (2) Android app
    2. Backend Layer
        a. API Gateway
        b. Microservices
            (1) User service
            (2) Data service
            (3) Notification service
B. Infrastructure
    1. Cloud Services
    2. Database Systems
        a. Primary database
        b. Cache layer
C. Security Framework
```

## Supported List Markers

The indenter recognizes and properly handles various list marker types:

- **Uppercase Letters**: A., B., C., ...
- **Numbers**: 1., 2., 3., ...
- **Lowercase Letters**: a., b., c., ...
- **Parenthetical Numbers**: (1), (2), (3), ...
- **Parenthetical Letters**: (a), (b), (c), ...
- **Roman Numerals**: (i), (ii), (iii), (iv), ...

## Configuration

### Indentation

The default indentation is 4 spaces per level, but you can customize this:

```typescript
import { HierarchicalIndenter } from 'hierarchical-text-indenter'

const indenterTabs = new HierarchicalIndenter('\t') // Use tabs
// or
const indenter2Spaces = new HierarchicalIndenter('  ') // Use 2 spaces
```

## API Reference

### `indentText(text: string): string`

Convenience function that creates a HierarchicalIndenter instance and processes the text.

**Parameters:**
- `text` - The input text to indent

**Returns:**
- Properly indented text string

### `class HierarchicalIndenter`

Main class for hierarchical text indentation.

#### Constructor

##### `new HierarchicalIndenter(indentString?: string)`

**Parameters:**
- `indentString` (optional) - String to use for indentation (default: '    ' - 4 spaces)

#### Methods

##### `indentText(text: string): string`

Process and indent the provided text.

**Parameters:**
- `text` - The input text to indent

**Returns:**
- Properly indented text string

## Testing

The package includes comprehensive tests:

```bash
# Run all tests
npm test

# Run tests with detailed logging
npm run test:debug
```

## Development

```bash
# Clone the repository
git clone https://github.com/yourusername/hierarchical-text-indenter.git

# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Try the CLI locally
npm run demo
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a detailed list of changes.
