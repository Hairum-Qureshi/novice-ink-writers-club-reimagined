# Novice Ink Club — Reimagined

## Project Status

**Paused — December 24, 2026**

Development is intentionally on hold while I pursue another project. The archival reconstruction is already completed and deployed. This separate version aims to expand the original club website into a functioning creative writing and publishing platform.

## Progress at Pause

- [x] Established the initial role and legacy story permission rules.
- [x] Began implementing conditional edit/delete controls on story cards.
- [ ] Revisit legacy story authorization logic.
- [ ] Complete the story editing feature.
- [ ] Implement story deletion.
- [ ] Verify frontend controls and backend authorization.
- [ ] Complete administrative story management.

## When I Return

Resume working on the **edit story feature** before moving on to the editorial submission system.

### Immediate TODOs

- [ ] Finish implementing the story editing interface.
- [ ] Revise the authorization logic for editing and deleting legacy stories.
  - Some original published authors do not have associated user accounts.
  - An author's ability to modify their own legacy story should not depend on their staff role.
  - Legacy stories without an associated author account must remain protected.
  - Prevent administrators, moderators, and editors from modifying legacy stories belonging to other authors.
  - Ensure permissions are enforced on both the frontend and backend.
- [ ] Complete story deletion functionality.
- [ ] Add a Privacy Policy page (`/privacy`).
- [ ] Add a Terms of Service page (`/terms`).
- [ ] Implement rate limiting using `@nestjs/throttler`.
- [ ] Implement the updated Zod sign-up validation schema.
- [ ] Implement a scheduled job for cleaning up unverified accounts using `@nestjs/schedule`.

### Reference Repository

Refer to the original **Novice Ink Writer's Club (Archive)** repository when implementing these features, particularly its latest:

- Database schema and author relationships.
- Authentication implementation.
- Privacy Policy and Terms of Service pages.
- Rate-limiting configuration.
- Updated Zod validation schemas.
- Account cleanup service and scheduled jobs.
- Email verification templates.

The previously uploaded archive repository snapshot was inspected. It contains nullable story-author relationships and existing sign-up links to `/terms` and `/privacy`, but predates the completed rate limiting, updated sign-up validation, account cleanup job, and policy pages. Refer to the latest archive repository for those implementations.

## Authorization Policy

### Published Story Permissions

| Action                               | Editor | Moderator | Admin |
| ------------------------------------ | ------ | --------- | ----- |
| Edit regular stories                 | Yes    | Yes       | Yes   |
| Delete regular stories               | No     | Yes       | Yes   |
| Edit another author's legacy story   | No     | No        | No    |
| Delete another author's legacy story | No     | No        | No    |

### Legacy Story Protection

Legacy stories are historical contributions from the original Novice Ink Club website and must be protected from unauthorized modifications.

- Original authors may edit or delete their own legacy stories if their authorship is associated with an authenticated user account.
- Authorship permissions are independent of administrative roles.
- Administrators, moderators, and editors cannot override another author's legacy story protection.
- Stories without an associated author account must remain protected unless ownership is independently verified and assigned.
- Ownership must be determined using the authenticated user's ID, not their display name.
- The legacy status and ownership of a story must not be modifiable through ordinary story update endpoints.
- Frontend controls should communicate why a legacy story cannot be modified.
- All authorization rules must be independently enforced by the backend.

Editorial approval and publication permissions remain to be finalized.

## Security and Account Management

### Rate Limiting

- [ ] Configure `@nestjs/throttler`.
- [ ] Establish a global rate-limiting policy.
- [ ] Apply stricter limits to sensitive authentication endpoints.
- [ ] Rate-limit story submissions and file uploads.
- [ ] Configure trusted proxies appropriately for the deployment environment.
- [ ] Handle HTTP 429 responses on the frontend.

### Zod Validation

- [ ] Port the latest sign-up schema from the Archive repository.
- [ ] Validate first and last names.
- [ ] Trim unnecessary whitespace.
- [ ] Enforce name character limits.
- [ ] Restrict names to supported English and Spanish characters.
- [ ] Reject emojis, URLs, and other unsupported characters in names.
- [ ] Preserve email and password validation.
- [ ] Continue sharing validation schemas between the frontend and backend through `@repo/shared-types`.

### Unverified Account Cleanup

- [ ] Install and configure `@nestjs/schedule`.
- [ ] Register `ScheduleModule`.
- [ ] Create a dedicated account cleanup service.
- [ ] Implement an hourly cron job.
- [ ] Delete unverified accounts older than one hour.
- [ ] Ensure verified and legacy accounts are excluded from cleanup.
- [ ] Invalidate relevant cached user data after cleanup.
- [ ] Update verification emails to communicate the one-hour account verification window.
- [ ] Add logging for scheduled cleanup operations.

Scheduled maintenance tasks will use NestJS cron jobs rather than BullMQ.

### Privacy Policy and Terms of Service

- [ ] Reference the policies from the latest Archive repository.
- [ ] Adjust their content to reflect the functionality of Reimagined.
- [ ] Account for story submissions and document storage.
- [ ] Account for editorial review and modifications to submitted stories.
- [ ] Account for publication, moderation, and account deletion.
- [ ] Ensure both pages are accessible without authentication.
- [ ] Ensure existing sign-up links work correctly.

## Planned Editorial Workflow

1. A member submits a story through a submission form containing:
   - Story title.
   - Description.
   - Genre.
   - DOCX file.
2. Store submission metadata in PostgreSQL.
3. Store the original DOCX document in private object storage.
4. Display the submission in an editorial dashboard.
5. An editor or administrator opens the submission.
6. Parse the DOCX document and import its content into a rich-text editor.
7. Acquire an exclusive editing lease.
8. Allow the editor to revise, preview, and save the document.
9. Optionally generate a PDF of the edited story and email it to the club inbox for archival purposes.
10. Approve and publish the finalized story.

Determine whether approval and publication should be separate actions or a single operation.

## Proposed Architecture

| Responsibility | Technology |
| --- | --- |
| Backend | NestJS |
| Frontend | React, TypeScript, TailwindCSS |
| Validation | Zod |
| Database | PostgreSQL |
| ORM | Drizzle ORM |
| Caching and authentication | Redis |
| Document storage | S3-compatible object storage |
| DOCX parsing | Mammoth.js |
| Rich-text editing | Tiptap |
| Draft persistence | PostgreSQL JSONB |
| PDF generation | Puppeteer |
| Email delivery | Resend |
| Rate limiting | NestJS Throttler |
| Scheduled tasks | NestJS Schedule (`@nestjs/schedule`) |
| Concurrency control | PostgreSQL editing leases and optimistic locking |

React DOCX remains an alternative worth evaluating if Word-style formatting fidelity becomes important.

Mammoth.js and Tiptap are the preferred starting point because the final destination of submitted stories is the website rather than another Word document.

Library choices remain provisional until tested with representative documents.

## Document Processing

- [ ] Build a DOCX parsing proof of concept.
- [ ] Convert DOCX content into HTML using Mammoth.js.
- [ ] Sanitize imported HTML.
- [ ] Import sanitized HTML into Tiptap.
- [ ] Support common creative writing formatting.
  - Paragraphs.
  - Headings.
  - Bold.
  - Italics.
  - Underlining.
  - Quotations.
  - Text alignment.
  - Line breaks and spacing, particularly for poetry.
- [ ] Serialize edited content into structured JSON.
- [ ] Persist and restore edited document content.
- [ ] Preserve the original DOCX independently of the edited draft.
- [ ] Prevent subsequent editing sessions from overwriting saved drafts by reimporting the original document.

The goal is not to recreate Microsoft Word or Google Docs. The editor should provide the formatting and editing capabilities necessary for reviewing creative writing.

## Proposed Data Model

### Submissions Table

Create a separate `submissions` table rather than immediately inserting submitted stories into the published stories table.

Proposed fields:

- `id`
- `authorId`
- `title`
- `description`
- `genre`
- `originalDocumentKey`
- `draftContent`
- `status`
- `version`
- `lockedBy`
- `lockToken`
- `lockExpiresAt`
- `approvedBy`
- `approvedAt`
- `createdAt`
- `updatedAt`

### Submission Statuses

- `PENDING`
- `UNDER_REVIEW`
- `APPROVED`
- `REJECTED`
- `PUBLISHED`

The backend must enforce valid status transitions.

### Published Stories

Introduce a nullable and unique `submissionId` relationship to associate newly published stories with their originating submissions.

Legacy stories will not have an associated submission.

Publication should use a database transaction to:

1. Validate that the submission is eligible for publication.
2. Create the published story.
3. Update the submission status.
4. Prevent duplicate publication.

## Concurrency Control

Avoid implementing real-time collaborative editing.

Only one editing session should be permitted to modify a submission at a time. Other staff members may view the saved document in read-only mode.

### Exclusive Editing Leases

- [ ] Implement atomic lease acquisition using PostgreSQL.
- [ ] Generate a unique lock token for each editing session.
- [ ] Associate the lease with the editor's user ID.
- [ ] Start with a two-minute lease expiration.
- [ ] Implement a frontend heartbeat every 30 seconds.
- [ ] Renew leases only when the supplied lock token matches.
- [ ] Release leases when the editor finishes editing.
- [ ] Allow abandoned leases to expire automatically.
- [ ] Display the current editor to other staff members.
- [ ] Prevent unauthorized editing, approval, and publication.

Lease durations and heartbeat intervals may be adjusted after testing.

Expired leases can be treated as available during acquisition without requiring a separate cleanup job.

### Optimistic Concurrency Control

Introduce a `version` column to prevent stale editing sessions from overwriting newer revisions.

When saving a draft, the backend must atomically verify:

- The submission exists.
- The submission remains editable.
- The authenticated user owns the editing lease.
- The editing lease has not expired.
- The lock token is valid.
- The expected document version matches the current version.

Increment the version upon a successful update.

Return an HTTP 409 Conflict response when the document has changed or the editing lease is no longer valid. Preserve unsaved local changes so editors can recover their work.

Redis locks were considered, but PostgreSQL leases are preferred because lock validation and document updates can occur atomically within the same database.

Do not maintain an open database transaction throughout an editing session.

## PDF Generation and Email Delivery

- [ ] Generate HTML from the saved rich-text document.
- [ ] Create a dedicated PDF print stylesheet.
- [ ] Include story metadata and original author information.
- [ ] Generate a PDF using Puppeteer or an appropriate alternative.
- [ ] Evaluate PDF generation requirements in the deployment environment.
- [ ] Send the PDF as an attachment using Resend.
- [ ] Allow staff to optionally email the finalized story to the club inbox.
- [ ] Ensure email delivery failures do not prevent approval or publication.

PDF generation and email delivery will initially be handled as explicit application operations. BullMQ will not be used.

## Development Roadmap

### Phase 1 — Administrative Story Management

- [ ] Finish the story editing feature.
- [ ] Revise legacy story permissions.
- [ ] Implement story deletion.
- [ ] Implement role-based authorization.
- [ ] Complete administrative frontend controls.
- [ ] Test authorization rules.

### Phase 2 — Security and Account Management

- [ ] Add Privacy Policy and Terms of Service pages.
- [ ] Implement rate limiting.
- [ ] Port the updated Zod schema from the Archive repository.
- [ ] Implement the unverified account cleanup cron job.
- [ ] Update verification email templates.
- [ ] Test scheduled cleanup and authentication behavior.

### Phase 3 — Document Processing

- [ ] Build a DOCX-to-Tiptap proof of concept.
- [ ] Evaluate document formatting fidelity.
- [ ] Sanitize imported HTML.
- [ ] Implement rich-text content serialization.
- [ ] Test saved document rendering.

### Phase 4 — Submission Infrastructure

- [ ] Design the submissions database schema.
- [ ] Implement the story submission form.
- [ ] Validate uploaded DOCX files.
- [ ] Store original documents securely.
- [ ] Implement submission retrieval endpoints.
- [ ] Build the editorial dashboard.

### Phase 5 — Editorial System

- [ ] Implement the submission editing interface.
- [ ] Implement draft persistence.
- [ ] Implement exclusive editing leases.
- [ ] Implement lease heartbeats and expiration.
- [ ] Implement optimistic concurrency control.
- [ ] Implement read-only mode for other editors.
- [ ] Implement approval and rejection workflows.

### Phase 6 — Publishing and Archival Records

- [ ] Implement transactional story publication.
- [ ] Prevent duplicate publications.
- [ ] Generate PDFs from finalized story content.
- [ ] Implement optional PDF email delivery.
- [ ] Notify authors of editorial decisions.
- [ ] Test the complete submission-to-publication workflow.

## Deferred Features

The following features are intentionally outside the initial scope:

- Real-time collaborative document editing.
- CRDTs and operational transformations.
- Inline threaded editorial comments.
- Microsoft Word-style track changes.
- Advanced revision history.
- Side-by-side revision comparisons.
- Perfect DOCX formatting fidelity.
- Complex approval hierarchies.
- Custom role and permission management systems.

These features may be revisited after the core editorial workflow is complete.

## Project Principles

- Preserve the completed archival reconstruction as a separate project.
- Prioritize functionality and maintainability over unnecessary complexity.
- Use the project as an opportunity to learn unfamiliar backend engineering concepts.
- Protect the original club's historical content and legacy members.
- Build features incrementally.
- Avoid expanding the scope purely for the sake of technical complexity.
- Do not impose an unnecessary development deadline.
- Treat optional features as optional, not as requirements for completion.
