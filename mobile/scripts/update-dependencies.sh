#!/usr/bin/env bash
# Select the latest stable Expo SDK and every package version that this SDK supports.
set -euo pipefail
# Do not select a package version until it has been public for three days.
export npm_config_min_release_age=3
npm install --ignore-scripts --save-prefix="~" expo@latest
./node_modules/.bin/expo install --fix -- --ignore-scripts
react_native_version=$(node --print "require('react-native/package.json').version")
npm install --ignore-scripts --save-dev --save-exact "@react-native/metro-config@$react_native_version" @react-native-community/cli@latest esbuild@latest
npm update --ignore-scripts
npm audit
