# PlaywrightAgent: Agentic AI-Powered QA Orchestrator with MCP & Playwright

> **Enterprise-Grade, Multi-Agent Test Automation Framework** — Autonomously plans, generates, and self-heals end-to-end Playwright tests using Claude AI agents orchestrated via the Model Context Protocol (MCP).

---

## Overview

**PlaywrightAgent** is a next-generation QA automation framework that replaces the traditional test authoring bottleneck with a fully autonomous, AI-driven pipeline. Three specialized Claude AI agents — **Planner**, **Generator**, and **Healer** — collaborate through the Playwright MCP server to explore live web applications, produce production-quality TypeScript tests, and autonomously repair regressions — all without human intervention in the inner loop.

This framework targets organizations seeking to dramatically reduce time-to-test coverage, lower maintenance overhead, and bring intelligent observability to their end-to-end testing lifecycle.

| Capability | Traditional QA | PlaywrightAgent |
|---|---|---|
| Test authoring | Manual, hours per scenario | Autonomous, minutes per suite |
| Selector maintenance | Reactive, engineer-driven | Proactive, AI self-healing |
| Coverage planning | Document-driven, static | Live app exploration, dynamic |
| CI integration | Script-based | Native GitHub Actions pipeline |

---

## Architecture

The following diagram describes how the three AI agents interact with each other, the MCP server, the Playwright runtime, and the application under test.

```mermaid
flowchart TD
    User(["👤 Engineer / CI Pipeline"])

    subgraph AgentOrchestration["Claude AI Agent Layer (Claude Sonnet 4)"]
        Planner["🗺️ Planner Agent\nplaywright-test-planner.agent.md"]
        Generator["⚙️ Generator Agent\nplaywright-test-generator.agent.md"]
        Healer["🩺 Healer Agent\nplaywright-test-healer.agent.md"]
    end

    subgraph MCP["Model Context Protocol (MCP) Server"]
        direction TB
        BrowserTools["Browser Tools\nbrowser_navigate · browser_click\nbrowser_snapshot · browser_type\nbrowser_evaluate · browser_wait_for"]
        PlannerTools["Planner Tools\nplanner_setup_page · planner_save_plan"]
        GeneratorTools["Generator Tools\ngenerator_setup_page · generator_read_log\ngenerator_write_test"]
        HealerTools["Healer Tools\ntest_run · test_debug\nbrowser_generate_locator"]
    end

    subgraph Playwright["Playwright Runtime"]
        Chromium["Chromium"]
        Firefox["Firefox"]
        WebKit["WebKit"]
    end

    AUT(["🌐 Application Under Test\n(e.g., GreenKart Demo)"])

    subgraph Artifacts["Generated Artifacts"]
        TestPlan["📄 specs/test-plan.md"]
        TestFiles["🧪 tests/*.spec.ts"]
        HTMLReport["📊 playwright-report/index.html"]
    end

    User -->|"1. Invoke agent via\nClaude CLI"| Planner
    Planner -->|"2. Explore live app\nvia MCP tools"| PlannerTools
    Planner -->|"3. Save structured\ntest plan"| TestPlan

    TestPlan -->|"4. Feed plan\nto Generator"| Generator
    Generator -->|"5. Execute steps\nin live browser"| GeneratorTools
    Generator -->|"6. Write TypeScript\nspec files"| TestFiles

    TestFiles -->|"7. Trigger on\nfailure / CI"| Healer
    Healer -->|"8. Run, debug,\nfix selectors"| HealerTools

    PlannerTools & GeneratorTools & HealerTools <-->|"MCP stdio protocol"| BrowserTools
    BrowserTools <-->|"Playwright CDP"| Chromium & Firefox & WebKit
    Chromium & Firefox & WebKit <-->|"HTTP / browser"| AUT

    TestFiles -->|"npx playwright test"| Playwright
    Playwright -->|"Test results"| HTMLReport

    style Planner fill:#4a90d9,color:#fff
    style Generator fill:#27ae60,color:#fff
    style Healer fill:#e74c3c,color:#fff
    style MCP fill:#f39c12,color:#fff
    style AgentOrchestration fill:#1a1a2e,color:#fff
    style Playwright fill:#2c3e50,color:#fff
```

---

## Key Features & ROI

### Features

- **Live App Exploration** — The Planner agent navigates a running application in real-time via MCP browser tools, building a comprehensive test plan grounded in actual UI state, not documentation assumptions.
- **Agentic Test Generation** — The Generator agent replays each test scenario step-by-step in a live browser, reads the execution log, and writes idiomatic Playwright TypeScript with inline comments — no templates, no brittle record-and-playback.
- **Autonomous Self-Healing** — The Healer agent runs the full test suite, pauses on failures, inspects DOM snapshots and network requests, regenerates broken locators, and iterates until tests pass — or marks them `test.fixme()` with diagnostic comments.
- **MCP-Native Orchestration** — All agent-to-browser communication flows through the Playwright MCP server (`npx playwright run-test-mcp-server`), enabling a standardized, extensible tool interface for any Claude-compatible agent.
- **Cross-Browser Parallelism** — Tests execute concurrently across Chromium, Firefox, and WebKit via Playwright's fully parallel runner.
- **CI/CD Ready** — GitHub Actions workflow triggers the full Playwright suite on every push and pull request, uploading HTML reports as build artifacts with 30-day retention.
- **Structured Spec Repository** — Test plans are version-controlled Markdown documents (`specs/`), enabling traceability from business requirement to automated assertion.

### ROI Estimates

| Metric | Baseline (Manual QA) | With PlaywrightAgent | Improvement |
|---|---|---|---|
| Time to create a test suite (10 scenarios) | ~8 hours | ~25 minutes | **~95% faster** |
| Selector maintenance after UI refactor | ~4 hours/sprint | ~10 minutes (auto-healed) | **~96% reduction** |
| Test coverage ramp-up (new feature) | 2–3 days | 30–60 minutes | **~85% faster** |
| Flaky test root-cause analysis | 1–2 hours/failure | Autonomous, near real-time | **~90% time saved** |
| Engineer hours freed per sprint | — | ~12–16 hours | **Redeployed to feature dev** |

> ROI figures are conservative estimates based on a team running ~50 test scenarios across a mid-size web application. Actual numbers scale with application complexity and team size.

---

## Project Structure

```
PlaywrightAgent/
├── .github/
│   ├── agents/
│   │   ├── playwright-test-planner.agent.md    # Planner agent definition & system prompt
│   │   ├── playwright-test-generator.agent.md  # Generator agent definition & system prompt
│   │   └── playwright-test-healer.agent.md     # Healer agent definition & system prompt
│   └── workflows/
│       ├── playwright.yml                       # CI: run tests on push/PR, upload HTML report
│       └── copilot-setup-steps.yml              # GitHub Copilot environment bootstrap
├── .vscode/
│   └── mcp.json                                 # VS Code MCP server config (Playwright MCP stdio)
├── specs/
│   ├── rahul-shetty-test-plan.md               # Structured test plan (AI-generated via Planner)
│   └── README.md                                # Specs directory documentation
├── tests/
│   ├── seed.spec.ts                             # Shared seed/setup fixture
│   ├── product-search-add.spec.ts               # TC 1.1 — Search exact product & add to cart
│   ├── product-partial-search.spec.ts           # TC 1.2 — Fuzzy/partial search results
│   ├── add-multiple-products.spec.ts            # TC 1.3 — Multi-product cart & total validation
│   ├── empty-search.spec.ts                     # TC 1.4 — Empty/no-results edge case
│   └── example.spec.ts                          # Scaffold example test
├── playwright-report/
│   └── index.html                               # Latest HTML test execution report
├── test-results/
│   └── .last-run.json                           # Playwright last-run metadata
├── playwright.config.ts                         # Playwright configuration (browsers, parallelism, reporter)
├── package.json                                 # Node.js project manifest & dependencies
├── package-lock.json                            # Locked dependency tree
└── .gitignore
```

---

## Multi-Agent System Details

### Planner Agent (`playwright-test-planner.agent.md`)

The **Planner** is responsible for transforming a live web application into a structured, version-controlled test plan.

**Workflow:**
1. Invokes `planner_setup_page` to initialize the browser session.
2. Uses `browser_navigate`, `browser_snapshot`, and `browser_*` interaction tools to exhaustively explore all UI surfaces — forms, navigation flows, interactive components, and error states.
3. Maps primary user journeys, edge cases, boundary conditions, and negative test scenarios.
4. Produces a structured Markdown test plan via `planner_save_plan`, with each scenario containing clear steps, assumptions, expected outcomes, and success/failure criteria.

**Design principle:** Each scenario is self-contained and order-independent — no shared mutable state between test cases.

---

### Generator Agent (`playwright-test-generator.agent.md`)

The **Generator** consumes the Planner's output and produces executable Playwright TypeScript specs — one file per scenario.

**Workflow:**
1. Receives a test scenario (suite name, test name, file path, seed file, and step body).
2. Calls `generator_setup_page` to initialize a clean browser context.
3. Executes each step in the live browser using the full suite of `browser_*` MCP tools, observing real application responses.
4. Reads the execution trace via `generator_read_log`.
5. Invokes `generator_write_test` to persist a TypeScript spec file that:
   - Uses `test.describe` matching the top-level plan group.
   - Contains a single `test()` per file, titled to match the scenario.
   - Includes inline step comments for traceability.
   - Applies Playwright best practices derived from the execution log.

---

### Healer Agent (`playwright-test-healer.agent.md`)

The **Healer** is a non-interactive, autonomous repair agent that maintains test suite health after application changes.

**Workflow:**
1. Runs all tests via `test_run` to baseline the current failure surface.
2. For each failing test, invokes `test_debug` to pause execution at the point of failure.
3. Uses `browser_snapshot`, `browser_generate_locator`, `browser_console_messages`, and `browser_network_requests` to diagnose root causes: changed selectors, timing regressions, assertion drift, or data dependencies.
4. Edits the failing test file directly via the `edit` tool.
5. Re-runs the specific test to verify the fix, iterating until it passes cleanly.
6. If a failure is confirmed to be an application bug (not a test defect), marks the test `test.fixme()` with a diagnostic comment, rather than silently swallowing the failure.

**Key constraint:** The Healer never uses `networkidle` or deprecated Playwright APIs, and always prefers regex-based resilient locators for dynamic content.

---

## Setup & Installation

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher (LTS recommended)
- [Claude Code CLI](https://github.com/anthropics/claude-code) installed and authenticated
- Git

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd PlaywrightAgent

# 2. Install Node.js dependencies
npm install

# 3. Install Playwright browsers and system dependencies
npx playwright install --with-deps
```

### MCP Server (for AI Agent use)

The Playwright MCP server is launched automatically by each agent definition. No manual configuration is required — the `.vscode/mcp.json` and each `.agent.md` front-matter both declare:

```json
{
  "command": "npx",
  "args": ["playwright", "run-test-mcp-server"]
}
```

For VS Code users, the MCP server is available natively via the `.vscode/mcp.json` configuration.

---

## How to Run

### Invoking the AI Agents via Claude CLI

All agents are invoked through the [Claude Code CLI](https://github.com/anthropics/claude-code) using the `--agent` flag or from within an active Claude Code session.

**Step 1 — Run the Planner Agent** to generate a test plan from a live URL:

```bash
claude --agent .github/agents/playwright-test-planner.agent.md \
  "Explore https://rahulshettyacademy.com/seleniumPractise/ and create a comprehensive test plan"
```

**Step 2 — Run the Generator Agent** to produce Playwright specs from the plan:

```bash
claude --agent .github/agents/playwright-test-generator.agent.md \
  "Generate the test for scenario 1.1 'Search Exact Product and Add to Cart' from specs/rahul-shetty-test-plan.md into tests/product-search-add.spec.ts"
```

**Step 3 — Run the Healer Agent** to repair any failing tests:

```bash
claude --agent .github/agents/playwright-test-healer.agent.md \
  "Run the test suite, identify all failures, and autonomously fix them"
```

---

### Executing Playwright Tests Directly

```bash
# Run the full test suite across all browsers
npx playwright test

# Run tests in a specific file
npx playwright test tests/product-search-add.spec.ts

# Run against a single browser
npx playwright test --project=chromium

# Run in headed mode (visible browser)
npx playwright test --headed

# Run with UI mode (interactive test explorer)
npx playwright test --ui

# View the HTML report after a test run
npx playwright show-report
```

### CI/CD

Tests run automatically via GitHub Actions on every push or pull request to `main`/`master`:

```yaml
# .github/workflows/playwright.yml
on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]
```

The HTML report is uploaded as a build artifact (`playwright-report`) with 30-day retention.

---

## Playwright Configuration

| Setting | Value |
|---|---|
| Test directory | `./tests` |
| Execution mode | Fully parallel |
| Browsers | Chromium, Firefox, WebKit |
| Reporter | HTML |
| Trace collection | On first retry |
| CI retries | 2 |
| CI workers | 1 (sequential) |

---

## Application Under Test

This framework is demonstrated against the **GreenKart** demo application by Rahul Shetty Academy — a feature-rich e-commerce UI designed for automation practice. The generated test plan (`specs/rahul-shetty-test-plan.md`) covers:

- Product search (exact, fuzzy, empty-state edge cases)
- Cart management (add, quantity update, removal)
- Checkout flow and form validation
- Coupon/discount handling
- Filter and sort controls
- Large cart volume stress scenarios
- Keyboard accessibility and ARIA compliance
- Responsive layout at mobile and tablet viewports

---

## License

ISC
