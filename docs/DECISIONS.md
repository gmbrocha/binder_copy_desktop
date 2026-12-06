# Decision record

## 2026-10-07 — three repositories

Owner chose to stay in the existing Codex project with separate local repos: binder_copy (iPhone), binder_copy_desktop (macOS), binder_copy_backend (shared service). This supersedes the handoff's illustrative monorepo structure. Keep one backend/API source of truth and compatible contracts. The owner subsequently configured all three remotes; see each README/current Git remote.

## 2026-10-07 — frozen reference and ongoing state

Retain the detailed handoff and freeze the PWA source as reference. Each repo uses AGENTS.md plus continually maintained CURRENT_STATE.md and a commit guard requiring staged state updates. No native/VPS completion is inferred from existing PWA verification.

## Future decisions

## 2026-10-08 - commercial specification accepted

Owner accepted Monetization & Paid Launch Specification v1.0 in Drive: https://docs.google.com/document/d/1Srtu90yHf4hpiJ4vmcQ6RVa2xApUq8eDy5uB-NvMBak . Backend docs/MONETIZATION_APPROVED_V1.md preserves the source revision. Plus is $3.99 monthly/$29.99 annual, with 10 backgrounds and 50 uncached theme lookups per entitlement month. Packs are 10/$2.99 and 30/$6.99, non-expiring. No launch count quotas, publishing, 100-pack or extra local-only persistence. Native prices remain localized StoreKit values. Validate replacement image model, costs, Apple lifecycle and finite operating budget before paid activation. This supersedes earlier provisional prices/quantities, not the application's 1.1.0 release version.

2026-10-07: macOS requires React Native 0.83.10 for react-native-macos 0.83.0, while Expo iPhone uses SDK 57 / RN 0.86.3. Keep runtime versions separate. Contracts and initial presentation/session sources are synchronized explicitly; no sibling imports at runtime. The initial presentation is only a vertical slice, with full parity still required.

Use the existing public repository's standard GitHub macos-26 runner for unsigned build proof before renting a Mac. Official cost and available runner labels: https://docs.github.com/en/actions/reference/runners/github-hosted-runners . Build artifacts/logs contain no provider keys or user data. A CI compile does not replace interactive/device QA.

Append dated context, decision, consequences and verification for consequential choices. Do not use this section as an undifferentiated transcript.

## 2026-10-08 - stabilization after first installation

Owner confirmed iPhone installation/use, deferred small UI refinements, and authorized a full code/documentation audit with fixes, commits and pushes in all three repos. Preserve the shipped design; fix correctness, recovery and maintenance defects. Distinguish code checkpoints from installed store builds.


## 2026-10-08 - frozen PWA visual authority

Owner explicitly asked to audit and faithfully mimic the frozen PWA on iPhone 13 Pro and macOS before further UI iteration. Use the current PWA code/screens, not obsolete chat decisions: phone Cards are two columns and picker three; locking lives in the contextual tray with a small locked badge; preview uses palette swatches. Preserve native account/permission boundaries. Automated workflow success alone is not visual parity; retain screenshot evidence and physical acceptance separately. See UI_PARITY.md.


## 2026-10-08 - 1.1.0 privileges and subscriptions

Owner authorized full account privileges and Apple subscriptions for the next 1.1.0 beta. Admins are only the owner and Sagar, bound to verified app identities; curator assignments are TBD. Account role and commercial entitlement are separate. New users are free by default. A paid subscription must never grant curation or administration. Apple verifies purchases; the backend owns account binding, expiration/revocation and usage reservations. TestFlight transactions are sandbox transactions, not revenue. Price and allowance await the owner's discussion; continue independent implementation without choosing them. Preserve the global image ledger and zero paid calls for free users. Commercial activation needs Apple's applicable agreements and review; no claim of real charging from TestFlight.


## 2026-10-08 - image model selection

Owner explicitly selected gpt-image-1-mini for generated backgrounds in 1.1.0. Preserve medium portrait quality, low input fidelity, one image and conservative reservations; do not silently substitute another model. Official rates were checked: text input $2/M, image input $2.50/M, image output $8/M. Round fractional micro-USD upward when settling. The new price policy expires November 8 for review; Apple's subscription work and the existing immutable global image ledger are unaffected. OpenAI currently schedules this model's shutdown for December 1, 2026. No paid call or live model deployment is implied by this source change.

## 2026-10-08 - light presets and free custom backgrounds

Owner requested substantially lighter presets and custom colors on the free tier. Keep existing palette IDs for saved-page compatibility, rename visible shades Mist/Ocean/Peach/Sage/Lilac and use pale tones. Add optional validated six-digit hex customColor to pages, with contrast-aware title text and identical preview/export resolution. Custom solid colors require no AI, credits or subscription. Selecting a preset clears the custom override; Undo restores it. Frozen PWA source remains unchanged.

## 2026-10-08 — medium page colors and measured overlays

Owner corrected the nearly-white presets to medium muted colors, and requested current dark/cream title and logo variants chosen by background contrast. Sample title and logo regions independently for generated/scenery pixels, resolve solid/custom colors immediately, reuse identical export logic, and keep free colors free. No recoloring of saved custom values or frozen PWA changes.

## 2026-10-08 — approved loading animation

Owner approved the separate cream-on-black Poké Ball mock for implementation in the next native build. Replace the visible Loading text with a 48-point silhouette turning clockwise every 1.4 seconds over the existing dimmed screen. Keep the 750ms reveal threshold and rendered-result completion timing. Native animation must stop offscreen/in the background and honor Reduce Motion; assistive technology retains Loading/busy semantics. This is deterministic UI animation, with no image generation, provider calls or model changes.

## 2026-10-08 — free unlisted release supersedes monetization

The owner considers the apps finished and requests free unlisted distribution to Sagar and known friends. Remove paid-tier/purchase UI and grant all admitted users generation features. Admin and curator permissions remain separate. Sagar alone has unlimited app-level API spending, bound to his verified issuer/subject; everyone else, including the owner, has USD $5 per calendar month (UTC), shared across devices and API features, with no rollover. Preserve reservations, unknown outcomes and historical cost ledgers. The owner handles explaining this to friends. Restrict admission to the known group; do not treat possession of an unlisted link as privileged authorization.

Replace the retiring image model with a supported, verified replacement and versioned rates. This supersedes the Mini-only and benchmark-backlog restriction. Legacy subscriptions/credits and the original $5/$52.17 ledgers remain historical; they must not constrain the new approved policy or be rewritten as fresh funds. The development budget remains separate.

Submit finished iPhone/macOS releases to App Review with unlisted intent, keep release manual pending Apple's unlisted decision, and submit Apple's unlisted request. After native availability is confirmed, archive and sunset the PWA, its Windows tunnel and PWA-only Cloudflare resources under F:/Desktop/m; preserve shared native API, authentication, email, DNS and user data. Apple review is external, not instant.


## 2026-10-08 local / October 9 UTC - reference images, in-app-only output and reviewer access

Owner describes BinderCopy as an independent, free collection visualization/management tool with reference images analogous to media-library thumbnails. Generated backgrounds are explicitly user-requested and are not sold. Add accurate attribution/non-affiliation information. Do not assert that another app or a general fair-use precedent guarantees this exact use, or that a license was provided.

Remove PNG/CSV export, file downloads, sharing and external save controls, while retaining private in-app pages/collection storage under the stated everything-stays-in-app purpose. Remove native service export routes; the frozen PWA is untouched pending retirement. Normal page preview and background generation remain. Owner approved standard password sign-in for a dedicated non-admin Apple review identity; existing email-code sign-in remains the default. No bypass token, hard-coded password or special staff grant. Review account receives the normal $5 monthly allowance.


## 2026-10-10 - accepted card-surround runner and native option

Owner approved the staged Michi surround direction and requested a durable runner plus an in-app option. Use one original center card and eight surrounding art panels, six staged expansion/repair calls, fixed geometry, protected compositing and rounded source corners. Add a separate Card surround option; preview/keep preserves page identity/name and supports Undo. Keep all existing generation modes, private storage, admission and monthly metering. No external export is restored. The latest request resumes this feature source work only; Apple review/release and PWA retirement keep their existing gates. Contract 0.2.5 and backend docs/CARD_SURROUND.md are authoritative. Production activation requires API-model cost/quality validation and native checks; built-in image-tool samples do not establish API parity.

## October 11, 2026 — art surround and cache beta

Owner resumed work to replace the card-colors starting workflow with “A card’s art (bg surround)” and deliver both TestFlight betas. The app starts the existing six-pass server runner from the chosen card, previews the result and keeps it with Undo. Restore the historical persistent artwork/vision image cache and warm card art; this explicitly supersedes the previous transient-reference requirement. Preserve account metering, private data boundaries and the loading animation. Existing App Review submissions/distribution and PWA retirement remain unchanged.

## October 11 — approved surround refinement release

Owner accepted the five-card results for now and requested implementation in both TestFlight apps. Ship the same generic analysis and seven-image pipeline; no per-card prompt branches. Recover known jobs without resubmitting, distinguish historical completed jobs from the current generator, preserve saved images and loading animation. Further duplication refinements stay local after delivery.


## October 11, 2026 — TestFlight-only continuation

Owner reports both submitted apps were rejected and explicitly chooses to keep both as TestFlight betas for now. App Store Connect shows iOS and macOS 1.1.0 Rejected, with 2.1.0 App Completeness visible on iOS. Do not conflate App Review rejection with independently verified disposition of the separate unlisted request. Do not appeal, resubmit, withdraw, release publicly or retire PWA infrastructure automatically. Build 14 remains the delivered internal beta. Further development follows explicit owner requests.

Owner requested a fresh invitation for Sagar. His prior team invitation was expired and no tester/user account was present in the API lookup. The release API key could not renew it; the signed-in Users and Access UI successfully displayed Invitation Resent. Same BinderCopy-only Marketing access; no provisioning or broader app access. Await acceptance, then add him to the existing internal TestFlight group.


## October 11, 2026 — owner generation exemption

Owner requests no app-level monthly spending cap for his own verified account. He was already an active founder admin; Collector is merely the fallback display name. Backend 7a68cc3 and the exact-identity operator setting now provide unlimited usage to the owner, while Sagar remains authorized for the same exemption after verified onboarding. Other members retain USD 5/person/UTC-month. Retain immutable costs/reservations and abnormal-price safety stops. No native rebuild or legal-link relocation requested.

## December 6 — UX repair and platform parity

The owner authorized the UX audit remediation and TestFlight delivery for iPhone and macOS, explicitly confirming Mac parity. Selecting a card does not start paid surround generation. Requests retain account-bound recovery IDs; closing a view does not cancel server processing. Surround layout edits require an explicit return to grid or confirmed resize. Saved surround PDFs are supported on both platforms, using a blank-center US Letter preview and the same 63 × 88 mm geometry. Existing server authorization, allowances and private-data boundaries are unchanged.
