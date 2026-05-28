const { withDangerousMod } = require('@expo/config-plugins');
const fs = require('fs');
const path = require('path');

const PATCH = `
    # Xcode 26 compiles fmt 11 with stricter C++20 consteval checks.
    # Keep the workaround scoped to fmt; other React Native pods need C++20.
    installer.pods_project.targets.each do |target|
      next unless target.name == 'fmt'

      target.build_configurations.each do |config|
        config.build_settings['CLANG_CXX_LANGUAGE_STANDARD'] = 'c++17'
      end
    end
`;

module.exports = function withFmtCxx17(config) {
  return withDangerousMod(config, [
    'ios',
    async (config) => {
      const podfilePath = path.join(config.modRequest.platformProjectRoot, 'Podfile');
      let contents = fs.readFileSync(podfilePath, 'utf8');

      if (contents.includes("target.name == 'fmt'")) {
        return config;
      }

      const insertionPoint = "\n    # This is necessary for Xcode 14";
      if (!contents.includes(insertionPoint)) {
        throw new Error('Could not find Podfile post_install insertion point for fmt C++17 patch.');
      }

      contents = contents.replace(insertionPoint, `${PATCH}${insertionPoint}`);
      fs.writeFileSync(podfilePath, contents);

      return config;
    },
  ]);
};
