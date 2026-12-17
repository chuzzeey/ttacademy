import { COURSE_CATALOG } from '../../lib/course-catalog';

type CourseSlug = (typeof COURSE_CATALOG)[number]['slug'];
type NonEmptyArray<T> = [T, ...T[]];

export interface CurriculumWeek {
  title: string;
  topics: NonEmptyArray<string>;
}

export interface CurriculumSection {
  title: string;
  weeks: NonEmptyArray<CurriculumWeek>;
}

export interface AssessmentWeight {
  title: string;
  weight: string;
}

export interface AssessmentCriterion {
  title: string;
  detail: string;
}

export interface CourseDuration {
  months: number;
  weeks: number;
}

export interface Course {
  slug: string;
  title: string;
  image: string;
  description: string;
  schedule: {
    duration: CourseDuration;
    frequency: string;
    sessionLength: string;
  };
  curriculum: NonEmptyArray<CurriculumSection>;
  assessmentWeights?: AssessmentWeight[];
  assessmentCriteria?: AssessmentCriterion[];
}

const courseDescriptions: Record<CourseSlug, string> = {
  'ai-automation':
    'Build a Telegram-based AI business assistant for tracking sales, stock, and expenses with Google Sheets and Make.com.',
  cybersecurity:
    'Study cybersecurity foundations, network and operating-system security, defensive practices, and responsible security testing.',
  'ethical-hacking':
    'Explore authorized security assessment and responsible testing practices.',
  'ai-agent-development':
    'Explore the design and development of AI agents and tool-enabled workflows.',
  'web-development':
    'Explore the technologies and practices used to build modern websites and web applications.',
  'full-stack-development':
    'Build complete web applications across responsive interfaces, server-side code, APIs, and data.',
  'backend-development':
    'Build backend skills from Python fundamentals through a secure, deployed Node.js API.',
  'frontend-development':
    'Build responsive websites and front-end applications with HTML, CSS, JavaScript, and React.',
  'data-analysis':
    'Study spreadsheet analysis, SQL, Power BI, and Python through a structured 16-week curriculum.',
  'graphic-design-branding':
    'Study graphic design and branding across visual foundations, print and digital production, identity systems, and a final portfolio.',
  'uiux-design':
    'Explore user research, interface design, prototyping, and usability.',
  'cloud-computing':
    'Explore cloud platforms, services, and infrastructure.',
  'ai-video-creation':
    'Explore video production and AI-assisted editing workflows.',
};

const curriculumByCourse: Record<CourseSlug, NonEmptyArray<CurriculumSection>> = {
  'ai-automation': [
    {
      title: 'Month 1 — Foundations and first workflow (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — How automation thinks (Sessions 1–4)',
          topics: [
            'Session 1: Introduction and setup — demo the finished system, introduce automation, and create Google, Make.com, and Telegram accounts',
            'Session 2: First Telegram bot — create a bot with @BotFather, connect it to Make.com, and receive a message',
            'Session 3: Google Sheets — map message data into a Sheet row, reply with confirmation, and restrict bot access to the owner’s Telegram ID',
            'Session 4: Credits, testing, and review — inspect run history and credits, tour the Log, Products, and Summary tabs, and test ten messages',
            'Key idea: every automation is a trigger, process, and action',
          ],
        },
        {
          title: 'Week 2 — Add AI to understand messy messages (Sessions 5–8)',
          topics: [
            'Session 5: Meet the AI — learn its strengths and limitations, create a Groq account and API key, and make a Groq call from Make.com',
            'Session 6: Structured data — prompt for JSON with fixed fields (type, product, quantity, amount, category, note) and parse it in Make.com',
            'Session 7: Sales, expenses, and categories — use fixed categories, handle shorthand such as 3k and 1.5k, and map parsed fields to the Log tab',
            'Session 8: Messy input and fallbacks — test 20 messy messages, handle unrecognized input safely, and send several items in one message',
            'Key idea: AI organizes the message; it does not calculate or invent numbers',
          ],
        },
        {
          title: 'Week 3 — Stock and products (Sessions 9–12)',
          topics: [
            'Session 9: Products tab — enter products, prices, minimum stock levels, and opening stock',
            'Session 10: Product matching — add alternate names, use the Products list as the allowed source, and ask for clarification when there is no match',
            'Session 11: Stock in action — update stock from sales and restocks, read LOW/OK status, and add a /stock command',
            'Session 12: Corrections and debugging — add /undo, fix product-name mismatches, and compare realistic entries against a manual stock count',
            'Key idea: the Log records events, the Products tab holds facts, and the Summary reads from both',
          ],
        },
        {
          title: 'Week 4 — Reports, reliability, and first checkpoint (Sessions 13–16)',
          topics: [
            'Session 13: End-of-day email — build a scheduled scenario using the Africa/Lagos timezone and send the daily summary',
            'Session 14: Smarter summaries — use today’s figures and 7-day averages for data-based suggestions, skip days without entries, and optionally send an evening Telegram summary',
            'Session 15: Reliability, costs, and fit — add error handling, estimate credits, use the fit questionnaire, and discuss when a paid plan is needed',
            'Session 16: Checkpoint — demonstrate the first workflow, review its limits, and plan improvements for the remaining months',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Reliable AI and data workflows (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Data quality and spreadsheet validation (Sessions 17–20)',
          topics: [
            'Session 17: Define a data dictionary for sales, expenses, products, and stock; separate original messages from approved records',
            'Session 18: Add controlled categories, required fields, and validation rules; document how incomplete entries are flagged',
            'Session 19: Build deterministic totals and stock calculations in Sheets, then verify them against hand-calculated examples',
            'Session 20: Review duplicates, date formats, and invalid values; create a checklist for correcting source data',
          ],
        },
        {
          title: 'Week 6 — Structured AI extraction (Sessions 21–24)',
          topics: [
            'Session 21: Define a narrow extraction task and a fixed output schema for approved business messages',
            'Session 22: Ask the model for structured fields and validate the returned shape before any spreadsheet update',
            'Session 23: Keep calculations in deterministic spreadsheet formulas; compare model-extracted values with the original message',
            'Session 24: Record uncertain fields for human review instead of guessing or silently saving incomplete data',
          ],
        },
        {
          title: 'Week 7 — Ambiguity, clarification, and corrections (Sessions 25–28)',
          topics: [
            'Session 25: Identify ambiguous products, quantities, and categories using a supplied test set',
            'Session 26: Design clarification messages that show the unresolved fields and wait for confirmation',
            'Session 27: Create a correction workflow that preserves the original entry and records who approved the change',
            'Session 28: Test shorthand, typos, multiple items, and unsupported requests; document expected safe responses',
          ],
        },
        {
          title: 'Week 8 — Workflow testing and reliability (Sessions 29–32)',
          topics: [
            'Session 29: Write a test matrix for normal inputs, missing fields, duplicate messages, and service failures',
            'Session 30: Prevent duplicate records when a message or integration event is retried',
            'Session 31: Add clear error states and an operator review queue for failed or uncertain records',
            'Session 32: Run the test matrix, log results, and prioritize fixes by data accuracy and user impact',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Products, stock, and reporting (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Product catalogue and matching rules (Sessions 33–36)',
          topics: [
            'Session 33: Design a product catalogue with stable IDs, names, prices, units, and minimum stock levels',
            'Session 34: Add approved aliases and define when a message must be clarified rather than matched automatically',
            'Session 35: Import a sample catalogue, check for duplicate IDs, and verify opening stock with a supplied count sheet',
            'Session 36: Test product lookups and document how staff request a catalogue correction',
          ],
        },
        {
          title: 'Week 10 — Sales, restocks, and stock reconciliation (Sessions 37–40)',
          topics: [
            'Session 37: Record sales and restocks as separate events with timestamps and source references',
            'Session 38: Calculate stock from approved events and compare the result with a manual count',
            'Session 39: Handle returns, damaged items, and count adjustments through reviewed correction records',
            'Session 40: Investigate mismatches with an audit trail; never overwrite the event history to hide a difference',
          ],
        },
        {
          title: 'Week 11 — Stock status and operator controls (Sessions 41–44)',
          topics: [
            'Session 41: Set and test clear low-stock thresholds using sample product data',
            'Session 42: Create a read-only stock summary and a concise low-stock alert',
            'Session 43: Review access roles and ensure only authorized users can submit or approve changes',
            'Session 44: Test the stock summary against manual counts and record any limitations',
          ],
        },
        {
          title: 'Week 12 — Useful, evidence-based business reports (Sessions 45–48)',
          topics: [
            'Session 45: Define daily and weekly report fields from recorded data, including an explicit no-data state',
            'Session 46: Compare current totals with prior periods only when the source data is complete and comparable',
            'Session 47: Schedule a report in the correct timezone and verify its recipients and delivery time',
            'Session 48: Review report wording so every figure is traceable to a recorded calculation, not model-generated guesses',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Operations, capstone, and handover (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Integrations and operational safeguards (Sessions 49–52)',
          topics: [
            'Session 49: Map each integration, the data it receives, and the action it is allowed to perform',
            'Session 50: Store service credentials using the platform’s protected settings and rotate them when required',
            'Session 51: Add bounded retries and a clear alert for failures that need a person to intervene',
            'Session 52: Review data minimization, retention, consent, and safe handling of customer information',
          ],
        },
        {
          title: 'Week 14 — Usability, cost, and service limits (Sessions 53–56)',
          topics: [
            'Session 53: Test message wording and confirmation steps with realistic sample users',
            'Session 54: Estimate usage from measured sample runs and document free-tier or paid-service limits',
            'Session 55: Compare the automated workflow with the existing manual process and identify when automation is not appropriate',
            'Session 56: Prepare an operator guide covering routine use, errors, corrections, and escalation',
          ],
        },
        {
          title: 'Week 15 — Capstone build and verification (Sessions 57–60)',
          topics: [
            'Session 57: Confirm the capstone requirements, data boundaries, user roles, and acceptance checks',
            'Session 58: Build the Telegram workflow, validated Sheets records, product stock view, and scheduled report',
            'Session 59: Run the full test matrix, reconcile sample stock, and correct documented issues',
            'Session 60: Complete a privacy, access, reliability, and cost review before the demonstration',
          ],
        },
        {
          title: 'Week 16 — Demonstration and maintenance handover (Sessions 61–64)',
          topics: [
            'Session 61: Run a supervised end-to-end demonstration using fictional or approved sample business data',
            'Session 62: Present the test results, known limitations, and the manual fallback process',
            'Session 63: Deliver the workflow diagram, operator guide, and maintenance checklist',
            'Session 64: Present the capstone, receive feedback, and complete the final assessment',
          ],
        },
      ],
    },
  ],
  'frontend-development': [
    {
      title: 'Month 1 — HTML and CSS (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — How the web works',
          topics: [
            'Learn: browser, request, server, and response; inspect a page with DevTools',
            'Build: edit a live page in DevTools, then publish a one-page site from a broken starter file',
            'Break it: delete a line, predict what changes, and check in the browser',
          ],
        },
        {
          title: 'Week 2 — HTML: structure and meaning',
          topics: [
            'Learn: semantic tags, headings, links, images, lists, forms, and accessible structure',
            'Build: sketch and create a multi-section profile page with a contact-form layout',
            'Break it: replace divs with incorrect tags and inspect how assistive technology and search engines read the page',
          ],
        },
        {
          title: 'Week 3 — CSS fundamentals',
          topics: [
            'Learn: selectors, box model, color, spacing, typography, and the cascade',
            'Build: style the Week 2 page to match a student-designed mockup',
            'Break it: trace which of three conflicting style rules wins and why',
          ],
        },
        {
          title: 'Week 4 — CSS layout and responsive design',
          topics: [
            'Learn: Flexbox, Grid, media queries, and mobile-first thinking',
            'Build: create a responsive landing page and test it on a real phone',
            'Break it: find and fix a layout that collapses on mobile',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — JavaScript (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — JavaScript through behavior',
          topics: [
            'Learn: variables, functions, conditions, and events through visible interactions',
            'Build: interactive button, input-validating form, and light/dark mode toggle',
            'Break it: predict, run, and explain a JavaScript snippet',
          ],
        },
        {
          title: 'Week 6 — The DOM, arrays, and objects',
          topics: [
            'Learn: select and change elements, work with lists, loops, and array methods',
            'Build: list app to add, remove, filter, and search items',
            'Break it: find three bugs in a nearly working list app',
          ],
        },
        {
          title: 'Week 7 — APIs and asynchronous JavaScript',
          topics: [
            'Learn: ES modules, fetch, async/await, JSON, loading and error states',
            'Build: load public API data into the Week 6 app',
            'Break it: simulate a network failure in DevTools and make the app fail gracefully',
          ],
        },
        {
          title: 'Week 8 — Tooling and the limits of the DOM',
          topics: [
            'Learn: npm, Vite, project structure, and maintainability limits of large DOM apps',
            'Build: move the Week 7 app into a Vite project',
            'Break it: add a feature to tangled code and count how many places need changes',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — React (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — React: components and props',
          topics: [
            'Learn: components, JSX, props, and composing small pieces into a page',
            'Build: rebuild the Week 6 app in React with the same features',
            'Break it: break a prop and trace the error through the component tree',
          ],
        },
        {
          title: 'Week 10 — State and effects',
          topics: [
            'Learn: useState, useEffect, controlled inputs, and re-rendering',
            'Build: task manager with live filtering and saved preferences',
            'Break it: identify why a component re-renders too often and fix it',
          ],
        },
        {
          title: 'Week 11 — Routing and forms',
          topics: [
            'Learn: multi-page navigation, route parameters, form handling, and validation',
            'Build: multi-page React app with a front-end-only sign-up flow',
            'Break it: submit invalid form inputs and handle each one',
          ],
        },
        {
          title: 'Week 12 — Data fetching and shared state',
          topics: [
            'Learn: fetch in effects, loading and error states, context, and keeping fetched data in sync',
            'Build: connect the Week 11 app to a public API with search and favorites',
            'Break it: turn off the network mid-use and design the user-facing response',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Polish and project (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Accessibility, performance, and testing',
          topics: [
            'Learn: keyboard navigation, ARIA basics, Lighthouse audits, image and bundle size, and simple component tests',
            'Build: audit the Week 11 app and fix the identified issues',
            'Break it: use the app with a keyboard only',
          ],
        },
        {
          title: 'Week 14 — Project build: make it work',
          topics: [
            'Learn: scope a project, split it into tasks, and use Git branches',
            'Build: implement the core features of each student’s own project end to end',
            'Break it: peer-test projects mid-week',
          ],
        },
        {
          title: 'Week 15 — Project build: make it good',
          topics: [
            'Learn: polish, responsiveness, accessibility checks, performance basics, and deployment',
            'Build: finish, review, and deploy the project to a live link',
            'Break it: take part in structured code reviews',
          ],
        },
        {
          title: 'Week 16 — Demo day',
          topics: [
            'Learn: present the project and explain its design decisions',
            'Build: deliver a live demo and short code walkthrough',
            'Break it: answer questions from classmates and instructors',
          ],
        },
      ],
    },
  ],
  'backend-development': [
    {
      title: 'Month 1 — Python logic (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — How a program runs',
          topics: [
            'Learn: code execution, install Python and VS Code, use the terminal, print, and input',
            'Build: greeting program that asks for a name and age',
            'Break it: fix a typo and missing bracket by reading the error',
          ],
        },
        {
          title: 'Week 2 — Variables, data, and decisions',
          topics: [
            'Learn: variables, numbers, strings, booleans, arithmetic, if, elif, and else',
            'Build: grade calculator',
            'Break it: reorder conditions that incorrectly give everyone an A',
          ],
        },
        {
          title: 'Week 3 — Loops and collections',
          topics: [
            'Learn: for/while loops, lists, and dictionaries',
            'Build: shopping-list program to add/remove items and show the list and total',
            'Break it: stop an endless loop and fix its condition',
          ],
        },
        {
          title: 'Week 4 — Functions, errors, and files',
          topics: [
            'Learn: functions that return values, try/except, and file reading/writing',
            'Build: Month 1 expense-tracker project',
            'Break it: handle letters entered where a number is expected without crashing',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — JavaScript and Node.js (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — From Python to JavaScript',
          topics: [
            'Learn: let/const, conditions, loops, arrays, and objects',
            'Build: rewrite the Week 3 shopping list in JavaScript',
            'Break it: compare == and === and reassignment of const',
          ],
        },
        {
          title: 'Week 6 — Functions and Node.js',
          topics: [
            'Learn: functions, arrow functions, map/filter, Node.js, modules, and npm',
            'Build: command-line tool that uses an npm package',
            'Break it: trace a missing export that causes “is not a function”',
          ],
        },
        {
          title: 'Week 7 — Asynchronous code',
          topics: [
            'Learn: callbacks, promises, async/await, and Node.js file operations',
            'Build: notes app that saves notes to a JSON file',
            'Break it: find and fix a missing await that returns a Promise',
          ],
        },
        {
          title: 'Week 8 — Git and GitHub',
          topics: [
            'Learn: commits, branches, push, pull requests, and README files',
            'Build: finish the notes app and publish it on GitHub',
            'Break it: resolve an intentional merge conflict without losing work',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — APIs and databases (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — How the web works',
          topics: [
            'Learn: client/server, HTTP methods, URLs, status codes, JSON, and a first Express server',
            'Build: Express server with routes that return JSON',
            'Break it: identify and correct incorrect status codes using an API client',
          ],
        },
        {
          title: 'Week 10 — Building a REST API',
          topics: [
            'Learn: REST design, route parameters, middleware, input validation, and error handling',
            'Build: in-memory create/read/update/delete Task API tested in Postman or Thunder Client',
            'Break it: send missing fields and incorrect IDs and make the API respond clearly',
          ],
        },
        {
          title: 'Week 11 — Databases and SQL',
          topics: [
            'Learn: tables, rows, keys, SELECT, INSERT, UPDATE, DELETE, relationships, and JOINs',
            'Build: users-and-tasks database in PostgreSQL',
            'Break it: investigate why a JOIN returns duplicate rows',
          ],
        },
        {
          title: 'Week 12 — Connecting Node.js to PostgreSQL',
          topics: [
            'Learn: connect an API to a database, use parameterized queries, and organize routes/controllers/services',
            'Build: move the Task API onto PostgreSQL',
            'Break it: replace a string-built query with parameters to prevent SQL injection',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Security and capstone (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Users and login',
          topics: [
            'Learn: password hashing with bcrypt, sign-up/login with JSON Web Tokens, protected routes, and user roles',
            'Build: add sign-up and login to the Task API',
            'Break it: test access to another user’s tasks and close the gap',
          ],
        },
        {
          title: 'Week 14 — Security and going live',
          topics: [
            'Learn: environment variables, secrets, common security mistakes, API documentation, and cloud deployment',
            'Build: deploy the Task API, write a README, and submit a capstone proposal',
            'Break it: remove and replace a secret accidentally pushed to GitHub',
          ],
        },
        {
          title: 'Week 15 — Capstone: idea check and build',
          topics: [
            'Session 1: review each project idea, outline tables/routes/login, and scope it for two weeks',
            'Session 2: build core API features with individual instructor support',
            'Session 3: peer-test APIs and report issues',
          ],
        },
        {
          title: 'Week 16 — Capstone: finish and present',
          topics: [
            'Session 1: fix peer-test findings and deploy the API',
            'Session 2: final review, README, and presentation practice',
            'Session 3: Demo Day — present the live API and answer questions',
          ],
        },
      ],
    },
  ],
  cybersecurity: [
    {
      title: 'Month 1 — Cybersecurity & IT Foundations',
      weeks: [
        {
          title: 'Week 1 — Introduction to Cybersecurity',
          topics: [
            'Cybersecurity, information security, careers, and ethical boundaries',
            'The CIA Triad: confidentiality, integrity, and availability',
            'Authentication, authorization, accountability, threats, vulnerabilities, risks, threat actors, attack surfaces, and attack vectors',
            'Set up virtual machines with Kali Linux or Ubuntu; Windows security basics, lab safety, and authorization',
            'Mini-assessment: cybersecurity fundamentals quiz',
          ],
        },
        {
          title: 'Week 2 — Networking Fundamentals',
          topics: [
            'Networks, LAN/WAN, IP and MAC addresses, and IPv4 basics',
            'TCP/IP and OSI models, TCP vs. UDP, ports, and common protocols',
            'DNS, DHCP, HTTP/HTTPS, SSH, FTP, and SMTP',
            'Practice ping, ipconfig/ifconfig, tracert/traceroute, and nslookup; map and document a small lab network',
          ],
        },
        {
          title: 'Week 3 — Linux Fundamentals',
          topics: [
            'Linux filesystem, terminal, and basic commands',
            'Users, groups, permissions, processes, and services',
            'Package management, logs, SSH, and basic system administration',
            'Practical Linux command-line challenge',
          ],
        },
        {
          title: 'Week 4 — Windows & Security Fundamentals',
          topics: [
            'Windows architecture, users, privileges, and file permissions',
            'Windows processes and services, Task Manager, and Event Viewer',
            'Windows Defender, firewalls, updates, and endpoint security',
            'Month 1 assessment: practical lab, networking quiz, Linux challenge, and security fundamentals assessment',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Offensive Security Fundamentals',
      weeks: [
        {
          title: 'Week 5 — Reconnaissance & OSINT',
          topics: [
            'Passive and active reconnaissance, information sources, domains, DNS, WHOIS, search-engine reconnaissance, metadata, and OSINT methodology',
            'Legal and ethical boundaries',
            'Practical: conduct reconnaissance against a provided training target and produce a basic report',
          ],
        },
        {
          title: 'Week 6 — Network Scanning & Enumeration',
          topics: [
            'Scanning, ports and services, Nmap fundamentals, host discovery, port scanning, service/version detection, and basic enumeration',
            'Practical labs on an intentionally vulnerable machine: identify exposed services, document findings, and explain potential risks',
            'Assessment: basic network reconnaissance report',
          ],
        },
        {
          title: 'Week 7 — Web Security Fundamentals',
          topics: [
            'How websites work: client/server architecture, requests, and responses',
            'HTTP methods, headers, cookies, sessions, and authentication',
            'OWASP Top 10 overview, injection, XSS, broken access control, and security misconfiguration',
            'Practical: browser developer tools, inspect HTTP requests, and introduction to Burp Suite',
          ],
        },
        {
          title: 'Week 8 — Web Vulnerability Testing',
          topics: [
            'Work only in intentionally vulnerable applications or local vulnerable applications',
            'XSS fundamentals, SQL injection concepts, authentication weaknesses, access-control issues, file-upload vulnerabilities, and security misconfiguration',
            'Practical assessment: identify and document vulnerabilities in a controlled lab',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Defensive Security & SOC Fundamentals',
      weeks: [
        {
          title: 'Week 9 — Security Monitoring',
          topics: [
            'SOC roles, security events, logs, alerts, indicators of compromise, and basic incident detection',
            'Practical: analyze sample authentication/network logs and identify suspicious activity',
          ],
        },
        {
          title: 'Week 10 — Wireshark & Network Analysis',
          topics: [
            'Packet capture, Ethernet/IP/TCP, DNS and HTTP traffic, TCP handshakes, traffic filtering, and identifying suspicious traffic',
            'Practical lab: analyze a provided packet capture and produce findings',
          ],
        },
        {
          title: 'Week 11 — Threats, Malware & Phishing',
          topics: [
            'Malware types, credential theft, phishing, and social engineering',
            'Practical: analyze simulated phishing examples and identify suspicious indicators; no real-world credential harvesting or malicious deployment',
          ],
        },
        {
          title: 'Week 12 — Incident Response',
          topics: [
            'Incident-response preparation, detection, analysis, containment, eradication, recovery, and lessons learned',
            'Practical scenario: investigate provided evidence for suspicious account activity and produce a basic incident report',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Vulnerability Assessment & Career Project',
      weeks: [
        {
          title: 'Week 13 — Vulnerability Assessment',
          topics: [
            'Vulnerabilities and exploits, CVE, CVSS, vulnerability scanners, false positives, risk classification, evidence collection, and remediation',
            'Practical: assess an intentionally vulnerable machine',
          ],
        },
        {
          title: 'Week 14 — Security Testing Methodology',
          topics: [
            'Scope, rules of engagement, evidence, reproducibility, impact, remediation recommendations, and responsible disclosure',
            'Workflow: Recon → Enumeration → Identify → Validate → Document → Remediate → Retest',
          ],
        },
        {
          title: 'Week 15 — Final Project',
          topics: [
            'In an authorized vulnerable lab: perform reconnaissance, identify exposed services, investigate and safely validate vulnerabilities, collect evidence, assess impact, recommend remediation, and write a professional report',
          ],
        },
        {
          title: 'Week 16 — Presentations & Final Assessment',
          topics: [
            'Present a security assessment',
            'Final evaluation: practical cybersecurity assessment, written report, presentation, fundamentals examination, and individual feedback',
          ],
        },
      ],
    },
  ],
  'graphic-design-branding': [
    {
      title: 'Month 1 — Design Foundations, Visual Thinking & Software Mastery',
      weeks: [
        {
          title: 'Week 1 — Introduction to Graphic Design & The Eye of a Designer',
          topics: [
            'Day 1: What Graphic Design Actually Is (Problem Solving vs. Decoration)',
            'Day 2: The Core Elements of Design (The Building Blocks)',
            'Day 3: Principles of Design — Part 1 (Hierarchy, Contrast, Alignment)',
            'Day 4: Principles of Design — Part 2 (Balance, Proximity, Repetition & White Space)',
          ],
        },
        {
          title: 'Week 2 — Typography, Color Psychology & Technical Setup',
          topics: [
            'Day 1: Typography Fundamentals (Choosing and Pairing Fonts)',
            'Day 2: Color Theory & Psychology in Real-World Design',
            'Day 3: Technical Foundations (Vector vs. Raster, RGB vs. CMYK, DPI/Resolution)',
            'Day 4: Workspace Setup & Navigation (CorelDRAW / Adobe Illustrator)',
          ],
        },
        {
          title: 'Week 3 — Mastering Vector Tools (Shapes, Pen Tool & Layouts)',
          topics: [
            'Day 1: Shape Building, Boolean Operations & Alignment Panels',
            'Day 2: Mastering the Pen Tool & Bezier Curves',
            'Day 3: Working with Type in Vector Software & Clipping Masks / PowerClip',
            'Day 4: Gradients, Strokes, Transparency & Drop Shadows',
          ],
        },
        {
          title: 'Week 4 — Mastering Raster Design & Image Manipulation (Adobe Photoshop)',
          topics: [
            'Day 1: Photoshop Interface, Layers & Smart Objects',
            'Day 2: Selections & Background Removal',
            'Day 3: Layer Masks, Adjustment Layers & Blending Modes',
            'Day 4: Month 1 assessment and mini-project',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Commercial Graphic Design, Social Media & Print Production',
      weeks: [
        {
          title: 'Week 5 — Social Media Flyer & Poster Design',
          topics: [
            'Day 1: Anatomy of a High-Converting Promotional Flyer',
            'Day 2: Designing Information-Heavy Flyers (Events, Church & Training Programs)',
            'Day 3: Product Manipulation & Commercial Ad Flyers (Food / Gadgets / Cosmetics)',
            'Day 4: Photo Retouching & Color Grading for Flyers',
          ],
        },
        {
          title: 'Week 6 — Multi-Slide Social Media Carousels & Content Systems',
          topics: [
            'Day 1: Storytelling & Pacing in Social Media Carousels',
            'Day 2: Building Seamless / Continuous Artboard Carousels',
            'Day 3: Creating Reusable Brand Social Templates',
            'Day 4: Exporting for Web & Social (Sharpness, File Sizes & Formats)',
          ],
        },
        {
          title: 'Week 7 — Print Production Mastery: Small Format',
          topics: [
            'Day 1: How Physical Printing Works (CMYK, Bleeds, Trim Lines & Safe Zones)',
            'Day 2: Business Cards & Corporate Stationery',
            'Day 3: Flyers, Handbills & Brochures (A-Series Paper Sizes)',
            'Day 4: Stickers, Product Labels & Imposition Basics',
          ],
        },
        {
          title: 'Week 8 — Print Production Mastery: Large Format & Month 2 Project',
          topics: [
            'Day 1: Large Format Printing (Flex Banners, Roll-Up Banners & Billboards)',
            'Day 2: Exporting Print-Ready Files (Pre-Press Checklist)',
            'Day 3: Month 2 practical production sprint',
            'Day 4: Month 2 critique and pre-press inspection',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Brand Strategy & Visual Identity Systems',
      weeks: [
        {
          title: 'Week 9 — Brand Strategy Foundations (Thinking Before Designing)',
          topics: [
            'Day 1: What Is a Brand? (Brand vs. Identity vs. Logo)',
            'Day 2: Understanding the Brief, Target Audience & Competitors',
            'Day 3: Brand Positioning, Tone of Voice & Brand Personality',
            'Day 4: Moodboarding & Visual Direction',
          ],
        },
        {
          title: 'Week 10 — Logo Design Principles, Ideation & Vector Execution',
          topics: [
            'Day 1: The 7 Types of Logos & What Makes an Effective Logo',
            'Day 2: Mind Mapping, Word Association & Paper Sketching',
            'Day 3: Vectorizing Sketches, Geometric Grids & Precision',
            'Day 4: Logotype Customization, Lockups & The Black-and-White Test',
          ],
        },
        {
          title: 'Week 11 — Building the Full Visual Identity System',
          topics: [
            'Day 1: Brand Color System (Primary, Secondary, Neutrals & Color Codes)',
            'Day 2: Brand Typography System (Headline, Subhead & Body Hierarchy)',
            'Day 3: Brand Patterns, Graphic Elements & Photography Direction',
            'Day 4: Realistic Mockups & Brand Touchpoints',
          ],
        },
        {
          title: 'Week 12 — Designing the Brand Style Guide / Brand Presentation Deck',
          topics: [
            'Day 1: Structure of a Brand Pitch Presentation vs. Brand Guidelines',
            'Day 2: Designing Logo Usage Rules (Clear Space, Minimum Size & “Don’ts”)',
            'Day 3: Laying Out a Multi-Page Brand Book',
            'Day 4: Month 3 review — mini brand identity presentation',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Packaging, Campaign Rollouts, AI Workflows & The Business of Design',
      weeks: [
        {
          title: 'Week 13 — Packaging Design, Labels & Brand Rollout Campaigns',
          topics: [
            'Day 1: Fundamentals of Packaging & Label Design (Dielines & Regulations)',
            'Day 2: Designing a Product Box / Pouch & 3D Packaging Mockup',
            'Day 3: Designing a Cohesive 360° Brand Launch Campaign',
            'Day 4: Rebranding Case Study',
          ],
        },
        {
          title: 'Week 14 — Modern AI Workflows & The Business of Graphic Design',
          topics: [
            'Day 1: Practical AI Workflows for Designers',
            'Day 2: Client Workflow (From First Enquiry to Final File Handover)',
            'Day 3: Pricing Design & Print Jobs',
            'Day 4: Building a High-Converting Portfolio',
          ],
        },
        {
          title: 'Week 15 — Capstone Project Execution (Full Brand & Campaign Studio Week)',
          topics: [
            'Day 1: Capstone Brief Selection, Strategy & Moodboard Approval',
            'Day 2: Capstone Logo Sketching, Vectorization & Lockups',
            'Day 3: Capstone Visual Identity, Color, Type & Packaging/Print Assets',
            'Day 4: Capstone Social Media Campaign & Brand Guideline Compilation',
          ],
        },
        {
          title: 'Week 16 — Portfolio Packaging, Final Pitch & Graduation',
          topics: [
            'Day 1: Final Polish, Pre-Press Check & File Packaging',
            'Day 2: Uploading Case Studies & Personal Brand Positioning',
            'Day 3: Final Capstone Presentations & Jury Critique (Part 1)',
            'Day 4: Final Capstone Presentations (Part 2), Assessment & Next Steps',
          ],
        },
      ],
    },
  ],
  'data-analysis': [
    {
      title: 'Excel — Weeks 1–3',
      weeks: [
        {
          title: 'Week 1 — Excel Foundations and Data Cleaning',
          topics: [
            'Class 1: Analyst workflow (ask, prepare, clean, analyze, share), Excel interface, data types, tables, and formatting',
            'Class 2: Remove duplicates, Text to Columns, TRIM, CLEAN, UPPER, PROPER, LEFT, RIGHT, MID, Find and Replace, and blanks',
            'Class 3: Sorting, filtering, date functions (YEAR, MONTH, DATEDIF, TEXT), and cleaning a messy customer list',
            'Assignment: clean a messy customer list and document every change',
          ],
        },
        {
          title: 'Week 2 — Formulas, Lookups and Pivot Tables',
          topics: [
            'Class 1: IF, IFS, AND, OR, SUMIFS, COUNTIFS, and AVERAGEIFS',
            'Class 2: VLOOKUP, XLOOKUP, INDEX and MATCH, and common errors',
            'Class 3: Pivot tables, grouping, filters, slicers, calculated fields, and sales data practice',
            'Assignment: build a sales summary using at least two lookups and one pivot table',
          ],
        },
        {
          title: 'Week 3 — Charts, Dashboards and Basic Statistics',
          topics: [
            'Class 1: Bar, line, pie, combo, and scatter charts; formatting for clarity',
            'Class 2: Mean, median, mode, range, standard deviation, percentiles, and an Excel dashboard with slicers and KPI cards',
            'Class 3: Excel mini-project: clean and summarize a messy sales file and present findings',
            'Assignment: Excel assessment (graded project)',
          ],
        },
      ],
    },
    {
      title: 'SQL — Weeks 4–7',
      weeks: [
        {
          title: 'Week 4 — SQL Basics',
          topics: [
            'Class 1: Databases, tables, rows, columns, primary and foreign keys, setup, SELECT, DISTINCT, LIMIT, and aliases',
            'Class 2: WHERE, AND, OR, NOT, IN, BETWEEN, LIKE, NULL handling, and ORDER BY',
            'Class 3: COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING, and practice queries',
            'Assignment: 20 practice queries on the retail database',
          ],
        },
        {
          title: 'Week 5 — Joins and Combining Data',
          topics: [
            'Class 1: Related tables, primary and foreign keys, and INNER JOIN',
            'Class 2: LEFT, RIGHT, and FULL joins; self joins; joining three or more tables',
            'Class 3: UNION, UNION ALL, COALESCE, TRIM, CAST, and customer/order analysis',
            'Assignment: write 8 join queries and explain each result',
          ],
        },
        {
          title: 'Week 6 — Intermediate Querying',
          topics: [
            'Class 1: String and date functions (UPPER, LOWER, SUBSTR, LENGTH, date parts)',
            'Class 2: CASE statements for grouping and labeling data',
            'Class 3: Simple subqueries in WHERE; combine joins, CASE, and a subquery',
            'Assignment: solve 10 mixed problems using functions, CASE, and simple subqueries',
          ],
        },
        {
          title: 'Week 7 — SQL Practice and Project',
          topics: [
            'Class 1: Review SELECT, WHERE, GROUP BY, and joins with mixed practice',
            'Class 2: Turn business questions into queries and debug common errors',
            'Class 3: SQL mini-project: answer 10 business questions from one database and explain each result',
            'Assignment: SQL assessment (graded project)',
          ],
        },
      ],
    },
    {
      title: 'Power BI — Weeks 8–10',
      weeks: [
        {
          title: 'Week 8 — Power BI Foundations, Power Query and Modeling',
          topics: [
            'Class 1: Power BI Desktop, connect to Excel/CSV/SQL, and the analytics workflow',
            'Class 2: Power Query data types, split, merge, append, remove errors, unpivot, and applied steps',
            'Class 3: Fact and dimension tables, star schema, relationships, and date tables',
            'Assignment: load retail data, clean it in Power Query, and build a model',
          ],
        },
        {
          title: 'Week 9 — DAX and Visuals',
          topics: [
            'Class 1: DAX measures vs. calculated columns, SUM, COUNT, AVERAGE, DIVIDE, and IF',
            'Class 2: CALCULATE, FILTER, ALL, and time intelligence',
            'Class 3: Bar, line, card, matrix, map, slicers, drill down, drill through, and tooltips',
            'Assignment: create 8 DAX measures and 6 visuals from the model',
          ],
        },
        {
          title: 'Week 10 — Dashboard Design and Publishing',
          topics: [
            'Class 1: Layout, color, hierarchy, reducing clutter, and data storytelling',
            'Class 2: Dashboard, bookmarks, filters, navigation buttons, Power BI Service publishing, sharing, and introduction to row-level security',
            'Class 3: Power BI mini-project and peer feedback',
            'Assignment: Power BI assessment (graded project)',
          ],
        },
      ],
    },
    {
      title: 'Python — Weeks 11–15',
      weeks: [
        {
          title: 'Week 11 — Python Fundamentals',
          topics: [
            'Class 1: Jupyter or Google Colab setup, variables, data types, operators, print, and input',
            'Class 2: Conditionals, loops, and practice problems',
            'Class 3: Lists, tuples, dictionaries, sets, and list comprehensions',
            'Assignment: 10 beginner coding exercises',
          ],
        },
        {
          title: 'Week 12 — Functions and Intro to Pandas',
          topics: [
            'Class 1: Functions, parameters, return values, error handling, and modules',
            'Class 2: NumPy basics, Pandas Series, and DataFrames',
            'Class 3: Load CSV, Excel, and SQL data; inspect and select/filter data with head, info, describe, shape, loc, and iloc',
            'Assignment: load the retail dataset and answer 10 questions',
          ],
        },
        {
          title: 'Week 13 — Data Cleaning and Transformation',
          topics: [
            'Class 1: Missing values, duplicates, incorrect data types, and outliers',
            'Class 2: String/date handling, apply, lambda, new columns, and binning',
            'Class 3: groupby, aggregation, merge, concat, pivot_table, melt, and reshaping',
            'Assignment: clean a messy dataset and document each step',
          ],
        },
        {
          title: 'Week 14 — Data Visualization and EDA',
          topics: [
            'Class 1: Matplotlib line, bar, histogram, and scatter charts; labels and titles',
            'Class 2: Seaborn boxplot, heatmap, pairplot, countplot, and choosing plots',
            'Class 3: Exploratory Data Analysis workflow and guided real-dataset walkthrough',
            'Assignment: produce 8 charts and write one insight under each',
          ],
        },
        {
          title: 'Week 15 — Statistics and Python Project',
          topics: [
            'Class 1: Descriptive statistics, distributions, skewness, and correlation',
            'Class 2: Hypothesis testing, null and alternative hypotheses, t-test, p-value, and confidence interval',
            'Class 3: Python mini-project: full EDA on a real dataset and written findings',
            'Assignment: Python assessment (graded project)',
          ],
        },
      ],
    },
    {
      title: 'Capstone — Week 16',
      weeks: [
        {
          title: 'Week 16 — Capstone Project',
          topics: [
            'Class 1: Choose a dataset and business question, obtain approval, and clean/prepare data with Excel, SQL, or Python',
            'Class 2: Analyze data, build a Power BI dashboard, and rehearse the presentation',
            'Class 3: Presentations, feedback, graduation, and next steps for a portfolio, GitHub, CV, and LinkedIn',
            'Deliverables: cleaned dataset, SQL queries or Python notebook, Power BI dashboard, and written summary',
          ],
        },
      ],
    },
  ],
  'ethical-hacking': [
    {
      title: 'Month 1 — Ethics, systems, and scope (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — Authorization and professional conduct',
          topics: [
            'Study written authorization, ownership, privacy, rules of engagement, and the legal boundaries of security work',
            'Exercise: assess a fictional engagement brief and identify what is in scope, out of scope, and unclear',
          ],
        },
        {
          title: 'Week 2 — Security foundations and risk',
          topics: [
            'Review confidentiality, integrity, availability, threat, vulnerability, impact, and risk using non-operational examples',
            'Exercise: rank fictional business risks and explain the assumptions behind each rating',
          ],
        },
        {
          title: 'Week 3 — How systems and web applications fit together',
          topics: [
            'Study operating-system, network, browser, web-service, identity, and data-flow concepts through diagrams',
            'Exercise: map a supplied sample application and mark trust boundaries without interacting with live systems',
          ],
        },
        {
          title: 'Week 4 — Threat modeling and assessment planning',
          topics: [
            'Use a structured threat-modeling process to identify assets, users, trust boundaries, and likely failure points',
            'Deliverable: a written assessment plan for an instructor-provided fictional environment',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Safe assessment and security controls (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Rules of engagement and lab safety',
          topics: [
            'Define permitted activities, time windows, data handling, stop conditions, and escalation contacts',
            'Exercise: review a deliberately isolated training-lab plan and reject any action outside its authorization',
          ],
        },
        {
          title: 'Week 6 — Asset inventory and configuration review',
          topics: [
            'Review instructor-supplied inventories and configuration summaries to identify unsupported or exposed services at a conceptual level',
            'Deliverable: a prioritized list of questions and safe verification steps for the fictional system owner',
          ],
        },
        {
          title: 'Week 7 — Web application security concepts',
          topics: [
            'Study common web-risk categories, secure design principles, input handling, authentication, and session management conceptually',
            'Exercise: inspect a code-review worksheet and recommend defensive controls without reproducing vulnerabilities',
          ],
        },
        {
          title: 'Week 8 — Vulnerability assessment and prioritization',
          topics: [
            'Learn how severity, exposure, business impact, confidence, and compensating controls inform prioritization',
            'Deliverable: rank a supplied set of fictional findings and document uncertainty and false-positive checks',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Defensive validation and response (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Identity and access review',
          topics: [
            'Review least privilege, multi-factor authentication, account lifecycle, service identities, and access-review practices',
            'Exercise: audit a fictional access matrix and recommend safe changes for its owner to approve',
          ],
        },
        {
          title: 'Week 10 — Secure configuration and endpoint protection',
          topics: [
            'Study patch management, secure baselines, endpoint protection, encryption, and configuration ownership',
            'Deliverable: compare a sample configuration checklist with a fictional baseline and record remediation priorities',
          ],
        },
        {
          title: 'Week 11 — Logging, monitoring, and incident handling',
          topics: [
            'Learn what useful security logs contain, how alerts are triaged, and how evidence is handled responsibly',
            'Exercise: review a sanitized event timeline and prepare an escalation note without touching a live system',
          ],
        },
        {
          title: 'Week 12 — Incident response and recovery',
          topics: [
            'Study preparation, identification, containment, recovery, communication, and lessons learned at a process level',
            'Exercise: participate in a tabletop scenario and document decisions, owners, and recovery checks',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Reporting, remediation, and capstone (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Evidence quality and finding records',
          topics: [
            'Learn to record source, time, scope, confidence, business impact, and privacy considerations for a finding',
            'Exercise: turn instructor-provided lab observations into concise, non-sensitive evidence notes',
          ],
        },
        {
          title: 'Week 14 — Remediation and safe verification',
          topics: [
            'Match common risk categories to defensive fixes, owners, acceptance criteria, and rollback plans',
            'Exercise: validate a proposed fix using a supplied checklist and sanitized before-and-after evidence',
          ],
        },
        {
          title: 'Week 15 — Assessment report and stakeholder briefing',
          topics: [
            'Organize an authorized assessment report with an executive summary, scope, prioritized findings, and practical mitigations',
            'Deliverable: present recommendations clearly to both technical and non-technical stakeholders',
          ],
        },
        {
          title: 'Week 16 — Authorized lab capstone',
          topics: [
            'Complete a supervised review of an instructor-owned training environment using only the approved scope and supplied materials',
            'Present the risk summary, defensive recommendations, limitations, and lessons learned',
          ],
        },
      ],
    },
  ],
  'ai-agent-development': [
    {
      title: 'Month 1 — Agent foundations and reliable outputs (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — AI systems, agents, and task boundaries',
          topics: [
            'Distinguish a language model, a deterministic workflow, and an agent; identify tasks that should remain human-led',
            'Exercise: define a narrow assistant task, allowed inputs, prohibited actions, and a clear completion condition',
          ],
        },
        {
          title: 'Week 2 — Prompting and structured responses',
          topics: [
            'Write clear instructions, examples, and output schemas; test how ambiguous requests affect results',
            'Deliverable: a small set of test cases with expected structured outputs and failure responses',
          ],
        },
        {
          title: 'Week 3 — Programming and model interfaces',
          topics: [
            'Use introductory Python, JSON, environment configuration, and a model API in a controlled learning project',
            'Exercise: handle valid output, malformed output, timeouts, and unavailable-service responses',
          ],
        },
        {
          title: 'Week 4 — Evaluation and grounding',
          topics: [
            'Compare model outputs with trusted source material and distinguish supported facts from uncertainty',
            'Deliverable: a baseline evaluation set that tracks correctness, clarity, and safe fallback behavior',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Tools, state, and knowledge (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Tool design and permission boundaries',
          topics: [
            'Design narrow, typed tool interfaces with explicit input validation and least-privilege permissions',
            'Exercise: connect a read-only tool to a local sample dataset and confirm that unsupported actions are rejected',
          ],
        },
        {
          title: 'Week 6 — State, memory, and privacy',
          topics: [
            'Compare conversation context, short-lived state, and durable memory; decide what should not be retained',
            'Deliverable: a data-retention and deletion plan for a fictional assistant',
          ],
        },
        {
          title: 'Week 7 — Retrieval and source-aware answers',
          topics: [
            'Organize approved reference documents and return relevant excerpts with clear source attribution',
            'Exercise: test missing, conflicting, and outdated source material and prefer an explicit uncertainty response',
          ],
        },
        {
          title: 'Week 8 — Human review and safe handoffs',
          topics: [
            'Identify high-impact decisions that require confirmation and design clear approval steps',
            'Deliverable: map the assistant’s handoff, refusal, and recovery paths for ambiguous requests',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Orchestration, testing, and resilience (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Workflow orchestration',
          topics: [
            'Break a multi-step task into observable stages with explicit inputs, outputs, and stop conditions',
            'Exercise: compare an agent loop with a simpler deterministic workflow and justify the safer choice',
          ],
        },
        {
          title: 'Week 10 — Tool-call validation and error handling',
          topics: [
            'Validate every proposed tool call against its schema, permissions, and current task context',
            'Deliverable: add bounded retries, actionable error messages, and a human escalation path',
          ],
        },
        {
          title: 'Week 11 — Adversarial and edge-case evaluation',
          topics: [
            'Test conflicting instructions, irrelevant context, malformed inputs, and attempts to exceed the assistant’s stated role',
            'Exercise: document safe expected behavior and revise prompts or permissions when a test fails',
          ],
        },
        {
          title: 'Week 12 — Quality, latency, and cost',
          topics: [
            'Measure response quality, response time, and token or service usage with a repeatable test set',
            'Deliverable: recommend a model and workflow configuration based on measured needs and limits',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Product integration and capstone (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — User experience and accessibility',
          topics: [
            'Design clear progress, source, confirmation, and error states for an assistant interface',
            'Exercise: review the interface with keyboard navigation and a small set of accessibility checks',
          ],
        },
        {
          title: 'Week 14 — Deployment and operations',
          topics: [
            'Review environment configuration, secrets handling, logging, monitoring, and data minimization before deployment',
            'Deliverable: create a deployment checklist and an operator runbook for a sample project',
          ],
        },
        {
          title: 'Week 15 — Capstone implementation',
          topics: [
            'Build a bounded assistant for an approved use case with source grounding, validated tools, and human review',
            'Run the evaluation set and record known limitations, failure cases, and improvement priorities',
          ],
        },
        {
          title: 'Week 16 — Capstone review and handover',
          topics: [
            'Demonstrate the assistant, its safe boundaries, its evaluation results, and its recovery behavior',
            'Submit source documentation, a test report, and a maintenance plan; complete peer and instructor review',
          ],
        },
      ],
    },
  ],
  'web-development': [
    {
      title: 'Month 1 — Web foundations and page structure (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — How the web works',
          topics: [
            'Learn browsers, servers, URLs, requests, responses, and the roles of HTML, CSS, and JavaScript',
            'Exercise: inspect a simple page and sketch its document structure',
          ],
        },
        {
          title: 'Week 2 — Semantic HTML and content',
          topics: [
            'Build pages with headings, sections, links, images, lists, and accessible form elements',
            'Deliverable: a multi-section profile or small-business page using meaningful HTML',
          ],
        },
        {
          title: 'Week 3 — CSS, layout, and visual hierarchy',
          topics: [
            'Apply selectors, the box model, typography, color, spacing, Flexbox, and Grid',
            'Exercise: style a supplied page and verify its layout at different screen sizes',
          ],
        },
        {
          title: 'Week 4 — Responsive design and accessibility',
          topics: [
            'Create responsive layouts and review keyboard access, contrast, labels, and image descriptions',
            'Deliverable: improve the Month 1 page using an accessibility and responsive-design checklist',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — JavaScript and browser interaction (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — JavaScript fundamentals',
          topics: [
            'Practice variables, data types, operators, conditions, loops, arrays, objects, and functions',
            'Exercise: solve small page-focused problems and explain the result before running the code',
          ],
        },
        {
          title: 'Week 6 — DOM and events',
          topics: [
            'Select and update page elements, respond to user events, and keep interface state understandable',
            'Deliverable: create an interactive menu, tab set, or form feedback pattern',
          ],
        },
        {
          title: 'Week 7 — Forms and input handling',
          topics: [
            'Build accessible forms, validate expected fields, and display clear success and error messages',
            'Exercise: test empty, invalid, and valid submissions without exposing private data',
          ],
        },
        {
          title: 'Week 8 — Reusable code and browser debugging',
          topics: [
            'Organize scripts into functions and modules; use browser developer tools to find and explain errors',
            'Deliverable: refactor an interactive page and document its main behaviors',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Data, APIs, and modern interfaces (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Asynchronous JavaScript',
          topics: [
            'Understand promises, async functions, loading states, and recoverable request errors',
            'Exercise: consume a public practice dataset and handle an unavailable response gracefully',
          ],
        },
        {
          title: 'Week 10 — Working with APIs',
          topics: [
            'Read API documentation, send basic requests, and render returned data without assuming fields exist',
            'Deliverable: build a small data display with loading, empty, and error states',
          ],
        },
        {
          title: 'Week 11 — Component-based interface foundations',
          topics: [
            'Explore reusable components, props, state, and routing using a beginner-friendly framework introduction',
            'Exercise: convert repeated page elements into small reusable components',
          ],
        },
        {
          title: 'Week 12 — Testing and interface quality',
          topics: [
            'Check core user flows, responsive behavior, accessibility basics, and common browser errors',
            'Deliverable: write a manual test checklist and fix the highest-impact issues in the project',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Publishing and portfolio project (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Search, metadata, and performance basics',
          topics: [
            'Add descriptive page titles, metadata, optimized images, and efficient loading practices',
            'Exercise: audit a sample site and record practical improvements',
          ],
        },
        {
          title: 'Week 14 — Version control and collaboration',
          topics: [
            'Use Git for commits, branches, review, and recovery from common mistakes',
            'Deliverable: prepare a clean project repository with a clear README and contribution notes',
          ],
        },
        {
          title: 'Week 15 — Final website build',
          topics: [
            'Plan and build a responsive multi-page website with an interactive feature and a clear content goal',
            'Test the project with a browser, accessibility checklist, and peer review',
          ],
        },
        {
          title: 'Week 16 — Deployment and presentation',
          topics: [
            'Publish the project using an approved hosting service and verify its production pages and links',
            'Present the design decisions, technical work, testing, and next steps for the portfolio',
          ],
        },
      ],
    },
  ],
  'full-stack-development': [
    {
      title: 'Month 1 — Frontend foundations (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — HTML, CSS, and browser fundamentals',
          topics: [
            'Build semantic pages and style them with core CSS, responsive layout, and accessible content patterns',
            'Deliverable: a responsive static page based on a supplied project brief',
          ],
        },
        {
          title: 'Week 2 — JavaScript and browser behavior',
          topics: [
            'Use JavaScript fundamentals, DOM events, form handling, and browser developer tools',
            'Exercise: add validated interactions and clear loading, success, and error states',
          ],
        },
        {
          title: 'Week 3 — Components and frontend frameworks',
          topics: [
            'Build reusable components and stateful pages with React; compare Vue and Angular at a conceptual level',
            'Deliverable: a small component-based interface with a consistent layout',
          ],
        },
        {
          title: 'Week 4 — Frontend styling and quality',
          topics: [
            'Review UI libraries and styling approaches, responsive behavior, accessibility, and frontend testing',
            'Exercise: refine the project against a design brief and test common user flows',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Backend services and APIs (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Backend concepts and language choices',
          topics: [
            'Study server responsibilities, HTTP, routing, environment configuration, and the role of application frameworks',
            'Compare common backend ecosystems shown in the course roadmap; implement the course project with one selected stack',
          ],
        },
        {
          title: 'Week 6 — API design and validation',
          topics: [
            'Design resource-oriented endpoints, validate inputs, return consistent responses, and document API behavior',
            'Deliverable: an API contract and a small service with predictable success and error responses',
          ],
        },
        {
          title: 'Week 7 — User identity and application safety',
          topics: [
            'Study authentication concepts, authorization checks, secure session handling, and privacy-aware data access',
            'Exercise: review a sample design against a defensive security checklist and fix identified weaknesses',
          ],
        },
        {
          title: 'Week 8 — Backend tests and service reliability',
          topics: [
            'Test expected routes, validation failures, persistence behavior, and service errors',
            'Deliverable: a repeatable test set and a short API operations guide',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Databases and data services (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Relational data and SQL',
          topics: [
            'Model related data and practice SQL queries, constraints, joins, and transactions with PostgreSQL or MySQL',
            'Deliverable: a relational schema and queries for the course project',
          ],
        },
        {
          title: 'Week 10 — Persistence, migrations, and data quality',
          topics: [
            'Connect the service to its database, manage schema changes, and validate data at the application boundary',
            'Exercise: test migrations, invalid records, and backup-and-restore expectations using sample data',
          ],
        },
        {
          title: 'Week 11 — NoSQL and caching concepts',
          topics: [
            'Compare document, key-value, graph, and search data models; introduce MongoDB and Redis use cases',
            'Exercise: choose a suitable data model for sample requirements and explain its trade-offs',
          ],
        },
        {
          title: 'Week 12 — Search and asynchronous messaging overview',
          topics: [
            'Learn when search indexes, queues, and event-driven processing are useful; survey Kafka, SQS, and similar services',
            'Deliverable: diagram a simple background task and identify how failures and duplicate messages are handled',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Delivery, mobile, and capstone (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Deployment and web-server basics',
          topics: [
            'Package a service, configure environments, and understand the role of a reverse proxy such as NGINX',
            'Exercise: prepare a deployment checklist that keeps credentials and private configuration out of source control',
          ],
        },
        {
          title: 'Week 14 — Containers, automation, and cloud overview',
          topics: [
            'Introduce containers, CI workflows, infrastructure automation, and cloud deployment concepts using an approved provider',
            'Compare AWS and Azure service categories without attempting to cover every vendor-specific feature',
          ],
        },
        {
          title: 'Week 15 — Mobile delivery and integrated capstone',
          topics: [
            'Compare progressive web apps and cross-platform mobile approaches such as React Native; review native platform options at a high level',
            'Integrate the frontend, API, database, and deployment for the capstone project',
          ],
        },
        {
          title: 'Week 16 — Verification and project presentation',
          topics: [
            'Run functional, accessibility, data, and deployment checks; document the project’s scope and known limitations',
            'Present the working application, architecture choices, test evidence, and a plan for future improvements',
          ],
        },
      ],
    },
  ],
  'uiux-design': [
    {
      title: 'Month 1 — User research and problem definition (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — User-centred design foundations',
          topics: [
            'Study the design process, user needs, accessibility, ethics, and the difference between assumptions and evidence',
            'Deliverable: define a clear design challenge for a small digital product',
          ],
        },
        {
          title: 'Week 2 — Research planning and interview practice',
          topics: [
            'Prepare neutral research questions, informed-consent language, and an appropriate participant plan',
            'Exercise: conduct or simulate a short interview and summarize findings without exposing personal data',
          ],
        },
        {
          title: 'Week 3 — Synthesizing research',
          topics: [
            'Organize observations into themes, user needs, and opportunity statements; avoid treating assumptions as facts',
            'Deliverable: a concise research summary supported by anonymized notes',
          ],
        },
        {
          title: 'Week 4 — Information architecture and user flows',
          topics: [
            'Create a simple content hierarchy, navigation model, and user flow for the chosen problem',
            'Exercise: review the flow for missing steps, confusing labels, and accessibility barriers',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Wireframes and visual design (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Sketching and low-fidelity wireframes',
          topics: [
            'Explore multiple layout ideas and translate the selected user flow into low-fidelity screens',
            'Deliverable: a small wireframe set that explains the main task without decorative detail',
          ],
        },
        {
          title: 'Week 6 — Interaction design and states',
          topics: [
            'Map navigation, actions, feedback, errors, empty states, and keyboard interaction',
            'Exercise: prototype a task flow and review it with a peer using a short observation checklist',
          ],
        },
        {
          title: 'Week 7 — Visual hierarchy, typography, and color',
          topics: [
            'Apply hierarchy, spacing, readable typography, color contrast, and consistent visual language',
            'Deliverable: a high-fidelity screen set with accessible text and color choices',
          ],
        },
        {
          title: 'Week 8 — Components and design systems',
          topics: [
            'Build reusable components, document variants, and use consistent spacing and naming',
            'Exercise: create a small design-system page and apply its components to the prototype',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Prototyping and usability evaluation (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Interactive prototyping',
          topics: [
            'Connect screens into a realistic prototype with clear transitions and meaningful interaction states',
            'Deliverable: a clickable prototype covering the primary user journey',
          ],
        },
        {
          title: 'Week 10 — Usability test planning',
          topics: [
            'Write neutral tasks, recruit appropriate test participants, and obtain consent before collecting feedback',
            'Exercise: run a moderated practice test and record observed behavior rather than guesses',
          ],
        },
        {
          title: 'Week 11 — Accessibility and inclusive design',
          topics: [
            'Review keyboard order, focus visibility, labels, error guidance, text scaling, and contrast',
            'Deliverable: prioritize accessibility improvements and record how each issue was checked',
          ],
        },
        {
          title: 'Week 12 — Iteration and design validation',
          topics: [
            'Cluster usability findings by severity and frequency; revise the prototype based on evidence',
            'Exercise: compare before-and-after flows and explain what changed and why',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Handoff and portfolio capstone (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Responsive and cross-platform patterns',
          topics: [
            'Adapt layouts for different screen sizes and review touch, keyboard, and pointer interactions',
            'Deliverable: responsive prototype screens with documented behavior at key breakpoints',
          ],
        },
        {
          title: 'Week 14 — Design handoff and collaboration',
          topics: [
            'Prepare component states, spacing notes, interaction details, and clear questions for developers',
            'Exercise: review a handoff with a peer and resolve ambiguities before implementation',
          ],
        },
        {
          title: 'Week 15 — Capstone case study',
          topics: [
            'Complete a focused product-design project from problem statement through research, prototype, and test',
            'Deliverable: a case study that distinguishes research evidence, design decisions, and remaining unknowns',
          ],
        },
        {
          title: 'Week 16 — Portfolio presentation and review',
          topics: [
            'Present the project, usability evidence, accessibility decisions, and the next iteration plan',
            'Refine the portfolio presentation using instructor and peer feedback',
          ],
        },
      ],
    },
  ],
  'cloud-computing': [
    {
      title: 'Month 1 — Cloud foundations and architecture (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — Cloud concepts and service models',
          topics: [
            'Study cloud characteristics, regions, availability zones, shared responsibility, and common service models',
            'Exercise: map a fictional business requirement to suitable cloud service categories',
          ],
        },
        {
          title: 'Week 2 — Cloud architecture and identity',
          topics: [
            'Review account structure, identity, least privilege, roles, and multi-factor authentication concepts',
            'Deliverable: draw a simple account and access model for a sample project',
          ],
        },
        {
          title: 'Week 3 — Networking fundamentals',
          topics: [
            'Learn virtual networks, subnets, routing, name resolution, and the purpose of security boundaries',
            'Exercise: diagram a sample application network and identify where access should be limited',
          ],
        },
        {
          title: 'Week 4 — Compute and application hosting',
          topics: [
            'Compare virtual machines, managed application platforms, containers, and serverless services at a high level',
            'Deliverable: select a hosting approach for a sample workload and explain the trade-offs',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Storage, data, and deployment (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Cloud storage and data protection',
          topics: [
            'Compare object, block, and file storage and study encryption, retention, and access-control principles',
            'Exercise: choose a storage type for sample data and write a basic protection checklist',
          ],
        },
        {
          title: 'Week 6 — Managed databases and backups',
          topics: [
            'Review managed relational and document databases, availability, backup, restore, and data-lifecycle choices',
            'Deliverable: plan and document a restore test using sample data',
          ],
        },
        {
          title: 'Week 7 — Deploying a small cloud application',
          topics: [
            'Prepare an application, configure runtime settings, and deploy to a training account with instructor guidance',
            'Exercise: verify the service health, expected behavior, and rollback plan',
          ],
        },
        {
          title: 'Week 8 — Containers and orchestration concepts',
          topics: [
            'Understand container images, registries, orchestration, and the difference between development and production settings',
            'Deliverable: diagram a containerized sample service and identify its operational dependencies',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Automation, monitoring, and resilience (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Infrastructure automation',
          topics: [
            'Study declarative infrastructure, repeatability, review, and change management using a safe training environment',
            'Exercise: review a small sample configuration and document its resources before applying any changes',
          ],
        },
        {
          title: 'Week 10 — Logging, metrics, and alerts',
          topics: [
            'Learn service logs, metrics, health checks, dashboards, and actionable alert design',
            'Deliverable: create a monitoring plan for a fictional service with clear alert ownership',
          ],
        },
        {
          title: 'Week 11 — Reliability and recovery planning',
          topics: [
            'Review availability, recovery objectives, redundancy, backup schedules, and tested recovery procedures',
            'Exercise: use a tabletop outage scenario to identify recovery steps and communication responsibilities',
          ],
        },
        {
          title: 'Week 12 — Cloud security and governance',
          topics: [
            'Apply shared-responsibility concepts to identity, data protection, patching, configuration, and audit evidence',
            'Deliverable: assess a sample architecture with a defensive security and governance checklist',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Cost, operations, and capstone (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Cost awareness and service selection',
          topics: [
            'Estimate common cost drivers, review budgets and alerts, and distinguish forecast from actual usage',
            'Exercise: compare two architectures against a fictional budget and workload profile',
          ],
        },
        {
          title: 'Week 14 — Operations and change control',
          topics: [
            'Prepare deployment, maintenance, access-review, incident, and rollback procedures',
            'Deliverable: write an operations runbook for the course project',
          ],
        },
        {
          title: 'Week 15 — Cloud capstone implementation',
          topics: [
            'Deploy a small approved project using appropriate compute, storage, identity, and monitoring services',
            'Test normal behavior, a planned recovery case, and the project’s documented access boundaries',
          ],
        },
        {
          title: 'Week 16 — Capstone review and presentation',
          topics: [
            'Present the architecture, security and cost decisions, monitoring, and recovery evidence',
            'Submit a diagram and operations guide, then complete instructor feedback and final assessment',
          ],
        },
      ],
    },
  ],
  'ai-video-creation': [
    {
      title: 'Month 1 — Story, planning, and production basics (Weeks 1–4)',
      weeks: [
        {
          title: 'Week 1 — Video purpose and audience',
          topics: [
            'Define a video’s audience, message, platform, duration, and success criteria before choosing tools',
            'Deliverable: write a short creative brief for an original project',
          ],
        },
        {
          title: 'Week 2 — Script, storyboard, and shot planning',
          topics: [
            'Turn a brief into a concise script, storyboard, and practical shot list',
            'Exercise: plan a short sequence with a clear beginning, middle, and end',
          ],
        },
        {
          title: 'Week 3 — Media literacy, consent, and rights',
          topics: [
            'Review consent, image and voice rights, licensing, attribution, and disclosure when AI-generated media is used',
            'Deliverable: create a source and permission log for the project’s assets',
          ],
        },
        {
          title: 'Week 4 — Editing workspace and file management',
          topics: [
            'Organize footage, audio, project files, versions, and backups in a predictable editing workflow',
            'Exercise: assemble a rough cut from supplied or self-created, properly licensed footage',
          ],
        },
      ],
    },
    {
      title: 'Month 2 — Editing, sound, and AI-assisted assets (Weeks 5–8)',
      weeks: [
        {
          title: 'Week 5 — Timeline editing and pacing',
          topics: [
            'Trim clips, arrange scenes, use transitions selectively, and keep edits aligned with the intended story',
            'Deliverable: produce a coherent first edit with a beginning, middle, and end',
          ],
        },
        {
          title: 'Week 6 — Audio and voice',
          topics: [
            'Balance dialogue, music, and effects; reduce distractions and preserve intelligibility',
            'Exercise: use only approved voice and music assets, documenting any synthetic voice use',
          ],
        },
        {
          title: 'Week 7 — AI-assisted images and video',
          topics: [
            'Explore AI-assisted asset creation with clear prompts, review outputs for errors, and avoid misleading depictions of real people',
            'Deliverable: compare generated assets with the brief and retain only suitable, rights-cleared results',
          ],
        },
        {
          title: 'Week 8 — Captions and accessible storytelling',
          topics: [
            'Create accurate captions, readable title cards, and visual alternatives for important audio information',
            'Exercise: review the edit with captions enabled and correct timing, spelling, and contrast issues',
          ],
        },
      ],
    },
    {
      title: 'Month 3 — Refinement and publishing formats (Weeks 9–12)',
      weeks: [
        {
          title: 'Week 9 — Color and visual consistency',
          topics: [
            'Balance exposure and color across clips while preserving natural-looking skin tones and brand consistency',
            'Deliverable: apply a restrained correction pass and compare it with the original footage',
          ],
        },
        {
          title: 'Week 10 — AI tools for post-production',
          topics: [
            'Evaluate transcript, cleanup, and background tools for quality, privacy, and project suitability',
            'Exercise: inspect tool output manually and correct mistakes before including it in the edit',
          ],
        },
        {
          title: 'Week 11 — Motion, titles, and brand systems',
          topics: [
            'Use titles, simple motion, and brand elements to improve comprehension without distracting from the message',
            'Deliverable: create a reusable title and lower-third style for the project',
          ],
        },
        {
          title: 'Week 12 — Feedback and versioning',
          topics: [
            'Collect structured feedback, distinguish preferences from brief requirements, and track revisions',
            'Exercise: produce a second cut and summarize the changes made from review notes',
          ],
        },
      ],
    },
    {
      title: 'Month 4 — Final production and portfolio (Weeks 13–16)',
      weeks: [
        {
          title: 'Week 13 — Platform formats and export settings',
          topics: [
            'Choose aspect ratio, resolution, frame rate, and delivery format for a stated platform and use case',
            'Deliverable: export a review copy and verify playback, audio, captions, and file integrity',
          ],
        },
        {
          title: 'Week 14 — Quality, rights, and final review',
          topics: [
            'Use a final checklist for story, accessibility, factual accuracy, permissions, attribution, and AI disclosure',
            'Exercise: review a peer’s draft and report actionable changes against the agreed brief',
          ],
        },
        {
          title: 'Week 15 — Capstone production',
          topics: [
            'Complete an original short video using a documented mix of self-created, licensed, or appropriately disclosed AI-assisted assets',
            'Prepare the final edit, captions, thumbnail, and a concise production note',
          ],
        },
        {
          title: 'Week 16 — Showcase and portfolio handover',
          topics: [
            'Present the final video, explain creative and editing choices, and respond to audience feedback',
            'Submit project files, asset records, exports, and a reflection on improvements for a future production',
          ],
        },
      ],
    },
  ],
};

const courseDuration: CourseDuration = { months: 4, weeks: 16 };

const scheduleByCourse: Partial<Record<CourseSlug, Omit<Course['schedule'], 'duration'>>> = {
  'ai-automation': {
    frequency: '4 sessions per week',
    sessionLength: '90 minutes per session',
  },
  'backend-development': {
    frequency: '3 one-hour sessions per week',
    sessionLength: '1 hour per session',
  },
  'frontend-development': {
    frequency: '3–4 days per week',
    sessionLength: 'Maximum 1 hour 30 minutes per session',
  },
  cybersecurity: {
    frequency: '4 sessions per week',
    sessionLength: '90 minutes per session',
  },
  'graphic-design-branding': {
    frequency: '4 days per week',
    sessionLength: '90 minutes per session',
  },
  'data-analysis': {
    frequency: '3 classes per week',
    sessionLength: '90 minutes per class',
  },
};

const assessmentWeightsByCourse: Partial<Record<CourseSlug, AssessmentWeight[]>> = {
  'backend-development': [
    { title: 'Weekly builds and debug challenges', weight: '30%' },
    { title: 'Monthly projects (Months 1–3)', weight: '30%' },
    { title: 'Capstone project', weight: '25%' },
    { title: 'Demo Day and explain-backs', weight: '15%' },
  ],
  'frontend-development': [
    { title: 'Weekly builds', weight: '35%' },
    { title: 'Final project', weight: '25%' },
    { title: 'Build log and explain-backs', weight: '15%' },
    { title: 'Month checkpoints', weight: '15%' },
    { title: 'Demo day presentation', weight: '10%' },
  ],
  cybersecurity: [
    { title: 'Weekly practical labs', weight: '20%' },
    { title: 'Quizzes / knowledge checks', weight: '15%' },
    { title: 'Mid-course assessment', weight: '15%' },
    { title: 'Practical assignments', weight: '15%' },
    { title: 'Final security assessment', weight: '25%' },
    { title: 'Final presentation', weight: '10%' },
  ],
  'graphic-design-branding': [
    { title: 'Weekly practical assignments', weight: '30%' },
    { title: 'Print & pre-press accuracy', weight: '20%' },
    { title: 'Mid-course brand strategy & logo', weight: '15%' },
    { title: 'Final capstone project & pitch', weight: '35%' },
  ],
  'data-analysis': [
    { title: 'Weekly assignments', weight: '20%' },
    { title: 'Excel project', weight: '10%' },
    { title: 'SQL project', weight: '15%' },
    { title: 'Power BI project', weight: '15%' },
    { title: 'Python project', weight: '15%' },
    { title: 'Capstone project and presentation', weight: '25%' },
  ],
};

const assessmentCriteriaByCourse: Partial<Record<CourseSlug, AssessmentCriterion[]>> = {
  'ai-automation': [
    {
      title: 'Working system',
      detail: 'Messages are recorded correctly, stock matches a manual count, and the email arrives.',
    },
    {
      title: 'Handles messy input',
      detail: 'Shorthand, typos, and unknown products are handled safely.',
    },
    {
      title: 'Safe operation',
      detail: 'Owner-only access, no invented data, and an undo option.',
    },
    {
      title: 'Cost-aware',
      detail: 'Credits per message and a monthly estimate are calculated.',
    },
    {
      title: 'Business fit',
      detail: 'Explain which businesses suit the system and which do not.',
    },
    {
      title: 'Daily use',
      detail: 'Use the bot for at least one week and report what was learned.',
    },
    {
      title: 'Final assessment',
      detail: 'Working project, live demo, and short presentation.',
    },
  ],
};

export const courses: Course[] = COURSE_CATALOG.map((course) => ({
  ...course,
  description: courseDescriptions[course.slug],
  schedule: {
    duration: courseDuration,
    ...(scheduleByCourse[course.slug] ?? {
      frequency: '3–4 days per week',
      sessionLength: 'Maximum 1 hour 30 minutes per session',
    }),
  },
  curriculum: curriculumByCourse[course.slug],
  assessmentWeights: assessmentWeightsByCourse[course.slug],
  assessmentCriteria: assessmentCriteriaByCourse[course.slug],
}));

export const classroomCourses = courses.map(({ slug, title, image, description }) => ({
  slug,
  title,
  image,
  description,
}));

export const benefits = [
  {
    title: 'Affordable & Accessible',
    description: 'Premium tech education priced so that budget is never a barrier to your growth.',
  },
  {
    title: 'Deep, Patient Learning',
    description: 'A long-term curriculum designed for real understanding, not quick cramming.',
  },
  {
    title: 'Job Placement & Opportunities',
    description:
      'We don’t just teach—we connect you to real job opportunities, internships, and freelance networks.',
  },
  {
    title: 'Dedicated Mentorship',
    description:
      'Expert guides who support you step-by-step from your first line of code to designing your first job offer.',
  },
  {
    title: 'Stand Out From the Crowd',
    description:
      'We teach you the portfolio strategies, soft skills, and industry insights needed to outperform competition in the global market.',
  },
];

export const values = [
  {
    title: 'Accessibility First',
    description:
      'We believe quality tech education should never be a luxury. We are committed to keeping high-grade tech training affordable for every student and career-changer across Africa.',
  },
  {
    title: 'Deep Mastery Over Speed',
    description:
      'We prioritize real understanding over fast shortcuts. Through structured, long-term learning and patient mentorship, we ensure our students master concepts deeply and apply them with confidence.',
  },
  {
    title: 'Opportunity & Impact',
    description:
      'Our success is measured by our students’ career outcomes. We actively bridge the gap between learning and earning by creating job opportunities, internships, and industry connections.',
  },
  {
    title: 'Distinctive Excellence',
    description:
      'We don’t just train students to fit into the job market—we teach them how to stand out. We instill a culture of high standards, continuous growth, and market-ready professionalism.',
  },
];
