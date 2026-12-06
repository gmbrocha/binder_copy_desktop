# UX repair release — December 6, 2026

Both iPhone and macOS **1.1.0 (16)** are available to the existing internal TestFlight group. Apple processing is VALID, internal state is IN_BETA_TESTING, release notes were verified, and earlier build associations were preserved. Verified at 2026-12-06T23:22:34.025Z.

## Findings addressed

| Area | Result on both platforms |
| --- | --- |
| Sign-in | Distinct invalid-email, network, service, rate-limit and expired-code feedback; bounded network waits, resend countdown, password alternative and saved-session restoration feedback. |
| Page size and artwork | Same-size selection does nothing; destructive layout/art changes require confirmation; Undo remains available, including when the page becomes empty. |
| Builder navigation | Preview remains accessible with a selected slot; generation entry points remain after manual placement; Place in page places the card. |
| Theme interpretation | Interpreted tags are preserved even when no free-text phrase remains. |
| Surround generation | Explicit start, nonblocking status, durable account/card-bound request identity and recovery. Closing/reopening does not start another generation request. Unknown retries reuse the saved request identity. |
| Surround editing | Grid-only operations require an explicit return to grid; changing/removing saved artwork is confirmed. |
| Art and color modes | Selecting a palette preserves saved artwork until the user explicitly switches modes; selections also have visible indicators. |
| Search and filters | Context-specific search, visible active filters/counts, wrapping and clear controls; empty results differ from failed requests and retries are available. |
| Draft recovery | Drafts load from authenticated identity before bootstrap; offline sign-out retains dirty drafts while clearing local authentication. |
| Library | Library remains accessible after save failure; search/sort and actual saved dates, clear page identity, rename save/cancel and discard safeguards. |
| Loading and images | Routine operations use local feedback; image/background failures can be retried. The approved loading animation is preserved. |
| Print | Export uses the exact kept surround displayed in the print preview. Both platforms export US Letter PDFs containing four border strips and no center-card image pixels, with optional cut lines and 100% print instructions. |
| Mac integration | Native PDF Save dialog, proportional preview, Save/Undo keyboard shortcuts outside text fields and blocked operations, focus restoration, and BinderCopy application name. |
| Settings and accessibility | Account email, app version/build, TestFlight support instructions, accurate allowance/export copy, larger targets, dynamic text layout and non-color selection indicators. |
| Dependencies | Compatible patches removed high/critical audit findings. Remaining moderate build-tool findings are documented in DEPENDENCY_REVIEW.md for a supported framework upgrade. |

## Build and native evidence

- iPhone: source `a455223f3c8b8ef52215fbefb9efb25d7ca30942`; [signed archive 47711571849](https://github.com/gmbrocha/binder_copy/actions/runs/47711571849); 40 regression tests, clean dependency installation, typecheck and client-boundary checks passed. Package SHA-256: `8b7576d1b4c0606e7e156c6c8bf556351165bdd22584941b6941042a45e24881`.
- macOS: source `6846e98ae0c75842d5c72867bbcf0d3b6ec61f74`; [signed archive 47713469863](https://github.com/gmbrocha/binder_copy_desktop/actions/runs/47713469863); 41 regression tests, clean dependency installation, typecheck and client-boundary checks passed. Package SHA-256: `8fdfab987825584207c5045e304d56b375ed977e0100a67c98b797c8d48a1240`.

- iPhone controls, photo/preview and parity suites passed in [47707464871](https://github.com/gmbrocha/binder_copy/actions/runs/47707464871). That overall run failed on the subsequent system-share selector; it is not recorded as an all-green run. Application runtime source is unchanged between that run and the release. The corrected targeted surround/export/restart flow passed in [47710399851](https://github.com/gmbrocha/binder_copy/actions/runs/47710399851).
- Mac workspace, photo/preview and contrast suites passed in [47707469151](https://github.com/gmbrocha/binder_copy_desktop/actions/runs/47707469151). That overall run failed on an ambiguous native Cancel selector. After fixing that selector and the preview dimensions, the targeted surround/Save-dialog cancellation/actual PDF save flow passed in [47711160604](https://github.com/gmbrocha/binder_copy_desktop/actions/runs/47711160604). The only subsequent native source change was CFBundleName, checked in the signed archive. [Universal compatibility 47711159840](https://github.com/gmbrocha/binder_copy_desktop/actions/runs/47711159840) passed.
- Screenshots were reviewed from native iPhone simulator and macOS runs. Actual PDFs from both native exporters were parsed, rendered with Poppler and visually reviewed: one 612 × 792 point page, four correctly oriented strips, blank center, and no center-card pixels in embedded image streams. Fixture requests confirmed exactly one generation POST across closing/reopening and export.
- Signed packages were checked for version/build/identity, valid distribution profile CMS and expiration, non-debug entitlements, expected release content and credential leakage. The Mac executable includes arm64 and x86_64. Apple accepted both packages.

## Scope and remaining acceptance

These are native CI/simulator and package results, not physical-device acceptance. VoiceOver, the largest accessibility text settings on physical devices, physical keyboard/gesture feel, and printed sleeve measurements remain owner acceptance checks. Print at Actual Size (100%) and measure before cutting.

The original reported sign-in incident's precise sequence and cause remain unconfirmed; delayed access without manually entering a code is not claimed to have a proven cause. The sign-in changes improve feedback and recovery, without changing authentication policy.

No backend runtime or API contract change was needed. Tests use synthetic fixtures and make no paid generation calls. Existing user working copies were preserved. This is internal TestFlight delivery, not public App Store release.

Apple accepted the iPhone upload with a nonblocking SDK warning about uploads starting April 2027. Schedule the supported SDK upgrade before that deadline. Remaining moderate dependency advisories are a documented maintenance item, not a zero-vulnerability claim.
