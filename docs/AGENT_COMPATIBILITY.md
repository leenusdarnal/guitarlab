# Agent compatibility and instruction discovery

**Status:** Adopted operating contract; host-specific discovery evidence is tracked separately from repository file presence.

## Purpose

GuitarLab uses the ForgeKit six-control adoption baseline as an engineering method. This document records how the project instructions are made available to different coding-agent environments without assuming that every host recognises the same filename, skill format or precedence rules.

## Canonical sources

- Repository-wide instructions: root `AGENTS.md`.
- Design authority: `docs/DESIGN_DIRECTION.md` and `docs/IMPLEMENTATION_GUIDELINES.md`.
- Verified failure memory: `docs/KNOWN_FAILURES.md`.
- Quality gates and evidence: repository GitHub Actions workflows, `package.json`, and `docs/ENGINEERING_QUALITY_TRACKER.md`.
- Security and supply-chain boundaries: `SECURITY.md`, `docs/SECURITY_RESPONSE_POLICY.md`, authentication decisions and CI workflow permissions.
- Execution order: `docs/EXECUTION_ORDER.md`.

These sources have different scopes. Do not combine design decisions, task status and operating instructions into one competing authority.

## Host compatibility contract

Before work in a host:

1. Identify the actual agent product, client/surface and version when available.
2. Consult that host's current documentation for instruction discovery, precedence, supported skill locations, permissions and tool availability.
3. Determine whether the host recognises root `AGENTS.md`, a different instruction filename, or explicit project-level instructions.
4. If needed, provide a short host-specific adapter that points to the canonical sources above. Do not copy the full instructions into multiple files.
5. In an actual session, verify that the agent received and followed the canonical instructions. Record the host/version, mechanism, evidence and date in the adoption evidence section below.
6. If discovery cannot be verified, state that limitation and manually supply the relevant instructions for that task. File presence alone is not proof of discovery.

Do not claim that a skill was natively loaded or invoked merely because its file exists. Use host-native skills only when the host supports them and the applicable skill has been inspected.

## ForgeKit workflow mapping

The reusable methods are adopted as project workflows, not as a second application framework:

| ForgeKit workflow | GuitarLab canonical implementation |
|---|---|
| Research and Documentation | Research evidence and source-attribution rules in owning specifications; use for version/tool/fact verification |
| Spec-Driven Development | Product specification, roadmap, execution order, canonical trackers and task acceptance criteria |
| Debug and Verify | CI failure recovery runbook, regression tests, exact-SHA checks and known-failure register |
| Production Code Review | PR review, security/privacy/accessibility checks and exact-head quality gates |
| Threat Modeling | Security response policy, architecture trust boundaries, auth decisions and change-triggered threat review |

Use only the workflow relevant to the task. Do not add a mandatory five-skill invocation to trivial changes.

## Adoption evidence and remaining limitations

| Control | Project authority | State |
|---|---|---|
| One canonical instruction source | Root `AGENTS.md` | Source established; host discovery must be verified per environment |
| Agent compatibility | This document | Contract established; host/version evidence pending |
| Design guidance | `docs/DESIGN_DIRECTION.md`, `docs/IMPLEMENTATION_GUIDELINES.md` | Existing accepted authorities mapped; no replacement design system |
| Known-failure memory | `docs/KNOWN_FAILURES.md` | Register established; only evidence-backed lessons included |
| Safe engineering | `SECURITY.md`, architecture and security/auth decisions | Existing controls mapped; apply to affected change |
| Quality gates | GitHub workflows, package scripts and engineering tracker | Existing gates retained; exact-head verification required |
| Security and supply chain | Security policy, dependency lockfile, workflow permissions and review rules | Existing controls mapped; trigger threat review for sensitive changes |

**Not claimed:** universal `AGENTS.md` discovery, native loading of ForgeKit skills in every host, a green CI result for this PR, or manual/production acceptance. These require direct evidence.
