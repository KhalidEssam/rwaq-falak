# Rwaq Falak content studio

Open [the studio](https://rwaq.app/admin) and use the registered administrator email. Enter the six-digit code on the same page. The first successful code verifies the address. There is no public registration flow. Sign out when done.

## Publishing

- Enter a title and plain text, then choose **Save draft**. Review the saved copy before publishing.
- **Publish to /updates** copies the draft to the [public feed](https://rwaq.app/updates). The feed returns 404 until the first publication. It is separate from the existing navigation.
- **Save draft** on a live entry preserves the previous public copy. **Publish changes** replaces it. **Unpublish** removes the public copy and retains the last saved draft.
- Copy unsaved changes before reloading after a revision conflict. This first version has no autosave, rich text, deletion or version history.

## Runtime configuration

The production Worker receives four private secrets via Wrangler. Never commit their values, expose them through NEXT_PUBLIC variables, or include them in build logs.

| Secret | Value |
| --- | --- |
| CMS_DATABASE_URL | Connection URL for the limited `rwaq_cms_app` login |
| NEON_AUTH_BASE_URL | Managed Better Auth URL for the same branch, ending in /auth |
| CMS_ADMIN_EMAIL | Lowercase approved email |
| CMS_ADMIN_USER_ID | Corresponding immutable Neon Auth user ID |

Use a separate test project for local work. Set only test secrets in ignored `.env.local` for Next development or `.dev.vars` for local Wrangler. The public site builds without credentials. Missing configuration closes the editor and hides the feed.

## Provisioning a clean environment

1. Create a Neon Postgres project with Managed Better Auth. Trust https://rwaq.app for the production branch. Disable localhost and unused social providers. Enable email OTP and require verification, disable registration, and revoke sessions on password reset. Register the intended user in Neon Auth without assigning provider admin rights.
2. As the database owner, create a restricted `rwaq_cms_app` login with a generated password and no role memberships or elevated privileges. Apply [the initial migration](../db/001-cms.sql) once. Retain owner credentials outside the application. The runtime role needs only schema usage and select, insert and update on the posts table.
3. Load secrets into the site Worker using `wrangler secret bulk` with JSON on stdin. GitHub Actions builds without access to these values. The redirect Worker does not require them.
4. Check the signed-out page, verify an untrusted origin returns 403 and a signed-out save returns 401. On a test project, check draft isolation, publishing, conflicting revisions, withdrawal and sign-out. Run the live HTTP suite after deployment.
5. The site calls the [Neon email OTP endpoints](https://neon.com/docs/auth/guides/plugins/email-otp) server-side. It passes only the signed session cookie to the provider and checks the verified identity on each editor request. The browser cookie is secure, HTTP-only and limited to eight hours. To revoke access, invalidate the user's sessions in Neon Auth. When replacing the administrator, update both identity secrets together.
6. Monitor code delivery and configure dedicated SMTP before relying on email for regular production access. See the [Neon production checklist](https://neon.com/docs/auth/production-checklist).
