# Allergy Wheel

An interactive allergy wheel game rendered in the browser. The project ships with automated browser tests that validate
utility helpers, state transitions, and canvas-based integration scenarios.
On the quick game screen, players select their allergens.
A reminder shows the goal: spin the allergy wheel to win 10 hearts.

## Browser compatibility

| Browser | Minimum version | Release date       | Market share after release |
|---------|-----------------|--------------------|----------------------------|
| Chrome  | 84              | July 14, 2020      | 69.23%                     |
| Edge    | 84              | July 16, 2020      | 5.03%                      |
| Firefox | 90              | July 13, 2021      | 2.26%                      |
| Safari  | 14              | September 16, 2020 | 14.98%                     |

## Local development

Install Docker with Docker Compose v2 or later, Make, Bash, curl, and shasum.
Start the Docker engine before these commands.
Browser development and tests require no host Node or npm installation.
The first validation run downloads the test image and its locked dependencies.

| Command | Result |
| --- | --- |
| `make up` | Start the game at <http://127.0.0.1:8765>. |
| `make down` | Stop and remove the local game container and its network. |
| `make test` | Run the browser tests inside Docker. |
| `make test-menu` | Verify menu stories, filter icons, filter combinations, and responsive layouts in Docker. |
| `make test-local` | Verify startup, file responses, repeated startup, and shutdown. |
| `make check` | Validate JavaScript and JSON syntax, Compose configuration, and whitespace. |
| `make ci` | Run source, browser, mobile, dependency, Pages, and local server checks. |

Use `make up LOCAL_PORT=8766` to select a different port for a new local container.
Repeated startup preserves the existing container and its assigned port.
After a port or Compose configuration change, run `make down`, then run `make up` with the selected inputs.
The service binds to the local host only and mounts game files as read-only files.
Edit the source, then reload the browser to see changes.
The default Compose project is `allergy-wheel-local`.
If you set `COMPOSE_PROJECT_NAME`, use the same value for startup and shutdown.
The local command test uses a separate temporary project and an assigned port.
Its cleanup preserves the default local game and other projects.

## Browser-based tests

Run `make test` for the browser harness.
The test image contains Node, locked npm dependencies, and a matching Playwright browser.
Keep the Playwright image version and package lock version in agreement when updating dependencies.

The `scripts/run-browser-tests.mjs` helper starts a static server and loads `tests/index.html` in headless Chromium.
The helper reports a failure if a suite contains a failed test.
The `Unit tests` GitHub Actions workflow runs `make test` for every pull request and every push to `master`.

The runner also opens the real game page with its actual components and catalogs.
It verifies selection, manual and automatic stop, results, restart, mute, and menu navigation.
The store flow verifies Android, iPhone, iPadOS, unknown OS, and partial store availability.
It also checks the mobile privacy page.
The manual harness retains a visible report whose totals agree with its machine-readable result.

After `make up`, open <http://127.0.0.1:8765/tests/index.html> to inspect the manual report.
The full game and installation flows run through `make test`.

For governed changes, run the installed Governor normalizer with `--repo` set to this checkout and `--check`.
Then run `make ci` once after all changes are completed.
The application CI command does not require the local Governor skill installation.

## Mobile development

The Expo mobile shell reuses the game through a packaged WebView.
All game resources are local from the first installed launch.
The game is free, with no advertisements, purchases, or account requirement.
The selected toolchain supports Android 7.0 and later, and iOS 16.4 and later.

| Command | Result |
| --- | --- |
| `make test-mobile` | Verify packaged offline rounds, audio lifecycle, and parent controls in Docker. |
| `make mobile-check` | Verify Expo dependency compatibility in Docker. |
| `make mobile-audit` | Audit mobile runtime dependencies in Docker. |
| `make mobile-package` | Write embedded game and parent documents to `mobile/generated`. |
| `make mobile-dependencies` | Install locked native build dependencies through Docker. |
| `make mobile-prepare` | Generate Android and iOS projects from Expo configuration. |
| `make mobile-prepare-store` | Prepare native projects, offline content, and dependency versions before release. |
| `make test-native-release` | Verify generated release signing, scheme targets, and version inputs in Docker. |
| `make test-podfile-config` | Verify native property failures and explicit source dependencies through actual CocoaPods. |
| `make test-release-adapter` | Verify both native Gateway requests and exact retry identities in Docker. |
| `make test-gateway-contract` | Verify that both native requests select signing inputs that an installed published Gateway runtime captured. |
| `make mobile-native-check` | Verify the retained game and native source in the current checkout. |
| `make mobile-audit-build` | Audit all mobile runtime and build dependencies in Docker. |
| `make test-expo-fingerprint` | Verify native fingerprint sources, stable hashes, and nested ignore rules in Docker. |
| `make mobile-update-lock-packages MOBILE_LOCK_PACKAGES=joi` | Update the named package in the mobile lockfile through Docker. |
| `make test-tooling-audit` | Audit the browser test and game packaging dependencies in Docker. |
| `make test-native-preparation` | Verify native configuration and current game source packaging in Docker. |
| `make test-apple-bundle` | Rebuild the offline game and run the actual native JavaScript bundle phase in Docker. |
| `make mobile-android` | Build `artifacts/android/allergy-wheel-development.apk`. |
| `make test-mobile-android-build` | Verify in Docker that the Android build script packages changed game data. |
| `make mobile-ios` | Build the iOS simulator application under `artifacts/ios`. |
| `make install-android` | Install the development APK on the selected ADB device. |
| `make test-ios-simulator` | Install and launch the application in the booted iOS simulator. |
| `make test-pages` | Verify the selected Pages manifest, website artifact, and excluded development files. |
| `make store-listings` | Prepare store text and reviewer instructions under `artifacts/store-listings`. |
| `make store-artwork` | Render the existing wheel as native and Google Play artwork under `artifacts/store-artwork`. |
| `make test-store-listings` | Verify store text exports, length limits, and public destinations in Docker. |
| `make test-feedback-verifier` | Verify the feedback command with controlled provider responses in Chromium and WebKit. |
| `make verify-store-pages` | Verify the live privacy and support page in Docker. |
| `make test-privacy` | Verify denied browser storage, session selection, service requests, and adult feedback controls in Docker. |
| `make verify-privacy` | Record live packaged service requests in both browser engines without feedback submission. |
| `make privacy-disclosures` | Prepare the privacy contract, public text, and candidate store categories for operator review. |
| `make verify-feedback` | Open the live LoopAware form in Chromium and WebKit without a feedback submission. |

The selected audience is ages six and older. The catalog uses child-friendly recipes without beer or wine references.
Apple saved a calculated 4+ content rating. Google Play saved Everyone and PEGI 3 ratings after the IARC questionnaire.
The younger Google audience groups require the F003 production privacy certification under the F004 contract before their final save.

The native app icon is `mobile/assets/icon.png`, rendered from the existing wheel artwork.
Native preparation copies these assets into its container before Expo generates platform icons.

Store preparation records generated native source and embedded game data under `mobile`.
Build caches, private keys, and machine-local inputs remain excluded from Git.
`mobile/native-preparation.json` records application identifiers, native configuration, and dependency versions.
The iOS configuration explicitly selects React Native and Expo source dependencies from their locked versions.
The source selection overrides inherited prebuilt flags and remains unchanged when a prebuilt service is unavailable.
CocoaPods rejects missing or malformed native properties.
The application plugin removes absent test targets from the generated shared scheme.
Each native build packages the current captured game source after dependency installation.
Run `make mobile-prepare-store` after a native configuration or dependency change.
This command installs the locked host dependencies before CocoaPods prepares the native project.
It then runs `make test-podfile-config` with Ruby and CocoaPods on the native preparation host.
The four cases cover valid, missing, and malformed properties, plus an unavailable prebuilt service.
Commit the prepared inputs with their source changes before release.

The iOS bundle phase resolves the physical project directory before it selects the entry file.
This keeps the entry file inside the Metro project when Xcode uses a symbolic link for the temporary directory.

`scripts/build-store-artifact.mjs` supplies both native build requests to Gateway.
Both platform adapters use `mobile-build-operation` with request schema 3.
The selected manifest uses `build_system: local` and `.mjs` adapter paths.
iOS uses the prepared Xcode workspace on the build Mac. Gateway owns signing and provisioning.
The selected manifest declares `configs/.env.allergy-wheel` as its environment file.
Gateway captures the declared private inputs before it starts the adapter.
It imports the base64 PKCS#12 identity into a temporary keychain and uses API credentials for provisioning.
It removes its private files and keychain after the native build.
The iOS export method is `app-store-connect`. The declared export intent is `app-store`.
The adapter uses the allocated release version and a build number from the sealed UTC timestamp.
An exact retry retains both values.
The Android keystore stays under the ignored `configs/signing/` directory.
The native build uses the retained offline game and verifies source preparation before compilation.
Xcode Cloud is outside the iOS release contract.

The example file names both platform signing inputs and store API credentials.
The installed Gateway resolves the manifest inputs once.
The Android adapter reads its keystore path from that capture.
It validates the private file under the original application root.
The native Android process does not receive the GitHub token.

For runtime qualification, select the exact published Gateway version and its matching Linux archive:

```sh
FWD_TEST_VERSION="${FWD_VERSION:?select a published fwd version}" \
FWD_TEST_ARCHIVE="/absolute/path/fwd-${FWD_VERSION}-linux-arm64.tar.gz" \
make test-gateway-contract
```

Use the archive for the test container platform.
The test installs the archive in a temporary directory.
It uses public bootstrap capture and the physical runtime executable.
The test changes the selected file and process inputs after capture.
Both native requests must select only captured signing inputs.
The Gateway accepts its native build command only during a release, so the test records the build request.

Use `make release` to build and seal the native IPA and Android bundle.
Use `make publish` to submit the sealed artifacts to their declared stores.
An accepted build does not prove store review or public availability.
F003 retains those separate acceptance requirements.

Native builds require Node 22.19 or later on the build host.
Android also requires Android SDK 37, NDK 27.1.12297006, and Java 17 or later to start Gradle.
Gradle downloads and runs the JDK that `mobile/scripts/gradle-daemon-jvm.properties` selects, so the build does not depend on the Java version of the host.
Set `ANDROID_HOME` to the installed SDK directory.
The default macOS SDK path is `$HOME/Library/Android/sdk`.
iOS requires macOS, Xcode, an installed iOS simulator, Ruby, and CocoaPods.
The local iOS build used Xcode 27.3 with the iOS simulator SDK that it contains.
These native prerequisites are separate from Docker-only browser development.

To move to the latest stable Expo SDK, run `make mobile-update-dependencies`, then `make mobile-prepare-store`.
The update excludes third-party package versions that were published in the last three days.
It does not delay the Expo, React Native, and Metro packages, because `make mobile-check` requires the versions that Expo currently selects.
The Expo SDK selects the React Native, Gradle, Android Gradle Plugin, and Kotlin versions that it supports.

1. Run `make mobile-dependencies`.
2. Run `make mobile-prepare`.
3. Run `make mobile-android` or `make mobile-ios`.
4. Install the Android build in an emulator or run `make test-ios-simulator` in the booted simulator.
5. Complete the device acceptance checks in `.mprlab/MOBILE-READINESS.md`.

Each build writes an artifact receipt with its version, source commit, uncommitted-source indicator, and file digests.
Version `1.0.1` currently identifies a development build.
The Android APK uses a development signature.
The iOS output targets the simulator and cannot be installed on a physical iPhone.
These files are not store artifacts.
F001 records completed software acceptance, and F003 retains signed AAB and IPA production and public store delivery.

Keep changes in `mobile/app.json`, the config plugin, and the JavaScript sources.
Regenerate native projects after a native configuration change.
Do not edit generated `mobile/android` or `mobile/ios` files.
The mobile build does not use a development server, Expo account, or EAS.

Fonts load automatically in the game. Analytics starts automatically in a separate document at application launch.
Analytics scripts cannot read the selected allergen or game results from the game document.
Only feedback requires the parent gate, adult agreement by checkbox, and a separate feedback action. The parent screen keeps detailed privacy text in an expandable section.
The native modal has its own safe-area provider to keep controls below the device status area.
The feedback action stays pending until LoopAware supplies its launcher and contact form.
A script download alone does not establish readiness.
A script error or a 10-second initialization timeout shows a failure and permits another attempt.
The packaged mobile tests cover configuration responses of 403 and 404 with the actual widget script.
They also verify delayed readiness and a successful retry without a feedback submission.
The feedback verifier has separate controlled and live provider checks.
`make ci` includes the controlled check through the actual verifier and packaged parent document.
`make verify-feedback` uses the live provider and permits only GET requests without a feedback submission.
Its provider scripts use a separate document origin.
The mobile privacy page is `privacy.html`.
F004 supplies the shared privacy contract in `js/constants.js` and its client controls.
`js/core/gateway.js` queues denied browser consent before the external tag loads.
`js/ui/browserAnalytics.js` supplies the documented Google tag command queue.
The game keeps selected allergens and results only in session memory. It does not save persistent preferences.
`make test-privacy` verifies the actual game, shared privacy UI, and exported disclosure contract.
`make verify-privacy` writes phased requests and storage evidence to `artifacts/privacy-validation/native-requests.json`.
`make privacy-disclosures` exports policy text, the data inventory, and store review inputs to `artifacts/privacy-disclosures`.
F003 keeps the production checks in [.mprlab/PRIVACY-QUALIFICATION.md](.mprlab/PRIVACY-QUALIFICATION.md).
The gate and agreement do not establish legal parental consent or store acceptance.

## Website installation and publication

`data/mobile-stores.json` is the source for verified store destinations.
It links to the public Google Play and App Store listings, verified on December 25, 2026.
Set a value to `null` when its listing is not available. The website then omits that link.
The footer shows the store links on the selection and menu screens. They stay hidden during wheel play.
When both destinations exist, Android browsers show Google Play first. All other browsers show the App Store first.
The links use the official badge artwork in `assets/img` without modification.
Keep both badges at the same height, at least 40 pixels, with clear space of one-quarter of that height.
The privacy page contains the required trademark credits.
The browser game and mobile privacy link remain available.

The Pages manifest selects `gh-pages` and the existing `allergy.mprlab.com` domain.
Use lowercase owner and repository names in the manifest repository identifier.
The Pages test checks this identifier, the publication branch, and agreement with the published `CNAME`.
The live website uses `gh-pages`. Website v1.0.4 serves the current B052 privacy notice.
Public policy verification passed. The unchanged website deployment retry passed in 22.272 seconds.
I002 records the prepared publication contract.
Use the publication procedure in `.mprlab/MOBILE-READINESS.md` only after an explicit deployment request.
The repository `release`, `publish`, and `deploy` targets invoke the installed Gateway with an explicit application root.
Set `FWD_EXECUTABLE` to select its executable.
The selected manifest declares the website and the exact restored mobile store destinations.
Qualified LoopAware v1.1.9 passed approved synthetic site deletion and preservation of all 27 unrelated sites.
Signed artifacts, Google child audience certification, provider publication, review, and public store availability remain separate operations.
Apple privacy publication has user approval but remains unverified.

F003 preparation and current store blockers are recorded in `.mprlab/STORE-READINESS.md`.
The store text source is `mobile/store/listing.json`.
The exported descriptions and reviewer notes describe automatic fonts, aggregate LoopAware counts, and guarded feedback.
The exporter integration tests reject native Google Analytics descriptions.
The store publisher uses the private inputs captured from the selected manifest.
The corresponding example file lists the required names without credential values.
The store text export does not upload content or prove submission readiness.

## View navigation

`js/ui/navigation.js` controls one header button through the composition root in `js/core/app.js`.
The button shows `Menu` in the game and `Game` in the menu.
The `Game` action returns to the previous game screen.
If a round ends during a menu visit, its result appears when the player returns to the game.
Each destination has an icon before its label.
The audio button shows a speaker with sound waves or a cross when muted.

## Menu layout

At widths through 1100 pixels, each story occupies a full-width section below its dish details.
Wider screens use four table columns with explicit widths.
Ingredient filters use the same food icons as dish ingredients.
A separate checkmark identifies each selected filter.

`make test-menu` covers the website and generated mobile package in Chromium and WebKit.
The cases include both fonts, combined filters, empty results, clear actions, and open filters across the layout boundary.

## Dynamic allergen summary

The crawler-friendly food allergy summary that appears on the first screen is now rendered in the browser with the live
catalogs. Whenever entries in `data/allergens.json`, `data/dishes.json`, or the ingredient mappings change, simply
reload the page and the summary updates automatically. A static `<noscript>` block remains in place for SEO crawlers
without JavaScript support.

## Avatar customization

Players can personalize the result card by choosing from six built-in avatars: Sunny Girl, Curious Girl, Adventurous
Boy, Creative Boy, T-Rex, and Triceratops. The currently selected avatar is displayed in the header toggle button and on
the allergy result card during the reveal sequence.

To change avatars, click the avatar button in the header to open the selector menu. Choosing any option updates the
header image immediately and closes the menu.
The saved selection keeps the same avatar on the reveal card until the player selects another option.

## License

This project is proprietary software. All rights reserved by Marco Polo Research Lab.
See the [LICENSE](./LICENSE) file for details.
