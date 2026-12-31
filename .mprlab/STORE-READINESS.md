# Allergy Wheel Store Preparation

F003 owns public store delivery. F001 owns software acceptance. This record retains signed artifact requirements.
F004 supplies the data contract. P002 preserves the decision history. B046 corrected the native store metadata source.
Dated sections preserve earlier preparation evidence. The current operation sequence controls remaining work.

## App Review Replacement On December 25, 2026

The iOS App Store delivery declares `replace_earlier_queued_submission: true`. FWD v9.3.61 or later is necessary.
A new release can reuse an earlier unsent App Store version, or cancel its review, and then submit the new version and build.
Each replacement starts App Review from the beginning. Frequent releases can postpone approval.
FWD does not cancel a review that contains other active items, and it does not withdraw an approval.
Update the What's New text in `.mprlab/deploy/resources.yml` before each release that changes the game for players.
B062 records the v1.0.18 publication failure and the remaining verification.

## App Review Note Adoption On November 19, 2026

The selected iOS App Store publication declared this `en-US` What's New text on that date:
“Improved recovery when the game view stops unexpectedly.”
The note describes the game WebView remount in `mobile/App.js` after an iOS or Android renderer termination.
This is an update declaration; the first-release exception does not apply.

Gateway v9.3.6 rejects `app_review.whats_new` as an unknown field.
Adopt this manifest together with a newly released and installed Gateway that accepts the App Review note contract.
Record that Gateway version during adoption and validate this selected manifest before the application lifecycle.
The new contract requires update notes at startup, including retries.

The native source versions remain governed by the existing release process.
Gateway release, publication, installation, and the application submission remain separate operations.

## Current Operation Status On November 6, 2026

Google Play has version `1.0.10`, build `1794000541`, in review.
The pre-review checks completed on November 6, 2026.
The website release marker reports `v1.0.9`.
The GitHub release `v1.0.10` has no `mprlab-publication.json` completion record.
The original local sealed records and artifacts for that release are absent.

The user authorized a new sealed release, publication, replacement of the Google Play review if necessary, and deployment.
The replacement release uses the current game code.
Gateway allocates its version and native build identifiers through the normal release procedure.

Save the original sealed records and artifacts for recovery before publication.
Verify every declared publication and the complete `mprlab-publication.json` record before deployment.
Verify the public website release marker after deployment.

## Current Operation Status On October 27, 2026

F001 software acceptance is completed with the native observation limits in `PRIVACY-QUALIFICATION.md`.
F001 CI passed before B052. Actual iOS 27 and Android 17 game interactions passed.
The native development artifacts use version 1.0.1. Website release v1.0.4 and the B052 notice passed public verification.
The unchanged website deployment retry passed in 22.272 seconds.
The selected manifest declares the website and both mobile platforms. Its explicit environment file is `configs/.env.allergy-wheel`.
No credential migration is required. `.mprlab/deploy/resources.yml` remains the only deployment specification.

Google saved seven reviewed data types, with Diagnostics required. No current review submission is recorded.
Google saved all 178 countries and regions and the declaration that the app uses no Advertising ID.
Its saved target audience remains `13+`. The selected product audience remains ages six and older.
Complete the younger audience form and obtain user approval for its final certification.
Apple saved six reviewed data types. Diagnostics use `App Functionality` and linked data. Aggregate analytics are unlinked.
Each type has a saved `No Tracking` answer. Its final privacy publication requires a legal attestation.
The user approved that action. Provider publication remains unverified. Saved declarations remain separate from publication and review.

Current native phone screenshots are in `artifacts/layout`.
Android captures cover selection, wheel, results, and the parent area at 1080 by 2424 pixels.
Apple saved one current native JPEG in each required iPhone and 13-inch iPad screenshot slot.
The iPhone result is 1206 by 2622 pixels. The iPad initial selection is 2064 by 2752 pixels.
Both captures use development version 1.0.1, build 1. The required iPad capture is completed.
Saved assets do not establish review submission. Additional iPhone states are optional.
Google accepted and saved three current native PNG screenshots at 1080 by 2424 pixels: selection, wheel, and result.
The earlier three screenshots were removed from the selected listing. Their originals and provider library entries were retained.
The listing overview shows `Ready to send for review`. No review submission is recorded.
Keep each screenshot's development identity separate from signed store receipts.
Existing artwork supplies the 512-pixel Google icon, 1024 by 500 feature graphic, and 1024-pixel native icon.
Google saved the corrected full description. Apple saved the corrected description and review notes from current exports.
These descriptions remove the stale native Google Analytics claim.

The saved asset declaration selects `Do not label assets` for raw app captures and deterministic SVG rendering.
This choice does not establish the original SVG's creative authorship.

Production LoopAware v1.1.9 supplies the accepted privacy, count retention, and redacted log evidence.
Approved synthetic site deletion passed on October 27. The selected site, count row, and feedback row were removed.
All 27 preexisting unrelated sites were preserved. This check excludes operational logs, email logs, and account deletion timing.
A newer LoopAware deployment remains a separate pending operation. It is not a prerequisite for this provider check.

1. Use the recorded scoped deletion and preservation acceptance on qualified LoopAware v1.1.9 under F003.
2. Confirm saved metadata and screenshots.
3. Preserve the restored exact `mobile` mapping in `resources.yml`.
4. Keep the archive outside application configuration. Preserve the current website, inputs, environment file, and execution policy.
5. Run selected-manifest validation, Governor, and final CI on the restored source.
6. After technical qualification, build and seal the signed AAB and IPA through the canonical lifecycle.
7. Complete required declarations and approved attestations before publication. Publish only those sealed artifacts.
   Record upload, processing, review, and public availability separately.
8. Keep F003 open until both public destinations are verified. Then complete the F002 website link work.

The external `allergy-mobile-declaration-exact.yml` archive preserves the removed mobile mapping.
Its exact mobile declaration is restored in the selected manifest. The archive remains evidence, not another deployment specification.
Current native qualification uses semantic identity, version, build, signing, and provider results.
Dated sections below preserve earlier observations and do not replace this current operation sequence.

## Remaining Work On October 1, 2026

The mobile shell, offline package, shared adapters, store exporter, artwork generator, and website link UI are implemented.
The latest recorded Android candidate reached Google Play as a draft release with three emulator screenshots.
That candidate predates the current restricted count contract. Public store availability remains unverified.
The current source uses version 1.0.1 and declares both mobile platforms in the selected manifest.
Historical references to absent mobile declarations, Xcode Cloud, or missing preparation records no longer describe this source.
Earlier Gateway limitations require a current contract verification before publication.

| Issue | Remaining result |
| --- | --- |
| F004 | Implementation and final CI passed on October 26, 2026. F003 retains production privacy qualification. |
| F001 | Complete uncovered software behavior and final package qualification. Record signed artifacts separately from code acceptance. |
| F003 | Complete production privacy qualification, store declarations, screenshots, candidate delivery, review, and public release. |
| F002 | Record verified public store URLs, update the catalog, publish the website, and verify its store links. |

The native game uses automatic aggregate LoopAware counts, automatic fonts, and parent feedback.
Browser Google Analytics remains outside the native data inventory.
The count site is `eaf3654a-9f9b-4e86-9262-558201a6e276`.
The live collector returned HTTP 204 on October 1, 2026, as recorded by B045.
The feedback site is `9931e62f-5a60-48e6-9e31-16de62f62e7d`.
B005 records September 7 configuration recovery and the real form in Chromium and WebKit without feedback submission.
The initial October 1 verifier failed before a provider request because its analytics constant was absent.
B047 removed that obsolete assertion and added controlled command coverage to CI.
The corrected live verifier received HTTP 200 and opened both forms in Chromium and WebKit without feedback submission.
B005, B046, and B047 are closed after final `make ci` passed in Docker.
The archive preserves their complete evidence and resolution records.
Automated browsers, simulators, and emulators are sufficient for device acceptance.
Browser evidence does not establish native WebView request or storage behavior.

1. Apply the F004 contract and complete the production privacy procedure in `PRIVACY-QUALIFICATION.md` before submission.
2. Complete uncovered F001 software behavior on the selected source.
3. Verify the current Gateway store delivery contract and signing inputs.
4. Run required validation on the final source and record its commit.
5. After an explicit release request, build and seal the current signed AAB and IPA through `make release`.
6. Verify artifact identifiers, versions, build numbers, signing results, and release receipts.
7. Prepare final screenshots and accurate store metadata, privacy declarations, and country selections.
8. After an explicit publication request, submit the sealed artifacts through the shared lifecycle.
9. Record upload, processing, review, and public availability separately for each store.
10. After F003 verifies a public destination, complete its F002 catalog and website publication steps.

I005 is closed after the Docker adapter, retry, private input, and process control tests passed on October 1.
Signed IPA acceptance remains pending as a separate release operation.
A simulator application verifies simulator behavior. It does not establish a signed IPA or App Store installation.
Public store installation can use available software evidence and publication receipts without a hardware prerequisite.
This tracker review does not execute a release, publication, or deployment operation.

## Website Privacy Publication On October 26, 2026

That bounded delivery selected only the website. Website v1.0.4 now serves the B052 notice.
The current manifest restores the exact archived mobile declaration after scoped LoopAware deletion qualification.
The native application source and its adapter tests remain in the repository.
Public `make verify-store-pages` passed for v1.0.4. The unchanged website deployment retry passed in 22.272 seconds.
Use the canonical lifecycle for subsequent signed artifacts. Keep artifact preparation separate from provider publication approval.
Keep Google Play production submission separate because it can start store review.
The support address is informational. Application qualification has no external mailbox retention requirement.
Optional adult feedback retains its separate provider contact, retention, and deletion contract.

## Privacy Implementation On October 1, 2026

F004 replaces P002 as the implementation issue. B048 is resolved. Final CI passed on October 26, 2026. P002 preserves the original decisions and earlier qualification observations.
`PRIVACY-QUALIFICATION.md` contains the current inventory, source evidence, and production procedure.
The current public text and native parent text use one source contract.
Native feedback requires adult agreement after the parent gate. Browser analytics starts with denied storage.
Game selection uses session memory, without persistent preferences. The previous persistent-storage description was incorrect.
F003 retains deployed logs, retention execution, feedback removal, native captures, and final store declarations.
Earlier P002 statements describe their recorded source and do not override the current contract.
The earlier Android candidate requires replacement with the current source before certification.

## Review Corrections On October 1, 2026

B044 restores the native iOS adapter for Gateway 5.0.0.
The installed Gateway accepted both schema 3 requests and the selected mobile resource.
The contract check stopped before build intent creation and signing.
Docker checks passed for native preparation, both adapters, and the production Apple bundle.
The current artifact preparation contains 76 native inputs.
Simulators, emulators, and automated browsers are sufficient for device acceptance.

B045 corrects the rejected aggregate count endpoint.
The feedback site returned HTTP 409 with `traffic_profile_conflict`.
The count endpoint now uses aggregate site `eaf3654a-9f9b-4e86-9262-558201a6e276`.
The live collector returned HTTP 204 from the native origin on October 1, 2026.
The generated package and both preparation records contain the corrected input.
`make test-mobile` passed in Docker after the correction.
Final `make ci` passed in Docker.

## Prepared Store Text

`mobile/store/listing.json` contains the English store text and reviewer instructions.
B046 corrected the descriptions and reviewer notes to describe automatic fonts, aggregate LoopAware counts, and guarded feedback.
The exporter integration tests reject native Google Analytics descriptions.
Google saved the current full description. Apple saved the current description and review notes.
Saved metadata remains separate from review submission and signed candidate acceptance.
The selected support contact is `support@mprlab.com`.
The public privacy page also supplies the support contact.

| Command | Result |
| --- | --- |
| `make store-listings` | Export fifteen text files and a digest record to `artifacts/store-listings`. |
| `make test-store-listings` | Verify exports, text limits, public destinations, and rejection of invalid metadata. |
| `make verify-store-pages` | Verify the live privacy and support page through Chromium in Docker. |

The exporter checks application names and identifiers against `mobile/app.json`.
It checks public destinations against the selected Pages resource.
It applies the Apple name, subtitle, promotional text, description, and keyword limits.
It applies the Google title, short description, and full description limits.
The exported record uses `publicationStatus: not-submitted`.

These files are preparation materials, not provider requests or publication receipts.
Review notes still identify the incomplete P002 verification.
Remove that incomplete-status text only after the verification passes.
The exporter does not assign an App Store ID, age rating, country approval, or privacy declaration.
It does not upload metadata or artifacts.

Official text references:

- [Apple app information](https://developer.apple.com/help/app-store-connect/reference/app-information/app-information/)
- [Apple platform version information](https://developer.apple.com/help/app-store-connect/reference/app-information/platform-version-information/)
- [Google app setup and store text](https://support.google.com/googleplay/android-developer/answer/9859152?hl=en)

## Gateway Baseline Before This Change

The inspected gateway commit is `b2764b233670183615ac9245cd4d1a6e29b73cb2`.
Its versionless manifest accepts `mobile_application` with `build_system: local` and application build script paths.
Android accepts `destination: google_play` with an `internal` or `production` track.
Apple accepts only `destination: testflight` with an `internal` track.
Apple also requires the verified numeric App Store application ID.

Gateway F007 owns explicit delivery goals. Gateway F008 owns public Apple delivery and store promotion.
The current Google production publisher can record submission before review or public activation.
Neither an Apple internal upload nor a Google submitted result proves the public goal of F003.
No internal destination substitutes for that goal.

The application manifest continues to declare the website only.
A public mobile declaration requires the accepted gateway delivery contract and verified store records.
No placeholder application ID or unsupported destination was added.
No application-owned store publisher was added.

The current shared builder accepts prepared native projects through `mobile-build-operation`.
The application adapter supplies identifiers, signing environment names, version, build number, and a preparation digest record.
The gateway owns native execution and artifact validation.
The current application preparation generates ignored native projects without the required preparation digest record.
F001 must connect those inputs to the shared builder before a store artifact can be sealed.
The release version must come from the gateway's Gix decision, not the development version in `app.json`.

## Account And Signing Inputs

The gateway reads publication credentials from `configs/.env.allergy-wheel` in this application repository.
`configs/allergy-wheel-publication.env.example` lists the four canonical assignment names.
The private file has an exact Git ignore rule and is excluded from the Docker context.
Use absolute paths for the referenced Apple key and Google service-account file.
Keep credential values out of source, command arguments, documentation, and chat.

The initial search found no publisher assignments in the application or gateway private inputs.
The later recovery found existing publisher inputs in the LoopAware repository.
The canonical application input now references those existing key files.
Apple returned HTTP 200 for app `6809568034` with bundle ID `com.mprlab.allergywheel`.
Apple also confirmed a saved review contact with phone, email, first name, and last name.

The Google service account authenticated but initially lacked access to Allergy Wheel.
The console now grants that account application-specific read, testing-release, and production-release permissions, with the required implied permissions.
The Google reviews API then returned HTTP 200 for `com.mprlab.allergywheel`.
These checks establish authentication and application read access. They do not establish a successful artifact upload.
The later console operation verified Apple ID `6809568034` for `com.mprlab.allergywheel`.
The later Google Play operation created application record `4974738121228216490` for the same package.

The host reports four valid code-signing identities.
That count does not establish the application's distribution team or provisioning profile.
The latest inventory found a Portal and an Android emulator. The emulator disconnected before installation.
No physical Apple device is connected.
No new signed artifact or physical-device acceptance result was produced during this preparation.

## Public Page And Provider Evidence

`make verify-store-pages` passed against `https://allergy.mprlab.com/privacy.html`.
Chromium verified HTTP 200, the exact current privacy text, and the support contact.
The page requested no external service and produced no script error.
This check does not establish a Pages lifecycle receipt or validate every game file on the live website.

The old LoopAware ID returned HTTP 404 with `unknown_site` from `https://loopaware-api.mprlab.com/public/widget-config`.
The signed-in dashboard contained no Allergy Wheel record.
The recovery created site `9931e62f-5a60-48e6-9e31-16de62f62e7d` with `support@mprlab.com` as its notification contact.
Its allowed origins are `https://allergy.mprlab.com` and `https://allergy-wheel-parents.invalid`.
Both origins now receive HTTP 200 for the new site configuration.
The website widget and both mobile LoopAware service URLs use the new ID in source.

`make verify-feedback` first failed with the old ID and HTTP 404.
After correction, the command opened the real form in Chromium and WebKit for both origins.
The check uses the website embed and generated parent document. It permits provider GET requests only.
The parent gate and service selection remained effective. No feedback was submitted.
These browser results do not establish native WebView acceptance or publication of the changed website source.
B003 retains failure and retry coverage. B005 retains native acceptance.

## Data Declaration Work

The selected store audience is ages six and older. The selected price is free.
The complete game has no advertisements, purchases, or account requirement.
The selected release scope is all available countries, with documented store restrictions when applicable.
These decisions do not determine store age ratings or establish country approval.

| Surface | Current source evidence | Required verification |
| --- | --- | --- |
| Game preferences | The selected allergen stays in session memory. | Verify native storage and outgoing requests on both platforms. |
| Google Analytics | The browser website loads the selected property with storage and advertisement consent denied. The native app excludes Google Analytics. | Verify actual requests, property settings, retention, deletion, and disclosure categories. |
| LoopAware analytics | The native source sends one empty startup request. LoopAware stores daily totals for up to 90 UTC calendar days. | Verify deployed settings, actual native requests, retention, and deletion. |
| LoopAware feedback | The corrected provider form opens in both browser engines. LoopAware retains submitted fields, IP, and User-Agent together. | Complete B005 native acceptance and verify the complete data contract. |
| External fonts | The native app contacts Google Fonts automatically. | Record actual request data and the applicable disclosure. |
| Support contact | The address is informational. The game sends no email or support correspondence. | Keep this external contact separate from native app collection. |

Apple restricts third-party analytics for child-directed apps and distinguishes a parental gate from legal consent.
See [Apple review guidelines 1.3 and 5.1.4](https://developer.apple.com/app-store/review/guidelines/).
Google requires accurate child-audience and data declarations, including collection through APIs and SDKs.
See [Google Play Families requirements](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en).

P002 cannot close from the current source inventory or controlled browser tests.
Keep the selected services while their compatibility is verified.
Do not submit a claim of no data collection, no tracking, or approved child-directed analytics without the corresponding evidence.

## Artwork And Screenshots

`make store-artwork` prepares the native icon and Google artwork from the existing wheel SVG.
Current native phone captures are usable for the required phone slots.
The required iPhone slot accepts 1206 by 2622 pixels.
The required 13-inch iPad initial selection capture is completed and saved in its Apple screenshot slot.
An owned iOS simulator supplied that asset. Additional phone selection, wheel, and result captures are optional.
Keep each capture with its platform, simulator or emulator, application version, build identifier, and selected source.
Use native captures for store device slots. Browser images remain layout evidence.

Use the current [Apple screenshot specifications](https://developer.apple.com/help/app-store-connect/reference/app-information/screenshot-specifications).
Google requires a 512 by 512 pixel store icon and a 1024 by 500 pixel feature graphic.
See [Google preview asset requirements](https://support.google.com/googleplay/android-developer/answer/9866151?hl=en).
The existing artwork has these dimensions. F003 retains the remaining store asset uploads.

## Earlier Completion Order

The October 1 operation sequence replaces this earlier sequence. Completed implementation steps remain recorded below.

1. Verify the store account records and signing identities with the canonical private inputs.
2. Use B005 automated browser evidence for feedback configuration and form behavior.
3. Complete P002 native request, storage, retention, and disclosure verification.
4. Complete F001 shared build integration, signed artifacts, artwork, and software acceptance.
5. Verify gateway F007 and F008 before the public mobile declaration.
6. Complete both store records, declarations, reviewer contacts, and release-country selections.
7. Run the Governor check and final `make ci` on the selected release source.
8. After an explicit production request, run `make release && make publish && make deploy` from the application repository.
9. Verify processing, review, public availability, and installation as separate results.
10. Supply each verified public destination to F002.

## Preparation Validation

The initial Docker integration test failed because the store exporter was absent.
The completed exporter passed its focused integration checks and produced fourteen text files with verified digests.
Final `make ci` passed, including browser, mobile, store text, Pages, dependency, and local command checks.
The separate live privacy and support check passed.
The Governor, tracker identifier, and mechanical documentation checks passed.
The producing agent reviewed the changed prose only.

F003 remains blocked on native acceptance, privacy verification, signed artifacts, and the gateway public-delivery contract.
The source changes remain uncommitted. No production lifecycle operation was run during this preparation.

## Console Operation On September 7, 2026

The owner requested F003 execution through the signed-in internal browser.
Both consoles showed the Vadym Tyemirov account.
The Google Play developer account is `5851682736224790825`.
The Apple developer team is `Z9ZW6HDGML`.

Apple registered the explicit bundle ID `com.mprlab.allergywheel`.
App Store Connect created Allergy Wheel with Apple ID `6809568034` and SKU `com.mprlab.allergywheel`.
The record uses iOS, English (U.S.), and limited user access.
The initial version is `1.0`, with status `Prepare for Submission`.
This store version is not a sealed release version.

The saved app information contains the subtitle from `mobile/store/listing.json` and the Games category.
The saved privacy URL is `https://allergy.mprlab.com/privacy.html`.
Apple accepted a zero-price schedule for 175 countries or regions.
All 175 countries or regions show `Available on App Release`.
The country selection also includes future countries or regions.
Mac and Apple Vision Pro distribution are disabled under the selected phone and tablet scope.
The app information page shows a Vietnam Game License notice and an inherited non-trader status.
The regional declaration review is incomplete.
The version description, keywords, and reviewer notes persisted after a page reload.
The review contact shows Vadym Tyemirov.
The API verified that the phone, email, first name, and last name are saved.
The earlier request for the review phone number is resolved.

After the owner continued, both Google creation declarations were checked.
Google Play created application record `4974738121228216490` for `com.mprlab.allergywheel`.
The record uses Allergy Wheel, English (United States), Game, and Free.
The console saved the privacy URL, no sign-in requirement, no ads, no government affiliation, and no financial features.
The console also saved the declaration that the game has no health features.
The game offers entertainment and discussion. It does not track diet, manage conditions, or provide medical guidance.
The declaration review used the [Google health feature definitions](https://support.google.com/googleplay/android-developer/answer/14738291).
The saved store settings use the Casual category, `support@mprlab.com`, and `https://allergy.mprlab.com/`.
The English listing draft contains the prepared short and full descriptions. A later visit verified those values.
The dashboard shows seven of eleven setup tasks complete.
The listing still requires its icon, feature graphic, and native screenshots.
Content ratings, target audience, and Data safety remain incomplete.
The content-rating form contains the support email and Game category. IARC terms acceptance awaits owner confirmation.
Before a content rating exists, the target-audience form disables ages below thirteen and shows an ESRB rating warning.
No audience choice was saved. The selected product audience remains age six and older.
The initial catalog included alcohol references. The later recipe revision and recalculated Apple rating replace that initial state.

The initial exact-name credential search found no publisher assignments in the application or gateway private inputs.
The later recovery established the canonical input and API access, as recorded above.

The gateway remains at `b2764b233670183615ac9245cd4d1a6e29b73cb2`, with F007 and F008 open.
Its Apple publisher accepts only the internal track.
The application remains at `2fb5db8e4f244e214fcf3f2566ef05016df0ef6b`, with existing uncommitted preparation changes.
The selected manifest declares the website only.

The repeated `make verify-store-pages` check passed.
The initial LoopAware check returned HTTP 404. The recovery above corrected the provider record and source ID.
F001, P002, B005 native acceptance, and gateway public Apple delivery still prevent store submission.
No artifact upload, review request, or public release occurred.

The Governor check and mechanical documentation checks passed for this update.
The language review covered the changed prose only.

## Native Recovery Validation

The corrected Android development APK and iOS simulator application built successfully.
Both artifact receipts identify version `1.0.0` and uncommitted source based on `2fb5db8e4f244e214fcf3f2566ef05016df0ef6b`.
The iOS simulator installed and launched the application. Its parent gate was visible.
Simulator coordinate input failed with `noWindowsAvailable`, so the native feedback form check did not complete.

The Android emulator disconnected before the installation command.
The native interaction check and signed store artifacts remain incomplete. Software environments are sufficient for device acceptance.

Final `make ci` passed with 69 source files, browser and mobile flows, dependency checks, store text, Pages, and local command checks.
The B003 failure and retry regressions passed.
The Governor check, mechanical documentation checks, and changed-prose review passed.
The recovery logs are under `artifacts/validation/b005-*`.
The source changes remain uncommitted. The corrected website source still requires publication.

## Signed Candidate Work

The owner restored the ages-six-and-older audience on September 7, 2026.
Mussels with Fries now uses lemon. Crispy Battered Cod replaces the earlier dish name and narrative reference.
The unused wine ingredient and emoji were removed.

The browser integration test first failed on alcohol references, then passed with the revised catalog.
Apple saved the recalculated 4+ rating for 172 countries or regions, with regional exceptions.
The displayed exceptions include ALL in Korea and 00+ in Vietnam. The earlier operating systems also show a global 4+ rating.

Google Play still disables ages below thirteen until the IARC questionnaire is completed.
Google IARC terms acceptance remains pending. The previously saved older age groups require revision.

Apple created active distribution profile `M89DTYG66U` for the existing bundle ID and installed certificate.
The profile expires on June 21, 2027. Its application identifier and distribution entitlements verified.
The private input contains the Apple signing references and a new application-specific Android upload key.
The key is stored under ignored `configs/signing` and remains outside the Docker context.

The native release plugin now uses separate Android release signing and gateway version inputs.
Apple metadata reads `MARKETING_VERSION` and `CURRENT_PROJECT_VERSION`.
The application adapter derives one build number from the sealed release timestamp.
The gateway seals that number before native execution and keeps it for an exact retry.
`make mobile-prepare-store` records 69 prepared native inputs after generation and CocoaPods installation.
The prepared inputs are source files for review. Native build caches remain excluded.

The selected manifest now declares the two production store destinations for signed candidate preparation.
The Apple declaration depends on the gateway candidate-submission changes in this task.
This declaration does not establish F003 public availability.
Gateway F007 delivery goals and the remaining F008 review and promotion operations remain open.

The native-generation, preparation, and application adapter integration tests passed after their expected initial failures.
No signed store artifact, native privacy acceptance, store upload, or public release is recorded by this work.

## Analytics Property Review

The signed-in console verified property `505158881`, stream `12163622416`, and measurement ID `G-5CDP19RY2Z`.
The property uses the existing `https://allergy.mprlab.com` web stream.
Event data retention is two months. User data retention is fourteen months, with reset after new activity enabled.
Enhanced measurement is enabled. Email redaction is active, and URL parameter redaction is inactive.

The review disabled Google signals, user-provided data collection, automatic user-data collection, and granular location and device data collection.
Advertising personalization is now allowed in zero of 307 regions.
These property changes retain standard analytics and agree with the selected child audience and no-advertising design.
The [Google advertising policy](https://support.google.com/analytics/answer/2700409) describes the additional collection from advertising features.

The deletion page has no existing requests and provides a control to schedule a request.
No data deletion was performed. This observation does not prove a completed deletion procedure.
The consent page reports inactive analytics and advertising consent signals for the existing web stream.
The console also reports no detected property issue. That status does not establish native consent or child-privacy acceptance.
P002 retains native requests, storage, retention, deletion, and disclosure verification.

The recipe revision passed `make ci` and `make mobile-prepare-store`.
The local command test now obtains the published address from Docker container data.
This change corrects the Compose `invalid IP:0` result for temporary ports.

## Remaining Release Boundary

Gateway `make lint` passes against the corrected working files.
The final `make test-published-deployment` run passed its provider and lifecycle integration tests.
Gateway `make ci` captures committed HEAD and still reports the existing HTTP redirect status-literal errors from that commit.
The full test process also reached the 599-second deadline.
The application and gateway changes require source review and committed-source validation before the signed release command.
The gateway Governor check also reports existing differences in its managed policy and plan files.
No signed artifact or publication operation ran during the recipe revision.

## Automatic Service Decision

The owner required fonts and analytics to start without a parental gate.
This decision replaces the earlier parent-only service design in this record.
The game loads Google Fonts automatically. A separate document starts Google Analytics and LoopAware analytics at application launch.
Only feedback requires the parent gate and feedback selection.
The separate analytics document cannot read game preferences. Analytics storage and advertising features remain disabled.
The parent screen has an expandable privacy section, and the modal uses its own safe-area provider.
The privacy source and reviewer instructions now describe these behaviors.
P002 retains provider and child-audience verification for the revised automatic collection.
The public privacy page and saved store notes require publication from the revised source.

The automatic-service tests passed, including offline play and unavailable analytics scripts.
The live LoopAware form opened in Chromium and WebKit. No feedback was submitted.
Both development artifacts built. The Android build first exposed an ambiguous Groovy version assignment, which was corrected in the source plugin.
The iOS simulator showed the game font and the corrected parent layout.
Simulator coordinate input returned `noWindowsAvailable`, so native form entry remains unverified.

Final `make ci` passed after the Android correction. The Governor and mechanical documentation checks passed.

## Store Preparation Continuation

The owner authorized the IARC agreement on September 7, 2026.
Google Play reports completed IARC ratings: Everyone in North America, PEGI 3 in Europe, and corresponding regional ratings.
The younger audience groups are now available. Ages six and older are selected in the incomplete audience form.
The next step requires a COPPA and GDPR compliance certification for the app and its services.
P002 retains the native request, storage, retention, and deletion evidence before that certification.
The [Google Play Families requirements](https://support.google.com/googleplay/android-developer/answer/9893335?hl=en) also apply to the selected mixed audience.

Both stores saved the corrected description for automatic fonts and analytics, with feedback behind the parent gate.
Apple saved the revised reviewer instructions. Google saved the wheel icon and feature graphic in its listing draft.
The native icon was blank. Native configuration now uses the existing game wheel from `mobile/assets/icon.png`.
`make store-artwork` renders the native icon and Google graphics from the existing SVG source.
Native preparation now copies the mobile assets into its container.
The preparation command and native generator test first failed when their input copies omitted the icon.
Both passed after their input copies included the assets. Preparation records 76 native inputs.
Both development builds and final application CI passed. No signed app archive was built or uploaded.
Git initially changed the Windows Gradle wrapper line endings when the file entered its index.
The file attribute now preserves its generated bytes. All 76 native and 57 game input digests match the staged source.

Simulator controls rejected interaction after a state refresh. Native interaction and final screenshot capture remain incomplete.
Signed releases still require source review and committed-source validation of the application and gateway.
The public privacy page still requires the revised source. P002 and F001 remain open.

Application preparation is in [pull request #134](https://github.com/MarcoPoloResearchLab/allergy_wheel/pull/134).
Apple candidate submission support is in [gateway pull request #363](https://github.com/MarcoPoloResearchLab/mprlab-gateway/pull/363).
Full gateway CI passed against source commit `856c40a17803438e966aaecfa9da4debcff63173`.
Both pull requests are ready for review. Source review, signed releases, and store acceptance remain separate requirements.
The signed-in LoopAware dashboard showed no visits for the new Allergy Wheel site on September 7, 2026.
The Admin and Traffic sections contained no retention control.
The [LoopAware privacy policy](https://loopaware.mprlab.com/privacy/) specifies retention while the account is active and deletion within 30 days after a request.
It says LoopAware does not knowingly collect personal information from children under 13.
P002 must verify the automatic analytics payload and permitted child use before the Google audience certification.
This policy review does not verify actual retention or deletion behavior.
