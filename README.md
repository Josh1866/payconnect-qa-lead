
# PayConnect QA Automation Suite (Lead-Level Submission)

## Overview
This repository demonstrates a scalable QA automation architecture for a fintech platform (PayConnect).

### Stack
- Playwright + BDD (E2E)
- Playwright API Testing
- K6 Performance Testing
- CI/CD via GitHub Actions

---

## Project Structure

e2e/
  features/      -> BDD feature files
  steps/         -> Step definitions
  pages/         -> Page Object Models
  mocks/         -> API mocks

api/
  integration/   -> API integration tests

performance/
  -> K6 load, stress & spike tests

.github/workflows/
  -> CI pipeline configuration

---

## How to Run

### Install
npm install

### Run E2E Tests
npx playwright test

### Run Performance Test
k6 run performance/spike-test.js

---

## Quality Gates
- E2E must pass
- Performance SLA must be met
- No API contract drift

---

Designed with scalability, reliability, and fintech-grade quality in mind.
