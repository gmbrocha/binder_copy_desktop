# UX repair and beta release plan

Scope: iPhone and macOS. Preserve private data, server authorization, immutable usage, saved art, and the approved loading animation. No paid generation is needed for verification.

## 1. Correct surprising behavior
- [x] Same-size selection is a no-op; incompatible art/layout changes require confirmation.
- [x] Keep Undo and Preview available; preserve generation entry points.
- [x] Preserve interpreted theme tags and make card-detail actions truthful.
- [x] Export exactly the saved artwork shown in a dedicated print preview.
- [x] Explicit surround generation, nonblocking progress, durable request recovery.

## 2. Recovery and feedback
- [x] Actionable authentication errors, visible cooldown/restoration, email recovery route.
- [x] Read account-bound drafts before bootstrap; retain drafts on offline sign-out.
- [x] Load Library independently of save failure; preserve conflicts and offer recovery.
- [x] Local loading indicators, retryable searches/artwork, distinguish errors from empty results.

## 3. Usability and platform completion
- [x] Context-specific search state, visible filters/clear controls and selected options.
- [x] Library search/sort and clearer page identity; save/cancel editing and discard confirmations.
- [x] Explain surround/grid and color/art modes; standardize terminology.
- [x] Account email, version/support, accurate export copy and allowance explanation.
- [x] Discoverable Letter print preview/export on both platforms, blank center and size guidance.
- [x] Accessible targets, focus, dynamic text layout and Mac Save/Undo shortcuts.

## 4. Verification and delivery
- [x] Regression tests, typechecks, docs/boundary checks on both clients.
- [ ] Native interaction suites and reviewed screenshots using synthetic data.
- [ ] Signed archives, package verification, Apple processing and internal TestFlight assignment.
- [ ] Record physical-device/VoiceOver/printer checks separately; never infer them from CI.

Status: source implementation and clean-install checks passed on both clients. Native validation and TestFlight delivery remain pending. The checkmarks above identify implemented changes, not physical-device acceptance.
