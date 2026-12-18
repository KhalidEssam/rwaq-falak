# Rwaq Falak production operations

The [production workflow](../.github/workflows/production.yml) runs on pushes to `main` in `KhalidEssam/rwaq-falak`. It also supports **Run workflow** on `main` in [GitHub Actions](https://github.com/KhalidEssam/rwaq-falak/actions/workflows/production.yml). Tags and pull requests do not deploy. A new run waits for a deployment already in progress. A queued revision superseded by another push can be skipped. The workflow rechecks the remote head before publishing.

## GitHub configuration

Keep the GitHub environment named `production` restricted to the branch `main`. The workflow uses these environment settings.

| Name | Storage | Purpose |
| --- | --- | --- |
| `CLOUDFLARE_ACCOUNT_ID` | Variable | Cloudflare account that owns both Workers and the zone |
| `CLOUDFLARE_API_TOKEN` | Secret | Deployment credential available to the Wrangler deployment step |
| `NEXT_PUBLIC_COMPANY_CONTACT_EMAIL` | Optional variable | Set to `info@rwaq.app` after confirming receipt in the monitored inbox. Remove the variable to hide Contact. |

Create a dedicated [Cloudflare CI token](https://developers.cloudflare.com/workers/ci-cd/external-cicd/github-actions/) for the deployment account with Workers Scripts Edit, plus Zone Read and Workers Routes Edit limited to `rwaq.app`. Keep the credential in GitHub environment secrets. Keep all mail routing targets, local credentials and recovery information private. Changes to variables and secrets require a fresh workflow run.

## Checks and deployment

1. Verify the intended revision, review changes to the workflow and lockfile, and confirm the previous good versions of both Workers.
2. Push to `main`. The Ubuntu runner installs locked dependencies, checks lint and types, tests redirect logic, builds OpenNext, dry-runs both Workers and tests the site locally in Chrome.
3. The deployment step publishes the primary Worker and then the redirect Worker. Check both version IDs in the job logs. These are separate operations. If the second operation fails the site may already have changed.
4. The final step runs desktop and mobile tests against both public hosts. Check the [site](https://rwaq.app/), [www redirect](https://www.rwaq.app/products?from=www), [sitemap](https://rwaq.app/sitemap.xml) and the expected Contact state. A failed live test needs review even if the deployment itself succeeded.

## Contact

The routing rule matches only messages addressed to `info@rwaq.app`. Confirm receipt of a test sent from an unrelated sender before enabling the address. The site displays a mail link and copy button. Forwarding does not provide an outbound company mailbox. Keep product support separate.

To publish or withdraw Contact, change the optional variable and run the workflow on the latest `main`. With the variable set, the workflow requires a working Contact page, copy action, correct email link and four sitemap entries. With the variable absent, the checks require three sitemap entries, no Contact navigation and HTTP 404 at `/contact`.

## Recovery

Before retrying a failed run, check which versions are active. Restore the last verified version of each affected Worker if needed, then repeat public checks. Revert the faulty commit on `main` or push a reviewed correction before another deployment. Preserve the proxied records and three Worker routes. See the [launch report](handoffs/phase-04-production.md) for initial versions, the routing map and the manual release procedure.
