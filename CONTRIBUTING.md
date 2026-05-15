# Contributing to Oracle Nexus

Welcome! We are building institutional-grade DeFi infrastructure, and we need your help.

## Contribution Workflow

### 1. Branch Naming Convention
Please follow standard conventional commits for branching:
* `feat/your-feature-name` (New features)
* `fix/issue-description` (Bug fixes)
* `docs/readme-updates` (Documentation)

### 2. Validation
Before opening a PR, you MUST ensure the workspace compiles successfully. Run:
```bash
npm run build
```
This will compile both the TypeScript projects and the Rust WebAssembly target.

### 3. Pull Request Template
When submitting a PR, please copy and fill out this template in the description:
```markdown
### Description
[Briefly describe what this PR does and why it is necessary.]

### Fixes Issue
Fixes #[Issue Number]

### Testing Instructions
1. Run `npm run build`
2. [Add any specific manual testing steps here]
```