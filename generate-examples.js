import { indentText } from './dist/index.js';

// Complex Example 1: Multi-level governance document
const complexExample1 = `COMPREHENSIVE POLICY FRAMEWORK

A. Governance Structure
The organizational framework shall encompass multiple layers of oversight and accountability.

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
(iii) Customer satisfaction indices

b. Vice-Chairman duties encompass:
(1) Operational oversight responsibilities;
(2) Committee coordination activities;

2. Audit and Compliance Division
Independent oversight mechanism ensuring regulatory adherence.

a. Internal audit functions:
(1) Risk assessment procedures;
(2) Compliance monitoring protocols;

B. Implementation Guidelines

1. Phase One Requirements
Initial deployment activities and milestone achievements.

| Implementation Phase | Duration | Key Deliverables |
|---------------------|----------|------------------|
| Planning Phase:     | 6 months | Strategic roadmap |
| Development Phase:  | 12 months| Core systems     |
| Testing Phase:      | 3 months | Quality assurance|

The above timeline represents critical project milestones.

2. Resource Allocation Framework
Comprehensive budgeting and staffing considerations.

C. Quality Assurance Protocols

1. Testing Methodologies
Systematic approaches to validation and verification processes.`;

// Complex Example 2: Technical specification with mixed content
const complexExample2 = `SYSTEM ARCHITECTURE SPECIFICATION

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

2. Message Queue Architecture
Asynchronous processing and event-driven communications.

C. Monitoring and Observability

1. Performance Metrics Collection
Comprehensive system health and usage analytics.`;

console.log('=== COMPLEX EXAMPLE 1: GOVERNANCE DOCUMENT ===');
console.log(indentText(complexExample1));
console.log('\n\n=== COMPLEX EXAMPLE 2: TECHNICAL SPECIFICATION ===');
console.log(indentText(complexExample2));
