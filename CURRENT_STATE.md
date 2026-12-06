# Current state: BinderCopy macOS

## Objective
Complete the December UX audit fixes on both native clients and deliver verified TestFlight builds. App Store submission and backend policy changes are outside this task.

## Verified state
Source started from current remote main in an isolated worktree. Existing original working copies remain untouched. Initial regressions passed (37 iPhone / 38 Mac), including artwork-preserving resize, theme tags, durable request identity, auth feedback and offline sign-out. Both typechecks passed after correcting selected-color JSX. Contract/domain hashes remain unchanged.

## Active work
Final Mac print preview/save validation passed at fdaeabb in run 47711160604. General native workspace, photo/preview and contrast suites passed in 47707469151. Actual native PDF was rendered and checked: Letter size, four correctly oriented border strips, blank center, no center-card pixels. The proportional preview screenshot is correct. CFBundleName is corrected to BinderCopy (XML checked) and will be verified in the signed archive; application runtime is unchanged from the passing print test. iPhone 1.1.0 (16) is already available internally. Dependency patches removed high/critical findings; remaining moderate build-tool advisories are documented in docs/DEPENDENCY_REVIEW.md.

## Blockers
No new native build or TestFlight availability has been established. Physical-device VoiceOver/larger-text and actual printer measurements remain separate acceptance checks.

## Next actions
Create signed universal Mac build 16, verify its package and displayed bundle name, upload and confirm internal TestFlight availability. Finish shared completion records.

## Verification
Source tests now pass: iPhone 40, Mac 41. Clean npm ci, typecheck, all tests (37 iPhone / 38 Mac), documentation and client-boundary checks passed after the dependency refresh. Synthetic print geometry excludes the center image from exported streams. No paid generation or live user content is used in tests.

## Last checkpoint
December 6 implementation checkpoint. First native iPhone surround run exposed a disabled-start race: the view mounted while card selection was still settling and never retried its initial recovery check. The effect now waits for that operation to finish. iPhone native controls and photo/share suites passed; parity capture was blocked by a test YAML escape, now fixed. Mac native compilation passed. The second iPhone run passed controls/photo/share; its parity script scrolled away from the Ocean control. The first Mac interaction evidence reached photo preview but still looked for the former Missing list label. Both test defects are corrected. Mac workspace, photo/preview and overlay suites passed on the current runtime. Surround recovery and the native Save panel worked; an ambiguous Cancel selector matched both the panel and Touch Bar. The corrected test scopes the panel and verifies saving a real PDF. Screenshot review also caught a macOS percentage/aspectRatio sizing issue in the Letter preview; explicit bounded dimensions correct it. Targeted native print validation is pending. Auth resend ticking also stops after sign-in to avoid idle workspace rerenders.
