# ISSUES

Entries record unresolved work. Closed non-recurring entries are in [the archive](ISSUES-ARCHIVE.md).

The October 1, 2026 review notes identify current work. Earlier dated notes preserve historical evidence.
Use the current service contract in `MOBILE-READINESS.md` and the operation record in `STORE-READINESS.md`.

Read `AGENTS.md`, `.mprlab/POLICY.md`, `.mprlab/issues-md-format.md`, and relevant stack guides before implementing changes.

Format: `- [ ] [B042] (P1) {I007} Title`

## BugFixes

- [-] [B062] (P1) Let a release replace an earlier unreleased App Store version
  Goal:
  A new release reaches App Review and the website when App Store Connect holds an earlier unreleased version.

  Evidence:
  On December 25, 2026, the v1.0.18 publication submitted the Android build and uploaded iOS build `1798243509`.
  The review submission stopped with `app Store Connect version has a conflicting attached build`.
  FWD reported `mutation_status: not_started`. The website publication did not start.
  The website reported v1.0.13, and the public App Store version was 1.0.13.
  The FWD v9.3.61 source shows that this error requires a selected App Store version with a different attached build.
  An unsent earlier draft is the probable cause. App Store Connect was not examined.
  The releases v1.0.14 through v1.0.18 have no `mprlab-publication.json` completion record.

  Requirements:
  - Declare `app_review.replace_earlier_queued_submission: true` for the iOS App Store delivery.
  - Describe the changes since public version 1.0.13 in the What's New text.
  - Keep the `after_approval` release type.

  Consequence:
  A later release can cancel the review of an earlier App Store version. Apple then starts the new review from the beginning.

  Remaining:
  Publish a new release after merge. Verify its App Review submission, completion record, and public website marker.

- [x] [B061] (P1) Restore the game after mobile WebView process termination
  Goal:
  Recover the blank game while the native Feedback entry remains usable.

  Requirements:
  - Use one recovery command to recreate the packaged game after iOS content process termination or Android renderer loss.
  - Preserve the game during ordinary Feedback visits.
  - Keep the Feedback modal usable when the game process terminates behind it.
  - A terminated game restarts at allergen selection because its session memory is lost.

  Validation:
  On November 19, 2026, the iOS 27 iPhone 18 Pro simulator displayed the initial game.
  Terminating its WebKit content processes reproduced the cream blank screen with Feedback visible.
  Maestro opened Feedback and returned successfully; allergen selection remained absent.
  The new `make test-mobile` regression failed because the termination callback was missing.
  `make test-mobile` passed the revised native entry-point regression, offline phone/tablet rounds, audio lifecycle, and Feedback flows.
  `make mobile-ios` built the simulator app successfully.
  Maestro on the rebuilt iOS 27 iPhone 18 Pro simulator verified recovery after content process termination,
  a playable round after recovery, preservation of the result during ordinary Feedback return,
  and termination behind Feedback followed by return to a playable game.
  Independent architect review found no actionable correctness findings.
  The original screenshot cannot establish why its content process stopped.
  Before the shared-handler extension, `make ci` passed source, browser, layout, menu, Feedback layout, and installed security probes,
  then failed at `test-dependency-audit`: the existing deepmerge review expired on November 12, 2026.
  The task did not change the dependency review policy. Evidence is in `artifacts/b061/ci.log`.
  The shared-handler regression first failed on the missing Android callback.
  The revised `make test-mobile` passed iOS termination, Android crash, and Android system-kill scenarios,
  each with Feedback open and closed, plus normal Feedback return and packaged offline game rounds.
  Both platform callbacks invoke `handleGameProcessTermination` in the native composition root.
  Android emits its renderer-loss callback on API 26 and later.
  The Android native build initially selected Java 27 and failed with unsupported class file version 71.
  `JAVA_HOME="$(/usr/libexec/java_home -v 17)" make mobile-android` passed with the documented JDK 17.
  `make check` passed syntax validation for 115 JavaScript and JSON files and whitespace checks.
  Android termination coverage invokes the real App entry point with controlled native events;
  it does not claim Android emulator process-termination execution.
  This source fix requires new native releases to reach installed apps.

  On December 25, 2026, registry `deepmerge 4.3.1` replaced the vendored package, and the expiring review was removed.
  GitHub had withdrawn GHSA-gcqx-w48m-w2h4 on November 16, 2026.
  `make test-mobile`, `make test-dependency-audit`, and `make mobile-audit` passed on `master` at 4f9ef83.
  Full CI was not run for this closure. `POLICY.md` does not make it a closure condition.

- [x] [B060] (P2) Add playful audio and navigation icons
  Goal:
  Make audio state and navigation destinations visible through icons.

  Requirements:
  - Replace the Mute text with a speaker icon in the game style.
  - Cross out the speaker when audio is muted.
  - Keep accessible audio labels and the pressed state.
  - Put the wheel icon before Game and a menu icon before Menu.
  - Keep one navigation button and preserve game progress.

  Validation:
  The initial game test found no destination icon.
  The revised game tests passed icon changes, audio state, labels, and game navigation.
  All 80 general layout cases passed with equal header button heights.
  Final `make ci` passed on November 8, 2026.

- [x] [B059] (P1) Show ingredient icons and readable menu stories
  Goal:
  Keep menu stories readable and show food icons in ingredient filters.

  Requirements:
  - Use the existing ingredient icon data for filter options and dish ingredients.
  - Keep the food icon visible when a filter is selected.
  - Give each story the full row width through 1100 pixels.
  - Preserve the four-column table above 1100 pixels.
  - Keep all story text visible without horizontal scroll.
  - Preserve ingredient filters, cuisine filters, clear actions, and game navigation.
  - Verify the website and mobile package in Chromium and WebKit.

  Validation:
  The initial integration test found an invisible ingredient filter control on the phone layout.
  A second regression test found clipped desktop filters after an empty result.
  The corrected menu preserves dropdown access with complete and empty results.

  All 56 menu cases passed with two fonts at seven widths from 320 to 1440 pixels.
  The cases cover both browser engines, the website, and the generated mobile package.
  The tests verify full stories, food icons, combined filters, empty results, clear actions, keyboard closure, and layout changes.
  `make mobile-package` and final `make ci` passed on November 8, 2026.
  Production deployment and native shell execution remain separate operations.

- [x] [B058] (P2) Keep the animated allergen title inside the card
  Goal:
  Keep the allergen title inside the selection card during its animation.

  Requirements:
  - Keep the left edge fixed while the title expands.
  - Preserve the blink, scale, and selection controls.
  - Keep the text inside the card and viewport.
  - Prevent horizontal scroll during the animation.
  - Verify the website and mobile package in Chromium and WebKit.

  Validation:
  The initial browser test moved the title left edge from 15 pixels to -2.4 pixels.
  The test measures nine animation positions with both fonts at phone, tablet, and desktop sizes.

  All 80 layout cases passed in Chromium and WebKit for the website and generated mobile package.
  The mobile package contains only the two CSS changes.
  `make mobile-package` and final `make ci` passed on November 8, 2026.
  Browser inspection confirmed a fixed left edge during expansion.
  Native shell execution and production deployment remain separate operations.

- [x] [B057] (P1) Use Gateway v9 lifecycle commands
  Goal:
  Restore the repository lifecycle targets with Gateway v9.

  Requirements:
  - Use release, publish, and deploy as the public Gateway command names.
  - Keep the explicit application root and executable override.
  - Verify the targets through Make without production effects.

  Validation:
  The installed Gateway v9.0.0 rejected app-deploy as an unknown command.
  The initial integration test reported app-release where release was required.
  The test passed after the Make targets used the public command names.
  Gateway v9 accepted all three commands with the application root and help flag.

  The focused tests and `make ci` passed on November 7, 2026.
  Independent review found no further defects.

- [x] [B056] (P1) Align Expo patch dependencies
  Goal:
  Restore the full CI after the Expo compatibility check reports newer patch versions.

  Requirements:
  - Keep Expo SDK 57 and the selected React Native version.
  - Align dependencies through the existing Docker command.
  - Preserve the Deepmerge correction and all dependency security checks.
  - Qualify upstream Forge 1.4.3 before removal of the obsolete vendor copy.
  - Select patched `glob 14.0.3` and `minimatch 11.0.4` for Fingerprint.
  - Update the transitive Joi dependency to `17.13.9`.
  - Verify native fingerprint sources and nested ignore rules through the public API.
  - Regenerate native inputs and their preparation record.
  - Complete the full CI.

  Validation:
  `make mobile-check` rejected `expo 57.0.31` and `expo-build-properties 57.0.22`.
  The check requires `expo ~57.0.32` and `expo-build-properties ~57.0.23`.
  Expo compatibility, runtime audit, build audit, and fingerprint checks passed.
  Both installation modes passed the RSA and Expo certificate checks.

  `make mobile-prepare-store` passed with CocoaPods and all four property checks.
  Native dependency records and the CocoaPods lockfile match the selected packages.
  Final `make ci` passed on November 5, 2026.

- [x] [B055] (P1) {B056} Correct allergen control dimensions
  Goal:
  Keep allergen text and icons inside controls of equal height on the website and mobile package.

  Requirements:
  - Preserve the game colors and all allergen names.
  - Keep controls compact and preserve complete allergen labels.
  - Keep the complete selection screen inside the viewport without vertical scroll.
  - Preserve native radio semantics, keyboard focus, and a visible selection indicator.
  - Put the start button below the allergen controls.
  - Verify phone, tablet, and desktop layouts with the display font and the system font.
  - Verify the wheel and result controls after the layout change.

  Validation:
  The initial browser test failed because allergen controls had different heights.
  All 72 layout cases passed in Chromium and WebKit at widths from 320 to 1440 pixels.
  The cases included 320 by 568 pixels and 667 by 375 pixels.
  The complete selection screen fit each viewport without vertical scroll.
  Allergen controls used equal heights of 80 pixels or less.
  The cases covered the website, generated mobile package, display font, and system font.

  Game rounds, results, restart controls, and mobile offline flows passed.
  Independent review found no further defects in the changed layout.
  Selected controls use a gold fill and a bold inset border.
  Hover and keyboard focus preserve the selection style.
  `make mobile-package` updated the tracked native input with the verified styles and markup.

  Final Validation:
  B056 resolved the Expo dependency mismatch and the dependency audit failures.
  Final `make ci` passed on November 5, 2026, including all 72 layout cases.

- [x] [B054] (P1) Correct unsafe deepmerge assignments
  Goal:
  Qualify the first-failure CI task without the unremediated deepmerge advisory.

  Evidence:
  B053 canonical CI stopped at `mobile-audit` for `GHSA-gcqx-w48m-w2h4`.
  The stock CJS entry returned a poisoned result prototype in the focused Docker probe.
  Upstream has no patched release. Pull request 274 is a closed proposal.

  Requirements:
  - Maintain the local correction in the source, CJS, and UMD package files.
  - Reject `__proto__` assignments in both target and source loops.
  - Preserve ordinary merges, arrays, clone options, and custom merge behavior.
  - Qualify installed copies and actual Expo and React Native consumers.
  - Preserve the Forge correction and all audit rejection gates.
  - Verify both npm installation modes and canonical native preparation.

  Validation:
  The stock installed package failed the public probe before the correction.
  Corrected CJS and UMD checks passed with actual Expo and React Native consumers.
  Both npm installation modes passed the installed package checks.
  Controlled audit fixtures and both live registry audits passed.
  Canonical native preparation and all four Podfile scenarios passed.
  Final cumulative `make ci` passed in 109.886 seconds with Gateway v7.0.8, CI mode, and closed stdin.

- [x] [B053] (P1) Stop browser tests after the first failure
  Goal:
  Stop later test cases and suites after the first browser assertion fails.

  Evidence:
  The isolated browser probe found a later case and suite after a controlled failure.
  The outer probe stopped on its first mismatch and closed its browser and server.

  Requirements:
  - Publish completed results and the first error before the harness returns.
  - Preserve the partial DOM, earlier successful cases, and successful suite behavior.
  - Keep browser, server, and owned container cleanup after failure.
  - Include the focused public probe in canonical CI.

  Validation:
  The probe failed before the harness correction.
  The corrected focused probe passed all three controlled scenarios.
  Docker confirmed that each named probe container was absent after exit.
  The runtime-error probe also found later game actions after an uncaught browser error.
  The shared page flow now closes its context and preserves that first error.
  Focused checks passed runtime cancellation, required waiter failure, and intentional caught errors.
  Injected outer cleanup failure kept the original error first and still closed the server.
  Final cumulative `make ci` passed in 109.886 seconds with Gateway v7.0.8, CI mode, and closed stdin.

- [x] [B052] (P1) Clarify service purposes and count safeguards
  Goal:
  Describe aggregate count use and the attributed Google Fonts practices in the shared privacy policy.

  Requirements:
  - Describe the count purpose and restricted collector and proxy logs.
  - Keep feedback metadata and its retention separate from count safeguards.
  - Attribute Google Fonts purposes and safeguards to the current provider FAQ.
  - Preserve the unknown font retention period and separate store certification decision.

  Validation:
  The public browser regression failed before the source correction because the count purpose was absent.
  Focused Chromium and WebKit checks passed with the disclosure export and public policy parity check.
  Final `make ci` passed with the pinned Gateway runtime, CI mode, and closed stdin.
  Provider qualification and legal certification remain separate decisions.
  Website release v1.0.4 activated the B052 notice. The live public policy verification passed.
  The unchanged website deployment retry passed in 22.272 seconds.

- [x] [B051] (P1) Select the Android compiler policy
  Goal:
  Use the selected Kotlin execution policy in each generated Android launcher.

  Observed Failure:
  The public launcher omits the selected compiler strategy. The generated JVM options retain 512 MiB of metaspace.

  Requirements:
  - Supply `-Pkotlin.compiler.execution.strategy=in-process` from the generated launcher.
  - Set `MaxMetaspaceSize=1g` through canonical preparation.
  - Keep the heap, parallel execution, workers, ABI selection, and release signing unchanged.
  - Verify launcher arguments and repeated preparation through public commands.

  Validation:
  The real launcher regression failed before the source correction.
  Canonical preparation and launcher tests passed after the correction.
  The second preparation restored the metaspace limit and kept custom heap and worker values.
  Final CI passed with the retained layout tests and all native, browser, privacy, and dependency checks.
  Store artifacts and publication remain separate operations.

- [x] [B050] (P0) Use the iOS scene lifecycle
  Goal:
  Start the current application on iOS 27 after a build with Xcode 27.

  Observed Failure:
  The current simulator application stops at the UIKit scene lifecycle assertion.

  Requirements:
  - Select the supported Expo scene option in source config.
  - Preserve native source dependencies and store signing inputs.
  - Verify the generated scene manifest and factory provider through Expo CLI.
  - Regenerate native output and pass final CI.

  Validation:
  The real Expo generator regression failed before the source correction.
  Canonical native preparation and final `make ci` passed.
  The unsigned simulator build displayed the game on iOS 27.0 after a build with the iOS 27.1 SDK.
  Version 1.0.1, build 1, remained active after 15 seconds.
  Signed store artifacts remain a separate operation.

- [x] [B049] (P1) Disclose retained feedback network metadata
  Goal:
  Describe feedback IP and User-Agent data separately from transient count and font transport data.

  Observed Failure:
  The adult agreement, policy, and store export omitted IP and User-Agent fields that LoopAware stores with feedback.

  Requirements:
  - Include retained feedback metadata in the public policy and applicable data inventory.
  - Apply the existing feedback retention and deletion policy to these fields.
  - Verify the rendered disclosure through the public browser entry point.

  Validation:
  The new public regression failed before the correction and passed after the correction.
  Final `make ci` passed, including Chromium, WebKit, the disclosure export, and native adapter checks.
  Production delivery remains a separate operation.

- [x] [B048] (P1) Restore the mobile dependency audit after the node-forge advisory
  Goal:
  The locked Expo dependencies pass the required mobile audit without a known high-severity finding.

  Expected And Actual:
  `make mobile-audit` must pass. Final F004 CI failed with four affected dependency paths.
  The finding is `GHSA-86w9-cpqp-85rv`, through `node-forge`, Expo CLI, and Expo code-signing certificates.
  The dependency source did not change during F004.

  Historical Blocker On October 1, 2026:
  The published advisory lists no patched version. The npm registry still lists `node-forge` 1.4.0 as latest.
  The current Expo certificate package also requires `node-forge` 1.4.0.
  The suggested forced fix downgrades Expo to 44.0.6 and violates the selected SDK 57 contract.
  Upstream PR 1152 remains open without maintainer review.

  Requirements:
  - Use a reviewed correction that preserves Expo SDK 57 and the current native contract.
  - Keep the audit enabled. Do not suppress this advisory to make CI pass.
  - Update locked dependencies through the Docker Make commands after a supported correction is available.
  - Regenerate native preparation after a dependency change.
  - Run the affected audit and final CI before closure.

  Evidence On October 1, 2026:
  [GitHub advisory](https://github.com/advisories/GHSA-86w9-cpqp-85rv) records affected versions through 1.4.0 and no patched version.
  [Upstream correction](https://github.com/digitalbazaar/forge/pull/1152) remains proposed.
  The final CI log is `artifacts/validation/f004-ci.log`.

  Resolution On October 26, 2026:
  The vendored node-forge correction implements the reviewed upstream RSA correction.
  The audit verifies each installed copy through its actual signature behavior.
  Expo certificate consumers, ordinary installation, and installation without scripts passed.
  Unknown advisories, invalid reports, missing copies, and expired reviews remain failures.
  The review expires on November 12, 2026.
  Native preparation and final `make ci` passed.

## Improvements

- [x] [I008] (P2) {I006} Improve the wheel and result screens for store screenshots
  Goal:
  Players and store visitors see readable dish names and a clear, accurate result.

  Requirements:
  - Keep every dish name inside its wheel segment and clear of its food icon.
  - Keep the Stop button inside the wheel hub during a spin.
  - Show an allergic reaction on every character when the dish contains the selected allergen.
  - Name the selected allergen in each result. Do not state that a dish is safe to eat.
  - Use a menu title that does not describe dishes with allergens as allergy-friendly.
  - Use a larger result card on tablets and desktops.

  Resolution:
  On December 25, 2026, `js/utils/wheelLabels.js` replaced the shared label size with a size for each segment.
  All 178 catalog names fit in Chromium and WebKit with the display font and the offline font.
  `js/ui/allergicReaction.js` draws puffed cheeks, hives, and a sweat drop over the selected character.
  A dish without the selected allergen shows `No Peanuts here. Yum!` with the applicable allergen name.
  The menu title is `Dishes Around the World`.

  Validation:
  Unit tests cover label fitting, result text, and the reaction state.
  Layout tests cover dish names, the Stop button size, and the tablet result card in both browser engines.
  Final store screenshots require simulator and emulator captures of a release with these changes. F003 owns that work.

- [x] [I007] (P2) {I006} Use game controls for feedback.
  Goal: Give optional feedback a clear entry and game controls.
  Requirements:
  - Use the game colors, borders, and button style.
  - Give the adult-check instructions before the question.
  - Keep the adult agreement and the LoopAware access conditions.
  - Open the feedback form when the user selects Open feedback.
  - Keep privacy information available and secondary.
  Validation: Verify browser layouts, native controls, and an iOS simulator.

  Initial tests found no adult-check heading and a closed form after Open feedback.
  The feedback card and the Return to game button use the game colors and borders.
  The form opens directly after the adult agreement and the Open feedback selection.
  The adult agreement and the service access conditions are unchanged.
  Chromium and WebKit passed ten layouts, with a 320-pixel width and a short landscape viewport.
  Provider tests used controlled HTTP responses and sent no feedback.
  The iPhone 18 Pro simulator on iOS 27.0 passed the entry, numeric keyboard, error, and adult agreement checks.
  Return to game closed feedback, and a new visit started a fresh adult check.
  The simulator checks stopped before the provider form.
  The iOS simulator build and final `make ci` passed.
  The code and visual review found no unresolved defects.
  These changes are local and need a new application release.


- [x] [I006] (P2) Show the heart goal and simplify game controls
  Goal:
  Show the game goal.
  Keep feedback below the game.

  Requirements:
  - Show all ten hearts and the current total during play.
  - Show Menu in the game and Game in the menu on one button.
  - Put feedback below the game at the right edge.
  - Use Feedback for the entry and screen title.
  - Keep the adult check inside the feedback flow.
  - Keep the parent gate and game controls.
  - Verify phone, tablet, and desktop layouts.

  Validation:
  The initial game test required ten heart elements and found five.
  The initial mobile test rejected parent feedback above the game.
  Game controls and parent feedback tests passed after the changes.

  All 80 layout cases passed in Chromium and WebKit at widths from 320 to 1440 pixels.
  The cases covered both fonts and the space for the mobile footer.

  The native shell test used controlled React and native boundaries.
  The test verified parent feedback position, access, closure, and background behavior.
  The generated mobile package contains the changes.

  Independent review found no further defects.
  `make ci` passed on November 7, 2026.
  TestFlight publication remains a separate operation.

  Feedback Revision:
  LoopAware supplies the feedback form for the website and mobile application.
  Live verification passed in Chromium and WebKit for both entry points on November 7, 2026.
  The provider configuration returned HTTP 200 and the form opened in all four cases.
  The verification did not submit feedback.

  The revised entry and screen title use Feedback.
  The adult check remains inside the feedback flow.
  The initial entry test rejected the previous label.
  The revised mobile tests and `make ci` passed on November 7, 2026.
  Independent review found no further defects in the revision.

## Maintenance

- [ ] [M400R] (P2) Backlog hygiene and archive
  Goal:
  Keep the issue tracker reliable, readable, and focused on active work while preserving resolved history in the appropriate archive.

  Requirements:
  - Cadence: run weekly during active development and before each release cut.
  - Validate section names, identifier prefixes, recurrence suffixes, priority markers, dependencies, and duplicate IDs against the current `issues-md-format.md`.
  - Reconcile stale statuses, duplicate issues, broken references, obsolete instructions, and entries filed in the incorrect section.
  - Before archival, update source documents with durable results from each resolved non-recurring issue.
  - Preserve the complete issue entry and its ID in the repository archive.
  - Keep active, blocked, planning, and recurring entries visible in `ISSUES.md`.

  Deliverables:
  - Normalized `ISSUES.md` structure and statuses.
  - Updated archive with complete entries removed from the active tracker.
  - A short `Last run:` note summarizing the cleanup and any follow-up issues filed.

  Validation:
  - Read `ISSUES.md` after edits and confirm that each issue is in the correct section.
  - Confirm that each issue has a unique section-aware ID.
  - Confirm recurring entries remain open and keep the `R` suffix.
  - Confirm no active, blocked, recurring, or planning work was archived.

  Last run: October 1, 2026.
  The archive now contains 21 closed entries with their complete records.
  B046 corrected store metadata. B047 repaired the verifier. B005 passed live feedback verification.
  Current notes identify the remaining work.
  The eight recurring entries remain open.

- [ ] [M401R] (P2) Polish open issues
  Goal:
  Keep unresolved work executable by making each open issue concrete, ordered, and testable.

  Requirements:
  - Cadence: run weekly during active development and before handing a repo to automated execution.
  - Review every unresolved non-recurring issue for missing context, dependencies, repro steps, acceptance criteria, and validation expectations.
  - Make priorities concrete and make sure that each open issue has actionable deliverables.
  - Merge duplicate open issues or add explicit dependency links when separate entries must remain.
  - Do not close or implement issues as part of this polish pass unless that work is separately requested.

  Deliverables:
  - Open issues with enough detail for a person or agent to execute without rediscovery.
  - New or updated dependency markers where ordering matters.
  - A short `Last run:` note listing the number of issues polished and any blockers found.

  Validation:
  - Sample the open entries after the pass and confirm each has clear next actions and validation expectations.
  - Confirm that no recurring runbook has a closed status.
  - Confirm duplicates were merged or explicitly cross-referenced.

- [ ] [M402R] (P2) Architecture and policy review
  Goal:
  Catch architecture, policy, and workflow drift before it becomes hidden maintenance debt.

  Requirements:
  - Cadence: run monthly, before large refactors, and after major framework or runtime changes.
  - Review the codebase, docs, and workflow against `AGENTS.md`, `POLICY.md`, stack guides, and the current architecture notes.
  - Look for drift from forward-only contracts, edge-validation boundaries, smart-constructor usage, testing policy, and module ownership.
  - Classify each finding by its requested outcome. Record concrete scope, priority, and validation.
  - Close the pass with a no-action note only when the review finds no actionable drift.

  Deliverables:
  - Correctly classified issues for each actionable architecture or policy drift finding.
  - Updated notes on areas reviewed and areas intentionally left unchanged.
  - A short `Last run:` note with the review scope and outcome.

  Validation:
  - Confirm every finding is represented as an issue with owner-readable context and validation criteria.
  - Confirm no implementation changes were mixed into the review runbook unless separately requested.
  - Confirm all recurring runbooks remain open.

- [ ] [M403R] (P1) Dependency and security audit
  Goal:
  Keep third-party dependencies, runtime versions, and security-sensitive configuration within the current supported contract.

  Requirements:
  - Cadence: run weekly for active apps and before each release cut.
  - Inspect package managers, lockfiles, language toolchains, container bases, and generated clients for known vulnerabilities or stale direct dependencies.
  - Review auth, secret, CORS, CSP, SQL, network, and service-authorization configuration for drift from the current contract.
  - Prefer current supported dependencies.
  - Do not add compatibility shims for obsolete dependency behavior.
  - File each actionable vulnerability, unsupported runtime, or security-contract gap under its outcome-based issue section.

  Deliverables:
  - Documented audit commands or data sources used for the pass.
  - Updated issues for each actionable dependency or security finding.
  - A short `Last run:` note with clean result or follow-up issue IDs.

  Validation:
  - Rerun the repository-native audit, lint, or dependency checks used for the pass.
  - Confirm every finding is either filed, fixed under a separate issue, or explicitly marked not applicable with evidence.
  - Confirm no secrets or private payloads were written into the tracker.

- [ ] [M404R] (P1) CI, release, and artifact health
  Goal:
  Keep the repository's validation, release, publication, and generated artifact surfaces trustworthy.

  Requirements:
  - Cadence: run before every release, publish, or deploy, and weekly for critical services.
  - Verify repository-native CI, lint, format, coverage, release, publish, Docker image, Pages, and artifact workflows still match the documented contract.
  - Do a check of generated artifacts, release tags, published images, and Pages outputs for source-to-public drift.
  - File concrete follow-up issues for failing gates, stale artifacts, missing release prerequisites, or undocumented workflow changes.
  - Do a production deployment only when the operator explicitly requests it.

  Deliverables:
  - Recorded gate status and artifact surfaces inspected.
  - Follow-up issues for each reproducible CI, release, publish, or artifact drift problem.
  - A short `Last run:` note with commands run and any skipped surfaces.

  Validation:
  - Use repository-native `make` targets or documented release helpers for checks.
  - Confirm release and deployment ownership boundaries remain separate.
  - Confirm public or published artifacts match the intended source revision when that surface is inspected.

- [ ] [M405R] (P1) Code contract and static hygiene
  Goal:
  Keep source contracts explicit, current, and statically guarded against policy drift.

  Requirements:
  - Cadence: run monthly and before large refactors.
  - Scan for dead code, unused exports, duplicated literals, silent fallbacks, legacy aliases, compatibility reads, and zero-but-invalid domain states.
  - Do a check of static analysis, coverage, schema, and contract guards that prevent drift.
  - File each concrete violation under its outcome-based issue section.
  - Keep only the current canonical contract.
  - Preserve obsolete behavior only when a current product requirement explicitly specifies it.

  Deliverables:
  - Issue entries for each actionable static hygiene or contract violation.
  - Notes on static tools, searches, and contract guards used during the pass.
  - A short `Last run:` note with clean result or follow-up issue IDs.

  Validation:
  - Rerun the relevant static checks, contract tests, or repository searches used to identify drift.
  - Confirm every finding has a narrow follow-up issue and does not duplicate existing backlog work.
  - Confirm no implementation changes were mixed into the audit unless separately requested.

- [ ] [M406R] (P1) Production drift and health
  Goal:
  Detect drift between runtime state and the intended repository contract.

  Requirements:
  - Cadence: run weekly for deployed services and after each publish or deploy.
  - Compare current source, runtime configuration, published images, public routes, scheduled jobs, and health checks for drift.
  - Inspect real operator-facing surfaces rather than assuming merged source is deployed.
  - File follow-up issues for stale images, stale Pages output, missing routes, failed monitors, invalid production config, or undocumented runtime differences.
  - Stop before production deploy or destructive operator actions unless the operator explicitly requests them.

  Deliverables:
  - Recorded source revision, public artifact, route, image, or health surfaces inspected.
  - Follow-up issues for each source-to-runtime drift finding.
  - A short `Last run:` note with evidence links or commands used.

  Validation:
  - Verify inspected production or public surfaces directly where access is available.
  - Confirm any deploy-required finding is filed with the exact publish/deploy boundary and owner.
  - Confirm no production state was changed by the audit unless explicitly requested.

- [ ] [M407R] (P2) Documentation and runbook hygiene
  Goal:
  Keep durable documentation and runbooks aligned with the current behavior users and operators actually rely on.

  Requirements:
  - Cadence: run before release cuts and after merge bursts that change user-facing or operator-facing behavior.
  - Review README, ARCHITECTURE, PRD, CHANGELOG, docs, runbooks, setup guides, and local workflow notes for stale behavior or missing new contracts.
  - Review changed English technical prose against `.mprlab/AGENTS.DOCS.md`. Use `.mprlab/AGENTS.STE.md` only for explicitly required formal compliance.
  - Add approved repository terms to `.mprlab/TERMINOLOGY.md`.
  - Update docs when closed issues changed durable behavior, public APIs, operator workflows, release semantics, or deployment expectations.
  - Remove or rewrite stale instructions instead of preserving obsolete alternatives.
  - File separate issues for documentation gaps that require product or implementation decisions.

  Deliverables:
  - Updated documentation or filed follow-up issues for each gap.
  - A short `Last run:` note listing docs inspected and changes made.
  - Cross-references from archived issue history to durable docs when useful.

  Validation:
  - Review changed prose against its sources, repository terminology, and the applicable documentation contract.
  - For explicitly selected formal STE scope, run the skill `prepare-ste-reference` script and use its verified official PDF.
  - For that formal scope, run the skill `check-ste` script on each changed document or section.
  - Within that formal scope, review the changed text against Part 1 writing rules and the Part 2 dictionary.
  - Confirm that the producing agent completed the applicable review without end-user work.
  - Do a check of links, command names, paths, and public contract descriptions changed by the pass.
  - Confirm docs describe the current canonical path only.
  - Confirm issue archive and active tracker references remain consistent.

## Features

- [x] [F004] (P1) {B045,B046,B047,B005,B048} Implement the child audience privacy contract
  Goal:
  The application supplies accurate privacy information, adult feedback controls, and data verification commands.

  Resolution On October 26, 2026:
  B048 is resolved. Final `make ci` passed, including Chromium and WebKit privacy checks.
  F003 retains production privacy qualification.

  Implementation On October 1, 2026:
  The shared policy, adult agreement, browser defaults, data inventory, and store review preparation are implemented.
  Chromium and WebKit privacy tests passed. Live counts, fonts, and feedback requests passed without feedback submission.
  Native preparation and its four CocoaPods checks passed.
  The initial consent-default regression and store agreement regression failed before their corrections.
  Final CI passed game and mobile flows, then stopped at the existing dependency audit finding.
  `PRIVACY-QUALIFICATION.md` preserves the evidence limits and production procedure.
  The October 26, 2026 validation completes the implementation acceptance criteria.

  Migration:
  The owner requested implementation of P002 on October 1, 2026.
  F004 replaces its analysis-only scope and keeps the selected audience and services.
  P002 preserves the full decision history in the archive.

  Requirements:
  - Preserve ages six and older, all available countries, free access, and no advertisements, purchases, or accounts.
  - Keep native aggregate counts, automatic fonts, and adult feedback separate from browser Google Analytics.
  - Default browser analytics and advertisement storage to denied before measurement commands.
  - Require adult agreement by checkbox before the native feedback provider loads.
  - Disclose local preferences, transport data, provider retention, removal procedures, and support correspondence.
  - Supply a machine-readable data inventory and store disclosure preparation.
  - Verify session-only selection, game storage isolation, stylesheet and font file requests, feedback entry, and session reset.
  - Review current official sources and the restricted LoopAware policy.
  - Record unavailable production evidence instead of claiming legal consent or store acceptance.

  Deliverables:
  - Supply the client controls and one privacy contract for the public page and native parent area.
  - Supply deterministic Chromium and WebKit coverage and a separate live request inventory command.
  - Supply source-backed disclosure preparation and the remaining operator qualification procedure.

  Implementation Acceptance:
  - Confirm the initial privacy integration regression fails before the client corrections.
  - Verify the privacy UI, exported disclosure contract, and packaged service requests through public entry points.
  - Run final `make ci` and the document checks.

  Production Qualification:
  F003 keeps deployed proxy logs, retention execution, feedback deletion, native runtime captures, and store declarations.
  Its procedure must preserve these exact remaining checks from P002.
  Publication and global legal certification are outside this implementation issue.

- [x] [F001] (P1) {P001,F004,I001,I003} Prepare the first mobile game package
  Resolution On October 27, 2026:
  Software acceptance is completed for version 1.0.1 in iOS 27 simulators, Android 17 emulators, Chromium, and WebKit.
  Current native flows passed parent controls, selection, mute, Stop, results, and Spin Again.
  Browser and packaged checks covered offline phone and tablet rounds, rotation layouts, audio lifecycle, and external service failure.
  Current cumulative CI passed. Native storage and font and count resource observations supplement the source request tests.
  Exact native startup request methods, headers, bodies, and referrers were not captured. This remains an evidence limit.
  The accepted software evidence requires no further inspector or hardware gate.
  The README supplies development build and installation commands. `MOBILE-READINESS.md` records acceptance and artifact identities.
  F003 retains provider qualification, signed artifacts, final store assets, attestation, review, and public availability.

  Review On October 1, 2026:
  The Expo shell, offline package, native preparation, and shared build adapters are implemented.
  The current native service contract uses aggregate LoopAware counts, automatic fonts, and parent feedback.
  Native Google Analytics is removed. B046 corrected the store description and reviewer instructions.
  Remaining software evidence must cover rotation, background return, and provider requests and storage on the final source.
  Use simulators, emulators, or automated browsers for device acceptance.
  Record behavior specific to a native WebView separately from browser results.
  Signed artifact preparation remains an operation in `STORE-READINESS.md`.

  Goal:
  An end user can install Allergy Wheel on the selected mobile platforms.

  Requirements:
  - Use the selected decisions from P001 and F004.
  - Prepare Android and iOS packages for Google Play and the Apple App Store.
  - Provide the complete game without charges, advertisements, or in-app purchases.
  - Support Android and iOS phones and tablets.
  - Use the selected Expo and React Native toolchain to determine the minimum OS versions.
  - Use Expo and React Native for the mobile shell.
  - Reuse the JavaScript game and its component APIs.
  - Supply all resources required by the selected offline contract.
  - Keep game startup and complete game rounds independent of external services.
  - Keep aggregate LoopAware counts, parent feedback, and external fonts under the completed F004 data contract.
  - Use `support@mprlab.com` as the support contact.
  - Preserve allergen selection, wheel control, result reveal, and repeat play.
  - Adapt controls and layout to the selected phones and tablets.
  - Add applicable mobile Governor guidance after native project files exist.

  Deliverables:
  - Supply an installable artifact for each selected platform.
  - Record the artifact version and source commit.
  - Supply installation instructions and device acceptance results.

  Validation:
  - Install each artifact in the applicable simulator or emulator.
  - Verify game rounds, audio, mute, rotation, and background return.
  - Verify the selected offline behavior.
  - Verify the first launch and complete game rounds with external network access disabled after installation.
  - Verify readable text when external fonts are unavailable.
  - Verify that external service failures do not prevent game operation.
  - Verify data collection and local storage against the F004 inventory on each platform.
  - Verify complete game access without payment and the absence of advertisements and in-app purchases.
  - Record store submission and public availability only after separate authorized publication.

  Implementation:
  On September 7, 2026, the Expo shell, local resource adapter, native builds, and parent controls were added.
  Version 1.0.0 development artifacts built for Android and the iOS simulator.
  Artifact receipts record the source commit, uncommitted-source indicator, and byte digests.
  The builds used uncommitted source based on `24e5d488f0e1b10d4edc71fce822d4f98f0c6990`.

  The Android APK opened on a physical Android 9 tablet.
  The device accessibility command returned `null root node`, so the interaction test did not complete.
  The iOS simulator application installed and displayed the game.

  Docker tests passed offline phone and tablet rounds, audio lifecycle, parent controls, and provider failure cases.
  The parent document uses a separate origin from game storage.
  Its controlled provider test passed consent, storage isolation, and session reset checks.
  The corrected audio test also passed during an active spin in the background.

  These results do not prove live provider behavior. Software environments are sufficient for device acceptance.

  Final Validation:
  On September 7, 2026, `make ci` and both native builds passed on clean commit `8152c5d57c4b1bd77f60bdfb4d2cd90a633dd961`.
  The development artifacts use version 1.0.0.
  Both receipts identify that commit and report no uncommitted source at build time.
  The Android artifact digest and all 69 iOS file digests matched their receipts.
  The final iOS simulator installation, launch, and visible game checks passed.

  `.mprlab/MOBILE-READINESS.md` records the final results and artifact identities.
  Local logs are in `artifacts/validation`.
  Live provider verification remains incomplete. Simulators, emulators, and automated browsers are sufficient for device acceptance.

  Signed Candidate Preparation:
  The active Apple Distribution certificate matches the installed signing identity.
  Apple created profile `M89DTYG66U` for `com.mprlab.allergywheel` with an expiration date of June 21, 2027.
  The profile is installed. The private application input contains its signing references.
  The application also has a new private Android upload key.

  The native plugin separates Android release signing from the development key.
  Both platforms accept the allocated gateway version and build number.
  The application adapter delegates native execution to `mobile-build-operation`.
  Preparation records the native inputs, dependency locks, and embedded game source digests.
  The integration tests first failed, then passed after the source changes.
  These results do not establish signed artifacts or device acceptance.

  Earlier Software Acceptance:
  - Verify rounds, audio, mute, rotation, background return, and first-launch offline play in simulators, emulators, or automated browsers.
  - Verify native parent requests and storage against F004.
  Release Operations:
  Signed artifacts, final artwork, store screenshots, and privacy declarations remain in `STORE-READINESS.md`.

- [-] [F002] (P1) {F003,I002} Publish verified store links on the website
  Update On December 25, 2026:
  Both public listings returned HTTP 200 and identify Allergy Wheel with an available installation action.
  Google Play serves version 1.0.16 at `https://play.google.com/store/apps/details?id=com.mprlab.allergywheel`.
  The App Store lookup reports version 1.0.13 at `https://apps.apple.com/app/id6809568034`.
  `data/mobile-stores.json` contains both destinations.
  The earlier section layout reduced the wheel to zero width on small screens when both links were present.
  The links now share the footer with the privacy link and stay hidden during wheel play.
  The links use the official Apple and Google badge artwork. The privacy page contains the trademark credits.
  Android browsers show Google Play first. All other browsers show the App Store first, as Apple's badge rules request.
  Remaining work is website publication and verification of the public installation paths.

  Review On October 1, 2026:
  Store link rendering, OS order, partial availability, and absent destinations have passing browser coverage.
  Both values in `data/mobile-stores.json` remain `null`.
  Remaining work is the verified catalog update and website publication after F003 supplies public destinations.
  Verify website links with automated browsers and installation behavior with available software evidence.

  Goal:
  Website visitors can obtain the mobile game from the game website.

  Requirements:
  - Use the delivery path selected in P001.
  - Add store links only after the corresponding store listings are available and verified.
  - When OS detection succeeds, show the corresponding store link first.
  - When OS detection fails, show both available store links with platform labels.
  - Keep the other available store link accessible after OS detection.
  - Keep the browser game available.
  - Link only to verified artifacts or live store listings.
  - Show platform-specific installation steps when the selected path requires them.
  - Use the parent and support content selected in F004.
  - Use the verified public destinations recorded by F003 in `data/mobile-stores.json`.
  - Keep an unavailable platform value `null` when only the other store is ready.
  - Publish the website through the I002 GitHub Pages lifecycle after a destination is verified.
  - Preserve the game, privacy page, and existing website resources during publication.

  Deliverables:
  - Supply the download page or installation section.
  - Record the verified destinations for each supported platform.
  - Record the website source commit, publication receipt, and verified release marker.
  - Record the result of each public website-to-store installation path.

  Validation:
  - Verify each installation path from the website with an automated browser, simulator, or emulator.
  - Confirm the installed game completes a game round.
  - Verify Android, iOS, iPadOS, desktop, and unknown OS cases.
  - Verify that an unavailable store listing has no installation link.
  - Verify the browser game remains available.
  - Run `make ci` before website publication.
  - Verify `https://allergy.mprlab.com/` and `/.mprlab-release.json` against the publication receipt.
  - Verify both public store links with automated browsers after website publication.
  - Confirm each store destination identifies Allergy Wheel and permits installation of the approved version.

  Implementation:
  On September 7, 2026, the website gained a validated store catalog and mobile privacy page.
  Both catalog values remain `null` because neither destination is verified.
  The installation section stays hidden in that state.
  Available links preserve both platforms and use detected OS information for their order.
  Tests passed Android, iPhone, iPadOS desktop mode, unknown OS, partial availability, and absent destination cases.
  The browser game and privacy page remained available in the tests.

  Final Validation:
  On September 7, 2026, the website flows and Pages artifact test passed through `make ci` on commit `8152c5d`.
  Both store catalog values remain `null`.
  The tests verified the hidden installation section, OS ordering, partial availability, and mobile privacy page.
  The validation did not publish a website or verify a live store installation.

  Real store installation remains blocked until verified listings exist.

  Execution Order:
  F003 owns store publication and the public store destination record.
  This issue owns the later website catalog change and public website verification.
  A platform can proceed after F003 verifies its listing, even while the other platform awaits store review.
  Close this issue after both website installation paths pass.

- [!] [F003] (P1) {F001,F004,I002,B046} Publish Allergy Wheel to Google Play and the Apple App Store
  Current Review On October 27, 2026:
  F001 software acceptance is completed. The selected manifest declares the website and both mobile platforms.
  Website release v1.0.4 and the B052 notice passed public verification.
  Google saved seven reviewed data types with required Diagnostics. No review submission is recorded.
  Google saved 178 countries and regions and the declaration that the app uses no Advertising ID.
  Its saved audience remains `13+`.
  Complete the selected ages-six-and-older audience form and certification after provider removal qualification.
  Apple saved six reviewed data types with `No Tracking` answers. Its final privacy publication requires a legal attestation.
  The user approved that action. Provider publication remains unverified. Saved answers do not establish publication or store review.
  The selected manifest restores the exact archived mobile declaration. Technical qualification and publication approvals remain separate results.
  Native developer artifact identities remain separate from signed store receipts.

  Review On October 1, 2026:
  The selected manifest now declares the website and both mobile platforms.
  Store exporters, artwork generation, native signing configuration, and schema 3 adapters are implemented.
  F004 retains privacy work before the next candidate. B046 corrected the source metadata.
  Signed artifacts, final screenshots, store declarations, review, and public release remain operational requirements.
  Earlier Gateway and credential observations describe the inspected source at that time.
  Verify the current Gateway publication capability before execution.
  P002 preserves the latest recorded Android upload and screenshots. Public availability remains unverified.
  `STORE-READINESS.md` records the remaining operation sequence.

  Goal:
  End users can install the approved Allergy Wheel release from both public stores.

  Blocked: Google child audience certification requires user approval before provider publication.
  Production LoopAware v1.1.9 supplies accepted privacy, count retention, and redacted log evidence.
  A newer LoopAware deployment remains a separate pending operation, not a prerequisite for this provider check.
  Required screenshots and corrected descriptions are saved in both stores.
  Apple privacy publication has user approval but remains unverified. Signed artifacts, review, and public release remain operations.
  B046 corrected source metadata. B047 and B005 passed focused verification.

  Evidence:
  The current Android target creates a development APK.
  The current iOS target creates a simulator application.
  Local CI and development builds passed, but those results do not establish store readiness.
  The selected manifest contains the exact restored mobile declaration. The external archive remains evidence.
  Both platforms use the application identifier `com.mprlab.allergywheel`.
  Neither public store destination is recorded in the website catalog.

  Production Privacy Procedure:
  `PRIVACY-QUALIFICATION.md` preserves the remaining P002 production checks.
  Use the accepted source, browser, and native evidence with its recorded observation limits.
  Use qualified production LoopAware v1.1.9. Approved scoped deletion and preservation verification passed on October 27.
  The selected site, count row, and feedback row were removed. All 27 preexisting unrelated sites were preserved.
  Complete final store declarations.
  Keep browser Google property history separate from the native inventory. Verify the current public policy.
  Retain the approved isolated test site deletion evidence and scoped database comparison.
  Keep operational logs and email logs outside that removal assertion.
  Keep the 30-day account deletion period as a provider policy claim.
  Keep the store certification incomplete until the required evidence passes.

  Requirements:
  - Complete the F001 artifact and software acceptance prerequisites before store submission.
  - Complete production provider, privacy, and audience verification before store submission.
  - Inspect the current shared MPR mobile lifecycle before changes to application release or publication adapters.
  - Add the mobile resource declarations and store adapters required by that lifecycle.
  - Keep application identifiers, native configuration, store records, and publisher inputs in agreement.
  - Verify ownership of the Google Play application and App Store Connect application records.
  - Discover existing signing and store credentials through the repository policy before a credential request.
  - Use non-mutating authentication checks where the selected store tooling supplies them.
  - Prepare app icons, screenshots, descriptions, audience declarations, privacy disclosures, and review instructions for both stores.
  - Configure free access without advertisements, purchases, or an account requirement.
  - Select all available release countries under the confirmed P001 and F004 requirements.
  - Record any store-imposed country restriction and its reason.
  - Publish and verify the required privacy and support pages through I002 before store submission.
  - Keep website store destinations `null` until their public listings are verified.
  - Use `support@mprlab.com` as the support contact.
  - Run Governor checks and `make ci` on the final release source.
  - Use signed Android AAB and iOS IPA artifacts from the operator-controlled native build host.
  - Record the source commit, release version, build identifiers, and artifact digests before publication.
  - Publish the sealed artifacts through repository Make targets and the shared store publishers.
  - Keep Expo CLI, EAS, and artifact rebuilds outside store publication.
  - Complete store review and production release for each platform.
  - Record upload, processing, review, and public availability as separate states.
  - Resolve store rejection findings through the owning issue and revalidate each changed artifact before submission.
  - Supply each verified public listing URL to F002 when that platform becomes available.

  Deliverables:
  - Supply the application mobile lifecycle configuration and executable store publication commands.
  - Supply signed artifact identities and publication receipts for both platforms.
  - Record final store metadata, selected countries, and privacy and support URLs.
  - Record the store review result, approved version, and release date for each platform.
  - Supply verified Google Play and Apple App Store destinations to F002.
  - Record installation and game acceptance from the public stores.

  Validation:
  - Verify the artifact versions and identifiers against the selected release and publication receipts.
  - Verify public production availability in both stores.
  - Keep the issue open when an upload, internal test release, or review is the latest completed state.
  - Verify Android installation behavior in an emulator with the corresponding approved artifact.
  - Verify iOS installation behavior in a simulator with the corresponding application source.
  - Verify store artifact identifiers from publication receipts. Record simulator and emulator artifact identities separately.
  - Verify first-launch offline play, complete rounds, audio, mute, rotation, and background return on both platforms.
  - Verify parent controls and actual provider behavior against the completed F004 data contract.
  - Verify that the complete game remains free and usable without an account.
  - Record store URLs, installation results, and any remaining platform restriction before closure.

  Execution Boundary:
  This entry prepares the deployment work requested on September 7, 2026.
  Execute store and website publication only under an explicit deployment request.
  F001 owns artifact preparation and device acceptance before submission.
  F004 owns the data and audience contract.
  This issue owns actual store submission, review, public release, and the destination record.
  F002 owns the subsequent website store links.

  Current Preparation Update:
  The recipe revision removes alcohol references and restores the selected ages-six-and-older audience.
  Apple saved a calculated 4+ content rating. Google Play completed IARC with Everyone and PEGI 3 ratings.
  The younger Google audience groups are selected in an incomplete form. Its compliance certification requires the remaining F004 evidence.
  Application `make ci`, native source preparation, and the Governor check passed.
  Signing inputs and the gateway Apple candidate path are prepared in the working files.
  Gateway committed-source CI reports the existing redirect-test lint failure and reached its 599-second deadline.
  Google Analytics optional identity, advertising, and granular location collection settings were reduced and verified in the console.
  Signed artifacts, native acceptance, complete privacy declarations, and public availability remain incomplete.

  Preparation On September 7, 2026:
  The store text and reviewer instructions are in `mobile/store/listing.json`.
  `make store-listings` exports fourteen text files and their digests without a provider operation.
  `make test-store-listings` covers the real exporter, provider text limits, destination agreement, and invalid-input rejection.
  The initial regression failed because the exporter was absent. The completed focused target passed.
  The exporter also rejected an overlong Apple subtitle before its correction.
  The canonical private input example and exact ignore rule are prepared.
  `.mprlab/STORE-READINESS.md` records the source-backed preparation and completion order.

  Verified Boundaries:
  The gateway at `b2764b233670183615ac9245cd4d1a6e29b73cb2` accepts only internal TestFlight delivery for Apple.
  Gateway F007 and F008 remain open for delivery goals and public store promotion.
  No unsupported public Apple destination or placeholder store ID was added to the selected manifest.
  The earlier native preparation lacked the digest record. Current preparation supplies that record.
  Signed artifact acceptance remains in the operation record.
  The credential search found no canonical store assignments in the process or private inputs in either authorized repository.
  The initial preparation did not verify store records or the numeric App Store ID.
  The earlier signing observations do not establish application ownership or software acceptance.

  Public Evidence:
  `make verify-store-pages` passed against the live privacy and support page.
  Chromium verified HTTP 200, the current rendered privacy text, the support contact, and no external service requests.
  The live LoopAware configuration returned HTTP 404. B005 records that defect.
  No artifact upload, feedback submission, review request, or public release occurred during this preparation.

  Preparation Validation:
  Final `make ci` passed with 68 source files, browser and mobile flows, store text checks, Pages validation, and local command checks.
  The Expo dependency check passed and the mobile runtime audit found no vulnerabilities.
  The Governor check, tracker identifier check, and mechanical documentation checks passed.
  The producing agent reviewed the changed prose. These results do not establish store acceptance.

  Console Operation On September 7, 2026:
  The owner requested F003 execution through the signed-in internal browser.
  Apple registered `com.mprlab.allergywheel` under team `Z9ZW6HDGML`.
  App Store Connect created Allergy Wheel with Apple ID `6809568034` and status `Prepare for Submission`.
  The saved app information contains the prepared subtitle, Games category, and privacy URL.
  Apple accepted free pricing and selected all 175 countries or regions for availability after release.
  Regional declarations remain incomplete.
  The Apple version description, keywords, and reviewer notes persisted after a page reload.
  The later API check verified saved review phone, email, first name, and last name values.
  After owner continuation, the Google policy and export declarations were checked.
  Google Play created record `4974738121228216490` in developer account `5851682736224790825`.
  The saved Google record uses `com.mprlab.allergywheel`, English, Game, and Free.
  Its privacy, access, ads, government, financial, health, category, and contact settings are saved.
  The English listing text is saved as a draft. Artwork and native screenshots remain incomplete.
  The dashboard shows seven of eleven setup tasks complete.
  IARC terms acceptance awaits owner confirmation before content-rating completion.
  Target audience and Data safety remain incomplete.
  The initial credential search found no application or gateway publisher inputs.
  The live privacy check passed. The initial LoopAware configuration returned HTTP 404.
  Gateway F007 and F008 remain open at the previously inspected commit.
  `.mprlab/STORE-READINESS.md` records the console results and remaining requirements.
  The Governor check, mechanical documentation checks, and changed-prose review passed.
  No artifact upload, review request, or public release occurred.

  Provider And Credential Recovery On September 7, 2026:
  B005 restored the LoopAware site configuration and corrected the application site ID.
  The real feedback form passed Chromium and WebKit checks for the website and parent origins.
  The existing LoopAware private inputs supplied the four canonical publisher assignments.
  The ignored application input now references those existing key files.
  Apple returned HTTP 200 for the Allergy Wheel app record and expected bundle ID.
  Its review contact contains all four required fields. The earlier phone-number request is resolved.

  The Google service account authenticated but initially returned HTTP 403 for Allergy Wheel.
  Its saved application permissions now permit reads, testing releases, and production releases, with the required implied permissions.
  A subsequent Google reviews request returned HTTP 200 for the expected package.
  These results establish API read access. No artifact was uploaded.

  Gateway F007 and F008 remain open.
  Both corrected native development artifacts built. Native feedback acceptance remains incomplete.

  Store Preparation Continuation:
  The owner authorized the IARC agreement. Google Play saved the completed questionnaire on September 7, 2026.
  Both store descriptions now describe automatic fonts and analytics, with feedback behind the parent gate.
  App Store Connect also saved the revised reviewer instructions.
  Google Play saved the existing wheel icon and feature graphic in its listing draft.
  Native configuration now supplies the wheel icon instead of a blank image.
  Native preparation first failed because its container omitted the icon. The prepare script now copies the mobile assets.
  The real native generator test required the same fixture correction.
  Both development builds, the focused native generator test, and final application CI passed.
  Preparation records 76 native inputs. Signed artifacts and final screenshots remain incomplete.
  The current device rule accepts simulator, emulator, and automated browser evidence.
  Simulator controls rejected interaction after a state refresh, so that native interaction check remains incomplete.
  Application preparation is in pull request #134. Its source commit is `5c8c8402b3cc7ad0e0edaa3e5f1e6ad07fde7d1a`.
  Gateway candidate changes are committed as `856c40a`. Full gateway CI passed against that commit.
  Gateway pull request #363 contains the Apple candidate submission support. Both pull requests are ready for review.

## Planning
