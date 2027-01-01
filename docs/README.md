# Documentation index and authority

This index defines which document owns each kind of decision or status. Its purpose is to prevent parallel task lists, contradictory snapshots and repeated specifications.

## Live sources of truth

| Concern | Canonical authority | What it owns |
|---|---|---|
| Agent operating instructions | [Repository agent instructions](../AGENTS.md) and [agent compatibility](AGENT_COMPATIBILITY.md) | Repository-wide working rules, task routing, host discovery and instruction precedence |
| ForgeKit adoption | [ForgeKit adoption](FORGEKIT_ADOPTION.md) | Six-control mapping and adopted engineering workflow; not task status |
| Product requirements and learner behaviour | [Product specification](PRODUCT_SPEC.md) | Product promise, learner journey, learning model, privacy and first-release behaviour |
| Product milestone delivery | [Implementation roadmap](ROADMAP.md) | M0–M9 milestone scope and milestone-level state; not task-level engineering evidence |
| Execution order and dependency gates | [Execution Order](EXECUTION_ORDER.md) | Required order, dependencies, stop conditions and acceptance gates; does not duplicate task status |
| Engineering quality and release gates | [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md) | Current engineering, offline/privacy, UX, accessibility, performance, CI, security, deployment and release-gate status |
| Curriculum remediation | [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) | Current curriculum authoring, mapping, assessment, taxonomy and progression work |
| Instructor curriculum review | [Instructor Curriculum Review Program](INSTRUCTOR_CURRICULUM_REVIEW_PROGRAM.md) | Canonical lesson review requirements and acceptance; live engineering status is tracked in the Engineering Quality tracker |
| Curriculum documentation authority | [Curriculum Documentation Index](CURRICULUM_DOCUMENTATION_INDEX.md) | Current curriculum source files, generated mapping inventory, supporting references and historical audit snapshots |
| Machine-readable curriculum release | `content/curriculum/release.json` and versioned lesson/catalogue files | Active curriculum release, lesson records, stable identifiers and skill definitions |
| System architecture | [Architecture decision](ARCHITECTURE.md) | Runtime, trust boundaries, data ownership, persistence, sync and technology decisions |
| Curriculum Control Panel | [Control Panel architecture](CURRICULUM_CONTROL_PANEL_ARCHITECTURE.md) | In-app CMS module, editorial workflow, revisioning, roles, review and publishing boundaries |
| Application service boundaries | [Application services](APPLICATION_SERVICES.md) | Use-case, repository and domain-service contracts |
| Learner-data persistence model | [Data model](DATA_MODEL.md) | Learner-owned records, local persistence and future sync constraints |
| Product implementation behaviour | [Implementation guidelines](IMPLEMENTATION_GUIDELINES.md) | Personalisation, lesson delivery, practice, mastery and privacy implementation rules |
| Visual and interaction design | [Design Direction](DESIGN_DIRECTION.md) | Visual system, tokens, navigation, components, responsive behaviour and accessibility principles |
| Brand assets and usage | [Brand identity](BRAND_IDENTITY.md) | Logo/icon inventory and brand-asset usage |
| Authentication design | [Authentication decision](AUTHENTICATION_DECISION.md) | Accepted account methods, security requirements and non-goals |
| Authentication environment setup | [Authentication setup](AUTHENTICATION_SETUP.md) | Local/preview/production auth bindings, credentials, callbacks and migration procedure |
| First production release record | [Production environment decision](PRODUCTION_ENVIRONMENT_DECISION.md) | Evidence for the first release and future production change boundaries |
| Security headers and CSP | [Security response policy](SECURITY_RESPONSE_POLICY.md) | Required response headers and policy |
| Automated browser procedure | [Browser acceptance](BROWSER_ACCEPTANCE.md) | How to run and interpret automated browser acceptance |
| Curriculum reader procedure | [Curriculum reader acceptance](CURRICULUM_READER_ACCEPTANCE.md) | Curriculum reader-specific automated checks |
| Manual/device procedure | [Manual acceptance](MANUAL_ACCEPTANCE.md) | Repeatable physical-browser, accessibility and recovery test steps |
| Known engineering failures | [Known Failures](KNOWN_FAILURES.md) | Verified recurring engineering lessons and prevention; not current task status |

## Supporting references — not status trackers

These preserve technical detail, research, decisions or dated audit evidence. Their statuses, counts and checklists describe the named snapshot or work batch only; they must not be used as current project status.

- [Curriculum overview](CURRICULUM.md), [documentation index](CURRICULUM_DOCUMENTATION_INDEX.md), [content model](CURRICULUM_CONTENT_MODEL.md), [curriculum research](CURRICULUM_RESEARCH.md) and [9 December documentation reconciliation](CURRICULUM_DOCUMENTATION_RECONCILIATION_2026-12-09.md).
- [Pre-implementation readiness](PRE_IMPLEMENTATION_READINESS.md), [M1 implementation report](M1_IMPLEMENTATION_STATUS.md), [research integration plan](RESEARCH_INTEGRATION_PLAN.md) and [interval training progression report](INTERVAL_TRAINING_PROGRESSION.md).
- [Audio architecture audit](AUDIO_ARCHITECTURE_AUDIT.md), [synthetic pitch benchmarks](AUDIO_PITCH_BENCHMARKS.md), [real-recording evaluation protocol](AUDIO_REAL_RECORDING_EVALUATION.md) and [content provenance audit](CONTENT_PROVENANCE_AUDIT.md).
- [Production client asset baseline](PRODUCTION_ASSET_BASELINE.md) is a dated build-output snapshot; actual browser transfers and Core Web Vitals remain separate measurements.
- [11 December learner experience audit](LEARNER_EXPERIENCE_AUDIT_2026-12-11.md) records the live Workers-app review and the learning-pattern comparison with `guitar-lab.app`; it is an evidence snapshot, while current task status belongs only in the Engineering tracker above. Dated UI/UX audits, component-source research and M7.2 curriculum reports are also evidence snapshots.
- [CI failure/recovery runbook](CI_FAILURE_RECOVERY.md) is a procedure; execution evidence belongs in the Engineering tracker.

## Superseded compatibility pointers

The following filenames remain for existing links. They do not own current task lists and must not be expanded into parallel trackers:

- [Implementation tracker](IMPLEMENTATION_TRACKER.md)
- [Execution priority](EXECUTION_PRIORITY.md)
- [Optimization roadmap](OPTIMIZATION_ROADMAP.md)
- [UI/UX implementation tracker](UI_UX_IMPLEMENTATION_TRACKER.md)
- [CI improvement tracker](CI_IMPROVEMENT_TRACKER.md)
- [Real-device validation matrix](REAL_DEVICE_VALIDATION_MATRIX.md)
- [M7.2 curriculum integrity plan](M7_2_CURRICULUM_INTEGRITY_PLAN.md)
- [First-release scope snapshot](RELEASE_SCOPE.md)
- [M0 acceptance snapshot](ACCEPTANCE_CRITERIA.md)

## Update rules

1. Change a live task's state only in its canonical tracker. Do not copy task tables or status checklists into specifications, research reports, README or deployment runbooks.
2. Change product milestone state only in `ROADMAP.md`; link to the detailed Engineering or Curriculum tracker rather than repeating its tasks.
3. Machine-readable curriculum release files are authoritative for current curriculum facts. Reports tied to earlier release IDs remain historical evidence.
4. GitHub Issues and pull requests are the live record for issue/PR state, review and merge outcomes. Trackers link to evidence; they do not replace GitHub.
5. Each decision/specification document owns only its defined subject. Where implementation or verification state matters, link to the canonical tracker.
6. A historical report is not silently rewritten to make its original findings appear current. Correct its scope/date and point to the current authority instead.

## Roadmap-to-delivery traceability

The roadmap is the product-level scope and sequence authority. It is not a substitute for the canonical task trackers. Each implementation change must be traceable through this chain:

1. [Product specification](PRODUCT_SPEC.md) — learner promise and product behaviour.
2. [Implementation roadmap](ROADMAP.md) — product milestone and sequence.
3. [Architecture](ARCHITECTURE.md), [Implementation Guidelines](IMPLEMENTATION_GUIDELINES.md), [Design Direction](DESIGN_DIRECTION.md), or the relevant feature architecture — enduring technical, product and visual rules.
4. [Engineering Quality & Release Tracker](ENGINEERING_QUALITY_TRACKER.md) or [Curriculum Audit & Remediation Tracker](CURRICULUM_AUDIT_AND_REMEDIATION_TRACKER.md) — one canonical live task status and acceptance evidence.
5. GitHub issue/PR/checks and exact deployment artifacts — execution and verification evidence.

If a work item cannot be mapped to a milestone and a canonical tracker/decision document, treat it as **unscoped**: do not implement it until its purpose, dependencies and acceptance criteria are recorded. Historical reports remain historical; do not update their dates, counts or conclusions to appear current.

### Current documentation reconciliation

The roadmap-to-delivery traceability chain is: Product Specification → Roadmap milestone → governing architecture/design specification → one canonical tracker → GitHub issue/PR and exact-SHA verification evidence. When these disagree, defer to source content for machine-readable curriculum facts, specifications for design decisions, trackers for task status, GitHub for workflow state and guarded deployment records for production state. See the dated current-baseline appendices in the roadmap and curriculum/engineering trackers.
