# GitHub App Release Publishing Setup

**Purpose:** Optional credentials for the GuitarLab Control Panel to create draft curriculum pull requests from validated CMS candidates.

This integration uses a GitHub App, not a personal access token and not a user's Better Auth GitHub OAuth token. It is scoped to the existing repository and creates draft pull requests only.

## 1. Create the GitHub App

In GitHub, open **Settings → Developer settings → GitHub Apps → New GitHub App**.

Use:
- Name: `GuitarLab Curriculum Release Publisher`
- Homepage URL: `https://github.com/leenusdarnal/guitarlab`
- Webhook: inactive (the current integration does not require webhooks)
- Repository permissions:
  - **Contents:** Read and write
  - **Pull requests:** Read and write
  - **Metadata:** Read-only (automatically granted)
- Subscribe to no events.
- Install only on the `leenusdarnal/guitarlab` repository.

Do not grant administration, Actions, deployments, secrets, checks, issues, or organization permissions.

## 2. Generate the key

Generate one private key from the GitHub App settings and store it securely. The Worker adapter expects an unencrypted PKCS#8 PEM key. If GitHub's downloaded key is in PKCS#1 format, convert it locally:

```sh
openssl pkcs8 -topk8 -inform PEM -outform PEM -nocrypt \
  -in github-app-private-key.pem \
  -out github-app-private-key-pkcs8.pem
```

Never commit either private-key file. Do not paste it into chat, an issue, a PR, or a source file.

Record the App ID from the App settings and the installation ID from the repository installation details.

## 3. Configure the existing Worker only after authorization

The optional environment bindings are:
- `GITHUB_APP_ID`
- `GITHUB_APP_INSTALLATION_ID`
- `GITHUB_APP_PRIVATE_KEY` (complete PKCS#8 PEM)

For local development, put these values in the ignored local `.dev.vars` file. Do not add values to `wrangler.jsonc`, `wrangler.production.jsonc`, source code or GitHub Actions workflow files.

Production configuration is deliberately not changed by this feature. The production Control Panel CMS database is not provisioned or bound. Do not add production secrets, create the production CMS D1 database, apply remote CMS migrations or deploy this workflow until those operations are separately authorized by the project owner.

## 4. Runtime safeguards

When configured, the Worker:
1. Signs a short-lived RS256 GitHub App JWT.
2. Exchanges it for a short-lived installation token.
3. Reads the current `main` branch and all eight canonical curriculum files.
4. Verifies the release ID and canonical base-file SHA-256 against the immutable candidate.
5. Rechecks that every source revision remains current and approved, and that the publisher is neither author nor approving reviewer.
6. Writes the allowlisted files into one Git tree and one commit on a deterministic candidate branch.
7. Creates a draft pull request and records the result in the CMS publication state and append-only audit log.

The adapter never merges a pull request, writes to `main`, sets a publication timestamp, changes the production Worker, or deploys learner-facing content. GitHub CI and human review are required before merge. After a human merge, an authorized Release Manager can reconcile the proposal: the adapter checks the PR merge identity, exact candidate branch/head commit, reachability from current `main`, and all eight canonical curriculum JSON files at the merge commit. It records an append-only verification and audit event only when every check passes. This does not stamp `publishedAt` or deploy. Production deployment remains the existing guarded manual workflow.

## 5. Recovery

The CMS publication state uses a lease to prevent concurrent attempts. If a request fails after creating the candidate branch, a retry verifies the branch commit marker and every candidate file before reusing it. A branch with a mismatched marker or content is never overwritten. A failed attempt is retained with its error and can be retried after the lease is released.

If the candidate's source revisions are no longer approved/current or the canonical curriculum on `main` changed, the operation fails closed; prepare and review a new candidate instead.
