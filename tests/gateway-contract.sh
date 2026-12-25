#!/usr/bin/env bash
set -euo pipefail
test_image="$1"
repository="$2"
: "${FWD_TEST_ARCHIVE:?Select the published Gateway archive for this container platform}"
: "${FWD_TEST_VERSION:?Select the exact published Gateway version}"
docker run --rm --init --interactive \
    --volume "$FWD_TEST_ARCHIVE:/gateway-runtime.tar.gz:ro" \
    --volume "$repository/Makefile:/workspace/Makefile:ro" \
    --volume "$repository/tests:/workspace/tests:ro" \
    --volume "$repository/scripts:/workspace/scripts:ro" \
    --env FWD_TEST_VERSION "$test_image" bash -se <<'CONTAINER'
seed="$(mktemp -d)"
install="$(mktemp -d)"
trap 'rm -rf "$seed" "$install"' EXIT
mkdir -p "$install/application/.mprlab/deploy"
cat > "$install/application/.mprlab/deploy/resources.yml" <<'MANIFEST'
mprlab_resources:
  owner: allergy-runtime-fixture
  release:
    scheme: semver
  environment:
    private_inputs:
    - id: synthetic
      value: fixture
  lifecycle:
    ci:
      enabled: false
    defaults:
      timeouts:
        request: 30s
MANIFEST
tar -xzf /gateway-runtime.tar.gz -C "$seed"
"$seed/bin/fwd" install --version "$FWD_TEST_VERSION" \
    --archive /gateway-runtime.tar.gz --repo-root "$install/application" \
    --install-root "$install/install" --bin-root "$install/bin" --cache-root "$install/cache" > "$install/identity.json"
FWD_EXECUTABLE="$(node --input-type=module - "$install/identity.json" "$install/install" <<'IDENTITY'
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
const identity = JSON.parse(readFileSync(process.argv[2], 'utf8'));
assert.equal(identity.version, process.env.FWD_TEST_VERSION);
assert.match(identity.platform, /^linux-(amd64|arm64)$/);
process.stdout.write(join(process.argv[3], 'releases', identity.version, identity.platform, 'runtime/bin/fwd'));
IDENTITY
)"
export FWD_EXECUTABLE
node tests/release-entrypoint.mjs --captured-adapter
printf '%s\n' 'The installed FWD accepted the mobile fixture and supplied its captured signing inputs.'
CONTAINER
