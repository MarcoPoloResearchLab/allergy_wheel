// @ts-check
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const buildScripts = ['build-mobile-android.sh', 'record-mobile-artifact.mjs'];
const generatedGame = 'mobile/generated/game.json';
const bundledGame = 'mobile/android/app/build/game.json';
const applicationPackage = 'artifacts/android/allergy-wheel-development.apk';

// Gradle reuses the JavaScript bundle when only generated JSON changes, unless --rerun directly follows the bundle task.
const gradleWithReusedBundle = `#!/usr/bin/env bash
set -euo pipefail
case " $* " in
    *" :app:createBundleDebugJsAndAssets --rerun "*) rerun_bundle=yes ;;
    *) rerun_bundle=no ;;
esac
case " $* " in
    *" :app:assembleDebug "*) ;;
    *) echo 'The build must assemble the debug APK.' >&2; exit 1 ;;
esac
mkdir -p app/build/outputs/apk/debug
if [ "$rerun_bundle" = yes ] || [ ! -f app/build/game.json ]; then
    cp ../generated/game.json app/build/game.json
fi
cp app/build/game.json app/build/outputs/apk/debug/app-debug.apk
`;

const fixture = await mkdtemp(join(tmpdir(), 'allergy-android-build-'));

/** Run the repository Android build script with the controlled Gradle command. */
function buildAndroid(environment = {}) {
    return spawnSync('bash', [join(fixture, 'scripts/build-mobile-android.sh')], {
        encoding: 'utf8',
        env: { ...process.env, ANDROID_HOME: join(fixture, 'android-sdk'), ...environment }
    });
}

/** Read a fixture file as text. */
function readFixture(path) {
    return readFile(join(fixture, path), 'utf8');
}

try {
    for (const directory of ['scripts', 'android-sdk', 'mobile/android', 'mobile/generated']) {
        await mkdir(join(fixture, directory), { recursive: true });
    }
    for (const name of buildScripts) await cp(resolve('scripts', name), join(fixture, 'scripts', name));
    await writeFile(join(fixture, 'mobile/app.json'), JSON.stringify({ expo: { version: '1.0.0' } }));
    await writeFile(join(fixture, 'mobile/generated/resources.json'), JSON.stringify({ resources: [] }));
    await writeFile(join(fixture, 'mobile/android/gradlew'), gradleWithReusedBundle);
    for (const command of [['init', '--quiet'], ['-c', 'user.name=Test', '-c', 'user.email=test@example.com', 'commit', '--quiet', '--allow-empty', '--message', 'Fixture']]) {
        const result = spawnSync('git', command, { cwd: fixture, encoding: 'utf8' });
        assert.equal(result.status, 0, result.stderr);
    }

    for (const html of ['first game', 'changed game']) {
        const game = JSON.stringify({ html });
        await writeFile(join(fixture, generatedGame), game);
        const result = buildAndroid();
        assert.equal(result.status, 0, result.stderr);
        assert.equal(await readFixture(bundledGame), game, `Gradle must bundle the ${html}`);
        assert.equal(await readFixture(applicationPackage), game, `The APK must contain the ${html}`);
    }
    console.info('The Android build packages the current game when only generated game data changes.');

    const missingSdk = buildAndroid({ ANDROID_HOME: join(fixture, 'missing-sdk') });
    assert.equal(missingSdk.status, 1);
    assert.match(missingSdk.stderr, /requires ANDROID_HOME/);
    console.info('The Android build rejects a missing Android SDK.');
} finally {
    await rm(fixture, { recursive: true, force: true });
}
