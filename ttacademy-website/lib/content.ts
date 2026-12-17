import { COURSE_CATALOG } from '../../lib/course-catalog';

export interface CurriculumWeek {
  title: string;
  topics: string[];
}

export interface CurriculumSection {
  title: string;
  weeks: CurriculumWeek[];
}

export interface AssessmentWeight {
  title: string;
  weight: string;
}

export interface AssessmentCriterion {
  title: string;
  detail: string;
}

export interface Course {
  slug: string;
  title: string;
  image: string;
  description: string;
  schedule: {
    duration?: string;
    frequency: string;
    sessionLength: string;
  };
  curriculum?: CurriculumSection[];
  assessmentWeights?: AssessmentWeight[];
  assessmentCriteria?: AssessmentCriterion[];
}

const courseDescriptions: Record<string, string> = {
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

const curriculumByCourse: Record<string, CurriculumSection[]> = {
  'ai-automation': [
    {
      title: 'Weeks 1–4 — Build a Telegram AI Business Assistant',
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
          title: 'Week 4 — Reports, reliability, and real clients (Sessions 13–16)',
          topics: [
            'Session 13: End-of-day email — build a scheduled scenario using the Africa/Lagos timezone and send the daily summary',
            'Session 14: Smarter summaries — use today’s figures and 7-day averages for data-based suggestions, skip days without entries, and optionally send an evening Telegram summary',
            'Session 15: Reliability, costs, and fit — add error handling, estimate credits, use the fit questionnaire, and discuss when a paid plan is needed',
            'Session 16: Capstone — present and demo the project, complete the assessment, and give course feedback',
            'Final project: Telegram bot, Google Sheet with products and stock, scheduled daily email, and short presentation',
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
};

const scheduleByCourse: Record<string, Course['schedule']> = {
  'ai-automation': {
    duration: '4 weeks / 16 sessions / 24 contact hours',
    frequency: '4 sessions per week',
    sessionLength: '90 minutes per session',
  },
  'backend-development': {
    duration: '4 months / 16 weeks',
    frequency: '3 one-hour sessions per week',
    sessionLength: '1 hour per session',
  },
  'frontend-development': {
    duration: '4 months / 16 weeks',
    frequency: '3–4 days per week',
    sessionLength: 'Maximum 1 hour 30 minutes per session',
  },
  cybersecurity: {
    duration: '4 months / 16 weeks',
    frequency: '4 sessions per week',
    sessionLength: '90 minutes per session',
  },
  'graphic-design-branding': {
    duration: '4 months / 16 weeks',
    frequency: '4 days per week',
    sessionLength: '90 minutes per session',
  },
  'data-analysis': {
    duration: '16 weeks',
    frequency: '3 classes per week',
    sessionLength: '90 minutes per class',
  },
};

const assessmentWeightsByCourse: Record<string, AssessmentWeight[]> = {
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

const assessmentCriteriaByCourse: Record<string, AssessmentCriterion[]> = {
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
  schedule: scheduleByCourse[course.slug] ?? {
    frequency: '3–4 days per week',
    sessionLength: 'Maximum 1 hour 30 minutes per session',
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
