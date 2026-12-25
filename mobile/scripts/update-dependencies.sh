#!/usr/bin/env bash
# Select the latest stable Expo SDK and every package version that this SDK supports.
set -euo pipefail
# Do not select a third-party package version until it has been public for three days.
export npm_config_min_release_age=3
# `make mobile-check` requires the versions that Expo publishes, including a release from today.
sdk_packages=(expo 'expo-*' babel-preset-expo '@expo/*' react react-native '@react-native/*' react-native-safe-area-context react-native-webview hermes-compiler metro 'metro-*' ob1)
npm_config_min_release_age_exclude=$(printf '%s\n\n' "${sdk_packages[@]}")
export npm_config_min_release_age_exclude
npm install --ignore-scripts --save-prefix="~" expo@latest
./node_modules/.bin/expo install --fix -- --ignore-scripts
react_native_version=$(node --print "require('react-native/package.json').version")
# Each React Native release selects its CLI version in the official application template.
template_directory=$(mktemp -d)
trap 'rm -rf "$template_directory"' EXIT
npm pack "@react-native-community/template@~${react_native_version%.*}.0" --pack-destination "$template_directory" --silent
tar -xzf "$template_directory"/*.tgz -C "$template_directory"
react_native_cli_version=$(node --print "require('$template_directory/package/template/package.json').devDependencies['@react-native-community/cli']")
npm install --ignore-scripts --save-dev --save-exact "@react-native/metro-config@$react_native_version" "@react-native-community/cli@$react_native_cli_version" esbuild@latest
npm update --ignore-scripts
npm audit
