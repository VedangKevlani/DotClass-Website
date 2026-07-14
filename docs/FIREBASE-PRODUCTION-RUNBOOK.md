# Firebase Hosting production runbook

This website is designed for Firebase Hosting on the no-cost Spark plan. Every
deployment and rollback is a manual operator action. Do not execute any command
in this runbook automatically.

## Spark and billing gate

Before every deployment:

1. Open the Firebase console for the intended project and manually confirm it is
   on the Spark plan.
2. Verify billing is not enabled and that no billing account is linked.
3. Confirm the project uses Firebase Hosting only. There are no billable services
   in this deployment; do not enable Cloud Functions, Cloud Run,
   Firestore, Storage, or extensions.
4. Review current Firebase Hosting Spark-plan storage and data-transfer quotas
   in the official Firebase pricing documentation.
5. Check recent Hosting usage in the Firebase console. Treat any quota warning
   as a stop condition: exceeding a Spark quota can suspend service rather than
   incur a charge.

Firebase quotas and product terms can change. Recheck the official limits
instead of relying on values copied into this repository.

## Pre-deployment checks

From a clean, reviewed revision:

1. Run `npm ci`.
2. Run `npm run lint`.
3. Run `npm run build`.
4. Confirm `dist/.vite/manifest.json` exists.
5. Confirm the complete uncompressed `dist` directory remains within the
   approved 2,000,000-byte budget.
6. Review `firebase.json` and confirm its only top-level service is `hosting`.
7. Confirm `.firebaserc` is absent and no project ID or credential is committed.

## Manual deployment

Authenticate interactively only from an authorized operator workstation. Select
the project explicitly after independently confirming its ID in the Firebase
console, then run manually:

`firebase deploy --only hosting --project <confirmed-id>`

After deployment, inspect the canonical domain over HTTPS, verify the security
headers, test each public route directly, and confirm the Firebase console still
shows the Spark plan with billing disabled.

## Manual rollback

If a release is unhealthy, stop further deployment attempts. In the Firebase
console, open Hosting release history, select the last known-good release, and
use its rollback action. Alternatively, check out the reviewed last known-good
revision, rebuild it, repeat every gate above, and deploy Hosting only with the
same explicit project selection.

After rollback, verify the canonical domain and public routes, document the
failed release locally, and recheck Spark usage before another deployment.

## Hosting and SEO limitations

This is a client-rendered single-page application. Its route metadata is
client-only SEO: crawlers that do not execute JavaScript initially receive the
default metadata from `index.html`.

Firebase Hosting rewrites unknown paths to the application shell. The client
renders a visible Not Found page with `noindex`, but Hosting returns HTTP 200;
this is an intentional soft-404 HTTP 200 limitation of the static SPA setup.
