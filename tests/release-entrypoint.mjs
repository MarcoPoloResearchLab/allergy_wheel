// @ts-check
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, copyFile, writeFile, readFile, realpath, rm } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

if (process.argv[2] === '--captured-adapter') {
    for (const platform of ['android', 'ios']) await testCapturedAdapter(platform);
}
else await testMakeEntrypoints();

async function testMakeEntrypoints() {
const fixtureRoot = await mkdtemp(join(tmpdir(), 'allergy-release-entrypoint-'));
try {
    const applicationRoot = join(fixtureRoot, 'application with spaces');
    const receiptPath = join(fixtureRoot, 'gateway.json');
    await mkdir(join(applicationRoot, 'configs'), { recursive: true });
    await copyFile(resolve('Makefile'), join(applicationRoot, 'Makefile'));
    const initialized = spawnSync('git', ['init', '--quiet', applicationRoot], { encoding: 'utf8' });
    assert.equal(initialized.status, 0, initialized.stderr);
    // This file must never execute. The selected manifest owns private inputs.
    await writeFile(join(applicationRoot, 'configs/.env.allergy-wheel'), 'exit 79\n');
    for (const target of ['release', 'publish', 'deploy']) {
        await writeFile(join(applicationRoot, target), `
const fs = require('node:fs');
fs.writeFileSync(process.env.TEST_GATEWAY_RECEIPT, JSON.stringify({
    args: process.argv.slice(1), ci: process.env.CI,
    signing: process.env.ALLERGY_WHEEL_ANDROID_KEYSTORE,
    git: Object.fromEntries(Object.entries(process.env).filter(([name]) => name.startsWith('GIT_CONFIG_'))),
    stdin: fs.readFileSync(0, 'utf8')
}));
process.exit(Number(process.env.TEST_GATEWAY_EXIT || 0));
`);
        const result = spawnSync('make', ['--no-print-directory', target], {
            cwd: applicationRoot, input: 'operator input must not reach Gateway', encoding: 'utf8',
            env: { ...process.env, FWD_EXECUTABLE: process.execPath,
                TEST_GATEWAY_RECEIPT: receiptPath, ALLERGY_WHEEL_ANDROID_KEYSTORE: 'ambient input',
                GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'fixture.key', GIT_CONFIG_VALUE_0: 'operator value' }
        });
        assert.equal(result.status, 0, result.stderr);
        const receipt = JSON.parse(await readFile(receiptPath, 'utf8'));
        assert.deepEqual(receipt.args, [join(applicationRoot, target), '--app-root', applicationRoot]);
        assert.equal(receipt.ci, '1');
        assert.equal(receipt.stdin, '');
        assert.equal(receipt.signing, 'ambient input');
        assert.deepEqual(receipt.git, { GIT_CONFIG_COUNT: '1', GIT_CONFIG_KEY_0: 'fixture.key', GIT_CONFIG_VALUE_0: 'operator value' });
        const failed = spawnSync('make', ['--no-print-directory', target], {
            cwd: applicationRoot, encoding: 'utf8',
            env: { ...process.env, FWD_EXECUTABLE: process.execPath,
                TEST_GATEWAY_RECEIPT: receiptPath, TEST_GATEWAY_EXIT: '47' }
        });
        assert.notEqual(failed.status, 0);
        assert.match(failed.stderr, /Error 47/);
    }
    console.info('Lifecycle Make commands use the installed Gateway and preserve its input authority.');
} finally {
    await rm(fixtureRoot, { recursive: true, force: true });
}

}

/** Qualify the actual adapter with the installed runtime and a real input capture. */
async function testCapturedAdapter(platform) {
    const root = await realpath(await mkdtemp(join(tmpdir(), 'allergy-captured-adapter-')));
    try {
        const gateway = process.env.FWD_EXECUTABLE;
        assert.ok(gateway, 'Select the installed Gateway executable.');
        await mkdir(join(root, '.mprlab/deploy'), { recursive: true });
        await mkdir(join(root, 'configs/signing'), { recursive: true });
        await mkdir(join(root, 'scripts'));
        for (const name of ['build-store-artifact.mjs', 'repository-signing-file.mjs', 'native-build-process.mjs']) {
            await copyFile(resolve('scripts', name), join(root, 'scripts', name));
        }
        await mkdir(join(root, 'mobile'));
        await copyFile(resolve('mobile/app.json'), join(root, 'mobile/app.json'));
        for (const name of ['package.json', 'package-lock.json', 'scripts/verify-native-release.mjs', 'android/gradlew', 'android/app/build.gradle',
            'ios/Podfile', 'ios/Podfile.lock', 'index.js', 'ios/AllergyWheel.xcworkspace/contents.xcworkspacedata']) {
            const path = join(root, 'mobile', name);
            await mkdir(resolve(path, '..'), { recursive: true });
            await writeFile(path, name.endsWith('.json') ? '{"type":"module"}\n' : 'native request decoder fixture');
        }
        const selected = join(root, '.mprlab/deploy/.env');
        const signing = join(root, 'configs/signing/selected.keystore');
        await writeFile(signing, 'synthetic signing boundary');
        const names = ['ALLERGY_WHEEL_ANDROID_KEYSTORE', 'ALLERGY_WHEEL_ANDROID_KEY_ALIAS',
            'ALLERGY_WHEEL_ANDROID_KEY_PASSWORD', 'ALLERGY_WHEEL_ANDROID_STORE_PASSWORD',
            'ALLERGY_WHEEL_APPLE_TEAM', 'ALLERGY_WHEEL_APPLE_PROFILE', 'ALLERGY_WHEEL_APPLE_IDENTITY',
            'ALLERGY_WHEEL_APPLE_CERTIFICATE', 'ALLERGY_WHEEL_APPLE_CERTIFICATE_PASSWORD',
            'APP_STORE_CONNECT_API_KEY_ID', 'APP_STORE_CONNECT_API_ISSUER_ID', 'APP_STORE_CONNECT_API_KEY_PATH'];
        await writeFile(selected, names.map(name => `${name}=${name === 'ALLERGY_WHEEL_ANDROID_KEYSTORE' ? signing : 'synthetic-input'}\n`).join(''));
        await writeFile(join(root, '.mprlab/deploy/resources.yml'), `mprlab_resources:
  owner: allergy-capture-fixture
  release:
    scheme: semver
  environment:
    source: .mprlab/deploy/.env
    private_inputs:
${names.map(name => `    - id: ${name.toLowerCase().replaceAll('_', '-')}\n      variable: ${name}\n`).join('')}  artifacts:
    mobile:
    - id: mobile
      source: mobile
      build_system: local
      build:
        android: scripts/build-store-artifact.mjs
        ios: scripts/build-store-artifact.mjs
      android:
        package_name: com.mprlab.allergywheel
      ios:
        bundle_identifier: com.mprlab.allergywheel
        export_intent: app-store
  lifecycle:
    ci:
      enabled: false
    defaults:
      timeouts:
        request: 30s
    operations:
${['app-deploy', 'app-publish', 'app-release'].map(name => `    - name: ${name}
      polling:
        attempt_limit: 2
        initial: 1s
        maximum: 1s
        increment: 1s
        multiplier: 1
`).join('')}`);
        const validated = spawnSync(gateway, ['app-validate', '--app-root', root], { input: '', encoding: 'utf8' });
        assert.equal(validated.status, 0, validated.stdout + validated.stderr);
        assert.deepEqual(JSON.parse(validated.stdout).native_platforms, ['android', 'ios']);

        // FWD accepts its native build command only during a live release. Node therefore represents
        // FWD for the adapter: signing input reads go to the installed FWD, and the build request is recorded.
        await writeFile(join(root, 'private-environment-operation'), `
const { spawnSync } = require('node:child_process');
const gateway = process.env.TEST_INSTALLED_GATEWAY;
const result = spawnSync(gateway, ['private-environment-operation'], {
    stdio: 'inherit', env: { ...process.env, FWD_EXECUTABLE: gateway }
});
process.exit(result.status ?? 1);
`);
        await writeFile(join(root, 'mobile/mobile-build-operation'), `
let body = '';
process.stdin.on('data', data => body += data);
process.stdin.on('end', () => process.stdout.write(JSON.stringify({
    request: JSON.parse(body), keystore: process.env.ALLERGY_WHEEL_ANDROID_KEYSTORE
})));
`);
        const runner = join(root, 'run.mjs');
        const output = join(root, platform === 'android' ? 'android.aab' : 'ios.ipa');
        await writeFile(runner, `
import assert from 'node:assert/strict';
import { writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
const root = ${JSON.stringify(root)};
const gateway = process.env.FWD_EXECUTABLE;
writeFileSync(${JSON.stringify(selected)}, 'ALLERGY_WHEEL_ANDROID_KEYSTORE=changed-file-value\\n');
const adapter = spawnSync(process.execPath, [${JSON.stringify(join(root, 'scripts/build-store-artifact.mjs'))},
    '--mobile-dir', ${JSON.stringify(join(root, 'mobile'))}, '--output', ${JSON.stringify(output)},
    '--release-timestamp', '2026-09-07T20:00:00Z'], {
    env: { ...process.env, FWD_EXECUTABLE: process.execPath, TEST_INSTALLED_GATEWAY: gateway, MPRLAB_APP_ROOT: root,
        ALLERGY_WHEEL_ANDROID_KEYSTORE: '/changed-process-value', MPRLAB_ARTIFACT_VERSION: 'v1.2.3' },
    input: '', encoding: 'utf8'
});
assert.equal(adapter.status, 0, adapter.stderr);
const { request, keystore } = JSON.parse(adapter.stdout);
const selectors = request.platform === 'android' ? request.android.signing_environment :
    [...Object.entries(request.ios).filter(([name]) => name.endsWith('_environment')).map(([, value]) => value),
        ...Object.values(request.ios.provisioning)];
// The native builder resolves each selector from the same capture.
const captured = spawnSync(gateway, ['private-environment-operation'], {
    cwd: root, encoding: 'utf8', input: JSON.stringify({ root, keys: selectors, scope: 'provider' })
});
assert.equal(captured.status, 0, captured.stderr);
process.stdout.write(JSON.stringify({ request, keystore, inputs: JSON.parse(captured.stdout) }));
`);
        const result = spawnSync(gateway, ['bootstrap-run', '--repo-root', root, '--operation', 'app-release', '--', process.execPath, runner], {
            cwd: root, input: '', encoding: 'utf8', env: { ...process.env, FWD_EXECUTABLE: gateway }
        });
        assert.equal(result.status, 0, result.stderr);
        const { request, keystore, inputs } = JSON.parse(result.stdout);
        assert.equal(request.platform, platform);
        assert.equal(request.output, output);
        const expected = platform === 'android' ? names.slice(0, 4) : names.slice(4);
        assert.deepEqual(inputs, Object.fromEntries(expected.map(name =>
            [name, name === 'ALLERGY_WHEEL_ANDROID_KEYSTORE' ? signing : 'synthetic-input'])));
        if (platform === 'android') assert.equal(keystore, signing, 'The build must receive the captured keystore path.');
        console.info(`Actual ${platform} adapter reads the captured signing inputs after file and ambient changes.`);
    } finally {
        await rm(root, { recursive: true, force: true });
    }
}
