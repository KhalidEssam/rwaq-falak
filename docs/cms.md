# Rwaq Falak content studio

Open [the studio](https://rwaq.app/admin) and use the registered administrator email. Enter the six-digit code on the same page. The first successful code verifies the address. There is no public registration flow. Sign out when done.

See the [release phases](studio-roadmap.md) for scope and follow-up work.

## Publishing

### Arrange portfolio projects

1. Choose **Portfolio → [Reorder projects](https://rwaq.app/admin?view=order)**. Drag a row to the desired position or use its up and down buttons.
2. Select **Feature** on one project to pin it to the first position. It spans the full gallery width on larger screens. Select **Featured** again to unpin it and keep it first, or feature another project.
3. Choose **Save order** to update the public gallery. **Discard changes** restores the saved arrangement. If another tab has saved an order or added a project, reload before trying again.

New projects start at the bottom. Editing, unpublishing and republishing preserve their places. Drafts can reserve a position but stay private, even when featured. The layout is separate from article history.

### Edit and publish

- Use **Create** or the sidebar to start a company update, a blog article or a portfolio project. Search existing work by title, URL slug or publication status.
- Choose the URL slug carefully. It is fixed after first save. Use lowercase English letters, digits and hyphens. Fill in the summary, format the body, and add any images. Project entries also accept a role and a live HTTPS URL.
- **Preview** shows your current edits. **Save draft** stores them privately. **Publish** puts the latest editor contents on the website. New entries must be saved before the first publication. Work is saved manually.
- **Preview saved portfolio** opens the most recently saved version of one project in the website layout. Use **Case study** to review its screenshots and story. This link requires an administrator session. Navigate images with the arrows and press Escape to exit the enlarged view.
- [Portfolio](https://rwaq.app/portfolio) stays in the main navigation and links to Products when no projects are published. Products also links to the gallery when projects are live. [Updates](https://rwaq.app/updates) returns 404 when empty. Company links to published articles and updates.
- **Blogs** opens the [English index](https://rwaq.app/blog). The [Arabic index](https://rwaq.app/blog/ar) groups articles ending in `-ar` and displays them right to left. Both indexes show the most recently published article first.
- Save each translation as a separate article. For example, use `checkout-in-egypt` for English and `checkout-in-egypt-ar` for Arabic. The slug `ar` is reserved. Set a summary, SEO title, description and first image for each edition. The website links the translations and adds alternate language metadata when both are published and visible to search engines. Hiding an article from search also hides it from blog listings, but anyone with its URL can still open it.
- **Save draft** on a published entry keeps the previous live snapshot. **Unpublish** removes it and retains the last saved draft. **Revision history** offers the latest 100 revision events for that entry. Restoring creates a new private draft. The global history lists the latest 100 events across entries.
- The search panel overrides the title and description. The first image becomes the share image. Excluding an entry from search removes its detail URL from the sitemap and marks that page noindex. It remains public and appears in its collection. Use drafts for private material.
- **Media** accepts JPG, PNG and WebP up to 12 MB. The browser converts each upload to a still WebP up to 768 KiB and 1800 pixels on the longest edge. Supply useful alt text. Select up to eight images in the desired order. The first is the cover, which is required for a published portfolio project.
- Images live in Neon. Anonymous image requests require at least one current publication referencing the image. Removing a reference preserves the original for reuse and revision recovery. There is no permanent deletion tool in this version. Review database storage as the library grows.
- To verify locally, use a schema-only disposable Neon branch. Supply its limited database URL as STUDIO_TEST_DATABASE_URL and set STUDIO_DISPOSABLE_DB=yes. Run `node tests/studio/smoke.mjs` with Chrome installed and ports 3824 and 3825 free. The script runs a local sign-in stub, uploads a test image, and publishes and withdraws entries in that branch. Test data remains in the disposable branch until it expires.

## Runtime configuration

### Portfolio order

Apply [004](../db/004-portfolio-layout.sql) once as owner in one transaction after migrations 001 through 003, before deploying the ordering controls. This seeds the current public order with no featured project. For a disposable schema-only branch created **after** this migration, initialize its empty layout before running the studio test with `INSERT INTO cms.portfolio_layout(projects) VALUES ('{}') ON CONFLICT DO NOTHING;`.

### Portfolio demos

Apply [003](../db/003-project-demos.sql) once as the owner after the studio migration. Each silent, fast-start H.264 MP4 is limited to 2 MiB. Attach a clip through the database by storing the video against its project and assigning its UUID to the draft’s `demo` field in the same transaction. Increment the revision and set the event to `save`. The editor preserves this field across saves. The video is available to visitors only when the published snapshot references the matching clip. Restoring an earlier version also restores its clip selection.

The player waits for hover, keyboard focus or manual play before requesting media. It resets after one play, on pointer exit or Escape. The orbit can be paused with its button. Reduced motion disables automatic video playback and orbital animation.

### Secrets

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
2. As the database owner, create a restricted `rwaq_cms_app` login with a generated password and no role memberships or elevated privileges. Apply [001](../db/001-cms.sql), then [002](../db/002-studio.sql) once each as owner. Use one transaction per migration. Retain owner credentials outside the application. The runtime role can read and write posts, read history and add and reuse media. A database trigger records history.
3. Load secrets into the site Worker using `wrangler secret bulk` with JSON on stdin. GitHub Actions builds without access to these values. The redirect Worker does not require them.
4. Check the signed-out page, verify an untrusted origin returns 403 and a signed-out save returns 401. On a test project, check draft isolation, publishing, conflicting revisions, withdrawal and sign-out. Run the live HTTP suite after deployment.
5. The site calls the [Neon email OTP endpoints](https://neon.com/docs/auth/guides/plugins/email-otp) server-side. It passes only the signed session cookie to the provider and checks the verified identity on each editor request. The browser cookie is secure, HTTP-only and limited to eight hours. To revoke access, invalidate the user's sessions in Neon Auth. When replacing the administrator, update both identity secrets together.
6. Monitor code delivery and configure dedicated SMTP before relying on email for regular production access. See the [Neon production checklist](https://neon.com/docs/auth/production-checklist).
