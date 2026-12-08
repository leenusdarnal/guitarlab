# Curriculum CMS database migrations

This directory belongs only to the dedicated `CURRICULUM_CMS_DB` D1 database. Never apply it to `AUTH_DB`, `INSTRUCTOR_REVIEW_DB`, or the learner-domain database.

The default Wrangler configuration contains a zero-ID local-only binding for development and CI. The production Wrangler configuration intentionally has no CMS binding. Do not create, bind, or migrate a production database without separate explicit approval.

Published curriculum remains canonical in `content/curriculum/`. This database stores editorial drafts, immutable revision snapshots, role-change events, workflow events, administrative audit events, and immutable validated release-candidate bundles. Candidate preparation does not publish learner-facing content or modify the canonical Git curriculum.

Apply locally with `npm run db:curriculum-cms:migrate:local` and verify constraints with `npm run db:curriculum-cms:test:local`.

Migration `0002_curriculum_cms_role_request_ids.sql` adds a nullable idempotency key to role events and a unique partial index. Migration `0003_curriculum_cms_release_candidates.sql` stores gzip-compressed complete validated candidate bundles and source revision IDs behind append-only database triggers. The bundle is decompressed and its canonical SHA-256 is verified on download. Migration `0004_curriculum_cms_publications.sql` adds a guarded, retryable publication state machine for creating a draft GitHub pull request. Publication state is retained and cannot be deleted; privileged attempts are also recorded in the append-only CMS audit log. Existing historical candidate rows remain unchanged; only schema-version 2 candidates with a matching canonical base fingerprint are eligible for GitHub proposals.

Migration `0005_curriculum_cms_verified_publications.sql` adds a separate append-only verification record after a human merges a proposal. The reconciliation action verifies the PR identity, exact head commit, main-branch ancestry and all eight canonical JSON files at the GitHub merge commit before recording the result. It does not write to Git, modify the release manifest, set `publishedAt`, provision production storage or deploy.
