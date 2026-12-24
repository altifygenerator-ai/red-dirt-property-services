# Red Dirt / Lyn & Lili's shared Office schedule

Prepared December 24, 2026. The existing protected Office at `/office` remains the single workspace. No new paid provider or Google Calendar sync is needed.

- Schedule opens first. Shared week/month views, job date selection, a daily agenda, business filters, orange Red Dirt and teal Lyn & Lili's.
- Set start and optional end time, or a date-only/multi-day block. Dates use Central Time. Job status, customer/contact, address, private notes and optional quoted price are separate from the invoice ledger.
- Schedule directly from a lead or estimate/invoice, or enter a manual job. Opening a linked invoice doesn't change its payment or approval status. No automatic customer communications or charges.
- Overlaps are shown as a warning at save rather than a hard block because the two businesses can use separate crews. Unsaved changes are not proof of a scheduled job; successful save returns the persisted row. Cancelled records are retained and hidden by default.
- Existing Red Dirt account controls both businesses. The authorized Lyn & Lili's company email may create its own confirmed login using the existing CAPTCHA and email-verification flow. That login manages only Lyn documents, inquiries and appointments; it can see Red Dirt's sanitized date/time occupied blocks, not customer details, pricing, addresses or invoice records.
- No passwords are seeded, transmitted, or stored in the repo. The authorized Lyn account must complete its own email confirmation. If the shared Supabase auth configuration redirects to an unrelated allowed site after confirmation, return to `/office` for sign-in.

## Release order

1. Verify branch TypeScript/build, pure date/overlap tests and role-scoped browser fixtures.
2. Review additive migration `20261224060000_office_calendar_and_lyn_access.sql` on the exact existing Office project (`cuobtsfjppfvofqdihuo`), not another tenant. It adds two tables and Lyn-only document policies, retains existing Red Dirt policies and doesn't rewrite existing documents. It prevents owner/business changes on existing rows. A private trigger maintains a sanitized busy-time projection.
3. Verify anonymous access is denied, unrelated authenticated users cannot read any Office schedule, the owner can read both businesses, Lyn can read/update its own rows and cannot read or change Red Dirt details, and busy projection is read-only. Use rollback-only synthetic probes, not live customer sends or records. Verify existing document counts remain unchanged.
4. Deploy tested application only after migration is available; confirm both account choices and owner Office access, then have Lyn activate the separate account and verify real sign-in. Seed the two confirmed Red Dirt jobs only after checking for existing records, without claiming an invoice is sent or paid. Never invent a timeslot.
5. If the release must be rolled back, restore the previous app deploy; leave additive data intact until exported and reviewed. If Lyn needs access disabled, revoke its Office-scoped policies/rules and sessions; do not delete documents or customer jobs. Avoid dropping the schedule table after appointments exist.

This is an internal release checklist, not authorization to send communications.
