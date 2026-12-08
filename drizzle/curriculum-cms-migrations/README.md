# Curriculum CMS database migrations

This directory belongs only to the dedicated `CURRICULUM_CMS_DB` D1 database. Never apply it to `AUTH_DB`, `INSTRUCTOR_REVIEW_DB`, or the learner-domain database.

The default Wrangler configuration contains a zero-ID local-only binding for development and CI. The production Wrangler configuration intentionally has no CMS binding. Do not create, bind, or migrate a production database without separate explicit approval.

Published curriculum remains canonical in `content/curriculum/`. This database stores editorial drafts, immutable revision snapshots, role-change events, workflow events, and administrative audit events. It is not a learner-facing content source.

Apply locally with `npm run db:curriculum-cms:migrate:local` and verify constraints with `npm run db:curriculum-cms:test:local`.
