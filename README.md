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

### Using the Class

```typescript
import { TextIndenter } from 'hierarchical-text-indenter'

const indenter = new TextIndenter()
const result = indenter.indentText(yourText)
```

### CommonJS Support

```javascript
const { indentText } = require('hierarchical-text-indenter')

const result = indentText(yourText)
```

## Hierarchy Levels

The library recognizes the following hierarchy levels with 4-space indentation:

| Level | Pattern | Example | Indentation |
|-------|---------|---------|-------------|
| 0 | `A.`, `B.`, `C.` | Main sections | 0 spaces |
| 1 | `1.`, `2.`, `3.` | Numbered items | 4 spaces |
| 2 | `a.`, `b.`, `c.` | Lettered sub-items | 8 spaces |
| 3 | `(1)`, `(2)`, `(3)` | Parenthetical numbered | 12 spaces |
| 4 | `(a)`, `(b)`, `(c)` | Parenthetical lettered | 16 spaces |
| 5 | `(i)`, `(ii)`, `(iii)` | Parenthetical roman numerals | 20 spaces |

## Examples

### Complex Governance Document

```typescript
import { indentText } from 'hierarchical-text-indenter'

const governanceText = `COMPREHENSIVE POLICY FRAMEWORK

A. Governance Structure
The organizational framework shall encompass multiple layers of oversight.

1. Executive Committee
Primary decision-making body with broad administrative authority.

a. Chairman responsibilities include:
(1) Strategic planning oversight;
(2) Board meeting coordination;
(3) External stakeholder relations:
(a) Government liaison activities;
(b) Industry partnership management;
(i) Technology vendor relationships
(ii) Academic institution collaborations
(iii) Research consortium participation
(4) Performance evaluation systems:
(a) Key performance indicators;
(b) Quarterly assessment protocols;
(i) Financial metrics analysis
(ii) Operational efficiency measurements

b. Vice-Chairman duties encompass:
(1) Operational oversight responsibilities;
(2) Committee coordination activities;

2. Audit and Compliance Division
Independent oversight mechanism ensuring regulatory adherence.

B. Implementation Guidelines

1. Phase One Requirements
Initial deployment activities and milestone achievements.

| Implementation Phase | Duration | Key Deliverables |
|---------------------|----------|------------------|
| Planning Phase:     | 6 months | Strategic roadmap |
| Development Phase:  | 12 months| Core systems     |
| Testing Phase:      | 3 months | Quality assurance|

The above timeline represents critical project milestones.`

const indented = indentText(governanceText)
// Produces properly nested, indented output
```

**Output:**
```
COMPREHENSIVE POLICY FRAMEWORK

A. Governance Structure
    The organizational framework shall encompass multiple layers of oversight.

    1. Executive Committee
        Primary decision-making body with broad administrative authority.

        a. Chairman responsibilities include:
            (1) Strategic planning oversight;
            (2) Board meeting coordination;
            (3) External stakeholder relations:
                (a) Government liaison activities;
                (b) Industry partnership management;
                    (i) Technology vendor relationships
                    (ii) Academic institution collaborations
                    (iii) Research consortium participation
            (4) Performance evaluation systems:
                (a) Key performance indicators;
                (b) Quarterly assessment protocols;
                    (i) Financial metrics analysis
                    (ii) Operational efficiency measurements

        b. Vice-Chairman duties encompass:
            (1) Operational oversight responsibilities;
            (2) Committee coordination activities;

    2. Audit and Compliance Division
        Independent oversight mechanism ensuring regulatory adherence.

B. Implementation Guidelines

    1. Phase One Requirements
        Initial deployment activities and milestone achievements.

        | Implementation Phase | Duration | Key Deliverables |
        |---------------------|----------|------------------|
        | Planning Phase:     | 6 months | Strategic roadmap |
        | Development Phase:  | 12 months| Core systems     |
        | Testing Phase:      | 3 months | Quality assurance|

        The above timeline represents critical project milestones.
```

### Technical Architecture Specification

```typescript
const architectureSpec = `SYSTEM ARCHITECTURE SPECIFICATION

A. Core Infrastructure Components
Foundational elements supporting the entire platform ecosystem.

1. Database Layer Architecture
Multi-tier data storage and retrieval mechanisms.

a. Primary database configurations:
(1) Master-slave replication setup;
(2) Automated backup procedures;
(3) Performance optimization strategies:
(a) Index management protocols;
(b) Query optimization techniques;
(i) Execution plan analysis
(ii) Cache utilization patterns
(iii) Memory allocation algorithms
(4) Security implementation measures:
(a) Access control mechanisms;
(b) Encryption standards compliance;
(i) Data-at-rest encryption protocols
(ii) Transmission security requirements

b. Secondary storage systems:
(1) Archive data management;
(2) Disaster recovery protocols;

2. Application Server Configuration
Middleware components and service orchestration.

B. Integration Specifications

1. API Design Standards
RESTful service implementation guidelines.

| Endpoint Category | HTTP Method | Authentication | Rate Limit |
|------------------|-------------|----------------|------------|
| User Management: | GET/POST    | OAuth 2.0      | 1000/hour  |
| Data Operations: | ALL         | API Key        | 5000/hour  |
| Admin Functions: | POST/PUT    | JWT Token      | 100/hour   |

All endpoints must implement proper error handling and logging.`

const result = indentText(architectureSpec)
// Tables are preserved and properly indented
```

**Output:**
```
SYSTEM ARCHITECTURE SPECIFICATION

A. Core Infrastructure Components
    Foundational elements supporting the entire platform ecosystem.

    1. Database Layer Architecture
        Multi-tier data storage and retrieval mechanisms.

        a. Primary database configurations:
            (1) Master-slave replication setup;
            (2) Automated backup procedures;
            (3) Performance optimization strategies:
                (a) Index management protocols;
                (b) Query optimization techniques;
                    (i) Execution plan analysis
                    (ii) Cache utilization patterns
                    (iii) Memory allocation algorithms
            (4) Security implementation measures:
                (a) Access control mechanisms;
                (b) Encryption standards compliance;
                    (i) Data-at-rest encryption protocols
                    (ii) Transmission security requirements

        b. Secondary storage systems:
            (1) Archive data management;
            (2) Disaster recovery protocols;

    2. Application Server Configuration
        Middleware components and service orchestration.

B. Integration Specifications

    1. API Design Standards
        RESTful service implementation guidelines.

        | Endpoint Category | HTTP Method | Authentication | Rate Limit |
        |------------------|-------------|----------------|------------|
        | User Management: | GET/POST    | OAuth 2.0      | 1000/hour  |
        | Data Operations: | ALL         | API Key        | 5000/hour  |
        | Admin Functions: | POST/PUT    | JWT Token      | 100/hour   |

        All endpoints must implement proper error handling and logging.
```

### Advanced Nested Structure with Mixed Content

```typescript
const advancedExample = `RESEARCH METHODOLOGY FRAMEWORK

A. Quantitative Analysis Protocols
Statistical methods and data collection procedures.

1. Data Collection Strategies
Systematic approaches to gathering empirical evidence.

a. Survey methodologies encompass:
(1) Population sampling techniques;
(2) Questionnaire design principles;
(3) Response validation procedures:
(a) Cross-validation methods;
(b) Statistical significance testing;
(i) Chi-square analysis protocols
(ii) Regression model validation
(iii) Confidence interval calculations
(4) Data quality assurance measures:
(a) Outlier detection algorithms;
(b) Missing data handling strategies;
(i) Multiple imputation techniques
(ii) Sensitivity analysis procedures

b. Experimental design considerations:
(1) Control group establishment;
(2) Variable manipulation protocols;

B. Qualitative Research Methods

1. Interview Protocols
Structured and semi-structured data gathering techniques.

| Interview Type | Duration | Participants | Analysis Method |
|---------------|----------|--------------|-----------------|
| Structured:   | 45 mins  | 20-30        | Thematic coding |
| Focus Groups: | 90 mins  | 6-8          | Content analysis|
| In-depth:     | 60 mins  | 10-15        | Narrative analysis|

Data saturation principles guide sample size determination.

C. Mixed Methods Integration

1. Sequential Explanatory Design
Quantitative data collection followed by qualitative exploration.`

const processed = indentText(advancedExample)
// Produces properly nested, indented output
```

**Output:**
```
RESEARCH METHODOLOGY FRAMEWORK

A. Quantitative Analysis Protocols
    Statistical methods and data collection procedures.

    1. Data Collection Strategies
        Systematic approaches to gathering empirical evidence.

        a. Survey methodologies encompass:
            (1) Population sampling techniques;
            (2) Questionnaire design principles;
            (3) Response validation procedures:
                (a) Cross-validation methods;
                (b) Statistical significance testing;
                    (i) Chi-square analysis protocols
                    (ii) Regression model validation
                    (iii) Confidence interval calculations
            (4) Data quality assurance measures:
                (a) Outlier detection algorithms;
                (b) Missing data handling strategies;
                    (i) Multiple imputation techniques
                    (ii) Sensitivity analysis procedures

        b. Experimental design considerations:
            (1) Control group establishment;
            (2) Variable manipulation protocols;

    B. Qualitative Research Methods

    1. Interview Protocols
        Structured and semi-structured data gathering techniques.

        | Interview Type | Duration | Participants | Analysis Method |
        |---------------|----------|--------------|-----------------|
        | Structured:   | 45 mins  | 20-30        | Thematic coding |
        | Focus Groups: | 90 mins  | 6-8          | Content analysis|
        | In-depth:     | 60 mins  | 10-15        | Narrative analysis|

        Data saturation principles guide sample size determination.

    C. Mixed Methods Integration

    1. Sequential Explanatory Design
        Quantitative data collection followed by qualitative exploration.
```

## API Reference

### `indentText(input: string): string`

Convenience function that creates a TextIndenter instance and processes the text.

**Parameters:**
- `input` - The text to be indented

**Returns:**
- Indented text string

### `TextIndenter`

Main class for text indentation.

#### Methods

##### `indentText(input: string): string`

Processes the input text and returns properly indented output.

**Parameters:**
- `input` - The text to be indented

**Returns:**
- Indented text string

## TypeScript Support

This package includes full TypeScript declarations and supports both ES modules and CommonJS:

```typescript
// ES modules
import { TextIndenter, indentText } from 'hierarchical-text-indenter'

// CommonJS
const { TextIndenter, indentText } = require('hierarchical-text-indenter')
```

## CLI Features

- **Demo Mode**: Try the indenter with sample hierarchical text
- **File Processing**: Process any text file with hierarchical content
- **Flexible Output**: Save to custom locations or use default tmp folder
- **Statistics**: See processing time and line counts
- **Error Handling**: Clear error messages for missing files or invalid options

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run tests
npm test

# Try the demo during development
npm run demo

# Lint and fix code
npm run lint
```

## Browser Support

This package is designed for Node.js environments. For browser usage, you may need to use a bundler like webpack, Rollup, or Vite.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT © Mike Garcia

## Changelog

### 1.0.0
- Initial release
- Support for hierarchical list markers (A., 1., a., (1), (a), (i))
- Command-line interface with demo mode
- Table preservation
- Special content handling
- Full TypeScript support
- Zero dependencies
