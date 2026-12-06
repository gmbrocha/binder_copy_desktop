# Current state: BinderCopy macOS

## Objective
Completed the December UX audit repairs and verified internal TestFlight delivery for iPhone and macOS. Both platforms serve version 1.1.0 (16).

## Verified state
macOS signed archive 47713469863 passed at source 6846e98ae0c75842d5c72867bbcf0d3b6ec61f74. Package identity/version, distribution signing profile, entitlements and release content were verified. Apple processing is VALID, beta state is IN_BETA_TESTING, and membership in the existing internal group is confirmed. Release notes were verified; older builds remain associated. Availability checked 2026-12-06T23:22:34.025Z.

## Active work
No implementation or release work remains for this UX delivery. See docs/UX_RELEASE_2026-12-06.md for issue closure and exact native evidence. Original working copies are untouched, and shared contract/domain hashes are unchanged. No backend runtime deployment was required.

## Blockers
No internal TestFlight release blocker. Physical-device VoiceOver/largest-text acceptance and actual printed measurements are not performed by CI. The original sign-in incident's exact sequence remains unconfirmed. Moderate build-tool dependency advisories and the future Apple SDK deadline are recorded maintenance items.

## Next actions
Use TestFlight 1.1.0 (16) on both devices. Collect physical acceptance feedback, measure a 100% scale print before cutting, and revisit the original sign-in sequence when available. No public App Store submission or infrastructure retirement is scheduled by this task.

## Verification
Clean install, typecheck, 41 regression tests, documentation and client-boundary checks passed. Native workspace/photo/preview checks and targeted surround recovery/export checks passed, with per-suite provenance in the release record. Both exported PDFs were parsed, rendered and visually reviewed. Tests used synthetic fixtures and no paid generation. The Mac archive includes both Apple Silicon and Intel architectures.

## Last checkpoint
December 6: both version 1.1.0 (16) builds are available to the existing internal TestFlight group. Final documentation records completed work, signed-package evidence, native test limitations and remaining physical acceptance separately. This checkpoint changes documentation only; release binaries retain the source identities above.
