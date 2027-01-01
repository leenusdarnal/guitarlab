# ForgeKit adoption — GuitarLab

**Status:** Baseline integrated; host-discovery evidence and PR CI remain verification gates.  
**Source:** `leenusdarnal/ForgeKit`, default branch `main`, inspected 2 January 2027.  
**Adoption model:** Adapt ForgeKit's six-control baseline; do not clone ForgeKit, replace GuitarLab's stack, or maintain a parallel engineering framework.

## Decision

Adopt ForgeKit's guide-first engineering practices for GuitarLab's ongoing implementation. GuitarLab remains the product and architecture authority. ForgeKit contributes methods for specification, research, debugging, code review, threat modeling and evidence-based quality; it does not override the GuitarLab roadmap, curriculum, design, privacy or release decisions.

## Six-control adoption baseline

| # | Control | GuitarLab implementation | Acceptance |
|---|---|---|---|
| 1 | Canonical project instructions and agent compatibility | Root `AGENTS.md`; `docs/AGENT_COMPATIBILITY.md` | Agent host/version and actual instruction discovery are verified in-session; do not infer discovery from file presence |
| 2 | Project-owned design guidance | `docs/DESIGN_DIRECTION.md`, `docs/IMPLEMENTATION_GUIDELINES.md` | Existing accepted Modern Music Studio authority is retained; UI changes inspect existing tokens/components |
| 3 | Known-failure memory | `docs/KNOWN_FAILURES.md` | Relevant lessons consulted before affected work; new entries require verified cause and prevention |
| 4 | Safe engineering rules | `AGENTS.md`, `SECURITY.md`, architecture, auth and security-response decisions | Least privilege, privacy boundaries, explicit approval for destructive/production actions, no secrets or learner data in Git |
| 5 | Project-specific quality gates | Existing `package.json` scripts, `.github/workflows/`, engineering tracker and execution order | Run change-triggered checks; verify all required jobs on exact PR head and exact merge SHA |
| 6 | Security and supply-chain controls | `SECURITY.md`, dependency lockfile, workflow permissions, auth/architecture decisions | Review dependency/script/permission changes; threat-model trust-boundary or sensitive-data changes |

Existing authoritative equivalents are intentionally reused. No duplicate design system, release tracker, architecture or task checklist is introduced.

## Five ForgeKit workflows, adapted

| ForgeKit skill | Applied GuitarLab practice | Trigger |
|---|---|---|
| Research and Documentation | Verify external facts, current tool/version behavior and sources; preserve decision evidence in the owning document | Research or technical decision |
| Spec-Driven Development | Define outcome, constraints, stable identifiers, dependencies, acceptance and delivery sequence | New feature, substantial change or cross-document work |
| Debug and Verify | Reproduce, inspect logs, isolate root cause, make narrow fix, add regression test and verify exact SHA | Bug, CI failure or regression |
| Production Code Review | Review correctness, privacy, security, accessibility, resilience and maintainability | Every meaningful PR |
| Threat Modeling | Identify assets, trust boundaries, threats, mitigations and verification | Auth, learner data, audio, integrations, CI permissions, secrets, migrations or production changes |

These are reusable workflows, not five mandatory ceremonies for every small change. Canonical ForgeKit skill files remain in the ForgeKit repository; GuitarLab adopts the methods through its own source-of-truth documents and task routing.

## Execution order

1. Confirm repository/branch and inspect tracked, untracked and pre-existing changes.
2. Read the relevant roadmap milestone, specification, architecture/design authority, tracker row, issue history and applicable known-failure lessons.
3. Write a bounded implementation contract with dependencies, exclusions, invariants and acceptance.
4. Implement the smallest root-cause or feature slice; preserve existing stack, stable curriculum IDs, learner-evidence semantics and privacy boundaries.
5. Run relevant local format, lint, type, unit, build, curriculum, design, browser, accessibility and database checks.
6. Review the full diff, configuration, generated files, migrations, workflow permissions and possible secrets.
7. Inspect required GitHub checks on the exact PR head SHA. Fix failures at their cause; never suppress or weaken gates.
8. After merge, verify the exact merge SHA on main. Keep deployment and manual acceptance separate.
9. Update only the canonical tracker and owning decision/index documents with evidence. Never infer manual or production acceptance.

The existing [Execution Order](EXECUTION_ORDER.md) remains the authority for project dependency order. This adoption document defines no new parallel product sequence.

## Compatibility and evidence limitations

- Root instructions and their discoverability are defined, but an agent host may not automatically recognise `AGENTS.md`. Follow `AGENT_COMPATIBILITY.md` for host-specific verification and adapters.
- Reading ForgeKit files through repository access is not proof that a runtime agent natively loaded a ForgeKit skill.
- Existing CI definitions are mapped, not presumed green. PR and post-merge exact-SHA results must be inspected.
- No production deployment, remote migration, permission change or data operation is part of this adoption.

## Maintenance

Keep durable repository-wide rules in `AGENTS.md`; detailed procedures stay in their existing owning guides. Update `docs/README.md` when authority changes. Keep live implementation state in the existing engineering/curriculum trackers and GitHub. Revisit this mapping when ForgeKit's six-control baseline or GuitarLab's canonical authorities materially change.
