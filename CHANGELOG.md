# Changes

## [4.1.0](https://github.com/prantlf/setup-v-action/compare/v4.0.0...v4.1.0) (2026-12-15)

### Features

* Allow using annotated or normal tag names as input version ([32f20a7](https://github.com/prantlf/setup-v-action/commit/32f20a7d2249845baabf4891091b47ac44f4f25b))

### Bug Fixes

* Fix getting version of new compiler ([b8544d4](https://github.com/prantlf/setup-v-action/commit/b8544d4406fa768744f67af0b60b3bde7c704b02))
* Retain GNUmakefile Makefile makev.bat ([5a27765](https://github.com/prantlf/setup-v-action/commit/5a277655536119b3179da2b45f3d551499631f8c))
* Fix getting date of a raw commit ([b4749cd](https://github.com/prantlf/setup-v-action/commit/b4749cdfca2cc5ed05cd8dde54170dcb082d1fbb))
* Fix branch name computation ([ffb18c0](https://github.com/prantlf/setup-v-action/commit/ffb18c03254bb6295688d11a366f8f99ed4106b3))
* Use ditto instead of unzip on mac ([3ae1051](https://github.com/prantlf/setup-v-action/commit/3ae1051be6a007e53a26e9da69f448a0e395b002))
* Support makev.bat on windows ([38cf316](https://github.com/prantlf/setup-v-action/commit/38cf3168d9b35c969c2d5f25438e96a952b10594))

## [4.0.0](https://github.com/prantlf/setup-v-action/compare/v3.0.0...v4.0.0) (2026-07-19)

### Features

* Switch the default version from weekly to latest ([32d422a](https://github.com/prantlf/setup-v-action/commit/32d422a3d4d9c364fb8f4bf5be712f143b91ccbe))

### BREAKING CHANGES

The default V version is latest from now on. If you
need to install the most recent weekly version set the version property
to `weekly`. At least for 0.5 releases, they're more recent that the
weekly versions, whcih stopped being released.

## [3.0.0](https://github.com/prantlf/setup-v-action/compare/v2.3.3...v3.0.0) (2026-07-18)

### Features

* Upgrade to Node.js 24 ([d187c7a](https://github.com/prantlf/setup-v-action/commit/d187c7a489181113adccc5df613fbf0af31b323b))

### Bug Fixes

* Use native YAML booleans ([b619eb6](https://github.com/prantlf/setup-v-action/commit/b619eb606d4c33a6d2f0da9b79620cef814be5f7))

### BREAKING CHANGES

The minimum supported version of Node.js is 24
and the module format is ESM.

## [2.3.3](https://github.com/prantlf/setup-v-action/compare/v2.3.2...v2.3.3) (2024-05-07)

### Bug Fixes

* Upgrade dependencies ([9cad2ad](https://github.com/prantlf/setup-v-action/commit/9cad2adc9eb4fdfa1a4850238b7949e342823978))
* Compute commit hash if taarget_commitish is a branch ([826030d](https://github.com/prantlf/setup-v-action/commit/826030dd77060c3c8ff01175731c32c7d10a754f))
* Update built files ([bd1c246](https://github.com/prantlf/setup-v-action/commit/bd1c246516775bd6692b252e1c2eac4140476a83))

## [2.3.2](https://github.com/prantlf/setup-v-action/compare/v2.3.1...v2.3.2) (2023-12-15)

### Bug Fixes

* Ensure v.mod in the v directory ([e7b6cf1](https://github.com/prantlf/setup-v-action/commit/e7b6cf1ee7d30b773a677d41e2ddd73d182af9e5))
* Update built files ([e5c901f](https://github.com/prantlf/setup-v-action/commit/e5c901fec510883951eeda557456d30915bf6efe))

## [2.3.1](https://github.com/prantlf/setup-v-action/compare/v2.3.0...v2.3.1) (2023-12-11)

### Bug Fixes

* Fix assignment to constant variable ([be6cc58](https://github.com/prantlf/setup-v-action/commit/be6cc58b6ee0650691536864b7a3cd243d4e00e6))
* Update built files ([4f292e6](https://github.com/prantlf/setup-v-action/commit/4f292e6e829a16f9f3325af89e9f035548f7a285))

# [2.3.0](https://github.com/prantlf/setup-v-action/compare/v2.2.1...v2.3.0) (2023-12-11)

### Bug Fixes

* Update built files ([7025a97](https://github.com/prantlf/setup-v-action/commit/7025a9722ce5e384579e38602afbf77187100b5f))

### Features

* Allow setting the directory for the local modules ([4f9f940](https://github.com/prantlf/setup-v-action/commit/4f9f9402bf20085ba9926b23fb809194b40ba789))
* Prefer src/modules for local modules if src exists ([e07870e](https://github.com/prantlf/setup-v-action/commit/e07870e50c4be5264393d23139353561fa080b9c))

## [2.2.1](https://github.com/prantlf/setup-v-action/compare/v2.2.0...v2.2.1) (2023-12-11)

### Bug Fixes

* Pass the full process env to v install ([17779db](https://github.com/prantlf/setup-v-action/commit/17779dbde8d13252096666fa63d9d3925627d71f))
* Update built files ([bdde553](https://github.com/prantlf/setup-v-action/commit/bdde553c8c6ebfaf8bc34220d96e4df5c8d09398))

# [2.2.0](https://github.com/prantlf/setup-v-action/compare/v2.1.1...v2.2.0) (2023-12-11)

### Bug Fixes

* Update built files ([46f7a86](https://github.com/prantlf/setup-v-action/commit/46f7a86ba4e0576aee4179d82f1cb4213e30c8b3))

### Features

* Allow installing dependencies to a local directory ([17f43f7](https://github.com/prantlf/setup-v-action/commit/17f43f76e232406a7da24fd8b37cca258ccfdae0))

## [2.1.1](https://github.com/prantlf/setup-v-action/compare/v2.1.0...v2.1.1) (2023-12-11)

### Bug Fixes

* Update built files ([16005bc](https://github.com/prantlf/setup-v-action/commit/16005bcc53ad972624ebec6fbd3c739b238d9871))

# [2.1.0](https://github.com/prantlf/setup-v-action/compare/v2.0.6...v2.1.0) (2023-12-11)

### Features

* Install dependencies with verbose logging in debug mode ([a72d8d1](https://github.com/prantlf/setup-v-action/commit/a72d8d1a2dff28617414ed2572365cf7578f219d))

## [2.0.6](https://github.com/prantlf/setup-v-action/compare/v2.0.5...v2.0.6) (2023-12-03)

### Bug Fixes

* Support different architecture suffixes introduced for macos ([2c88798](https://github.com/prantlf/setup-v-action/commit/2c8879836142a29d7f5262dec88c5ab10bbeba59))
* Update built files ([655d052](https://github.com/prantlf/setup-v-action/commit/655d05279e9b0d2baa0ecefa443b9b8db270639a))

## [2.0.5](https://github.com/prantlf/setup-v-action/compare/v2.0.4...v2.0.5) (2023-10-27)

### Bug Fixes

* Update built files ([f35f70d](https://github.com/prantlf/setup-v-action/commit/f35f70d9363653a4f6802e61c77cc9e0f54f2fff))

## [2.0.4](https://github.com/prantlf/setup-v-action/compare/v2.0.3...v2.0.4) (2023-10-27)

### Bug Fixes

* Add URL to the failed request error message ([3b31417](https://github.com/prantlf/setup-v-action/commit/3b3141703fcf81fb8dd07ed5470a76d0f7a1a043))

## [2.0.3](https://github.com/prantlf/setup-v-action/compare/v2.0.2...v2.0.3) (2023-10-27)

### Bug Fixes

* Wait 5-10s between failing network requet attempts ([3eb4749](https://github.com/prantlf/setup-v-action/commit/3eb47490cd2f658e68fbc4ad27fb702db2c5009d))

## [2.0.2](https://github.com/prantlf/setup-v-action/compare/v2.0.1...v2.0.2) (2023-10-21)

### Bug Fixes

* Support both tags X.Y.Z and vX.Y.Z ([9455628](https://github.com/prantlf/setup-v-action/commit/9455628ad89537a2af6b631ec61065b68920cfaf))

## [2.0.1](https://github.com/prantlf/setup-v-action/compare/v2.0.0...v2.0.1) (2023-10-19)

### Bug Fixes

* Upgrade dependencies ([7c75831](https://github.com/prantlf/setup-v-action/commit/7c758317da80b56b3a9cf8600da0c747c265b3aa))

## [2.0.0](https://github.com/prantlf/setup-v-action/compare/v1.4.8...v2.0.0) (2023-10-19)

### Chores

* Bump Node.js version from 16 to 20 ([b102c1e](https://github.com/prantlf/setup-v-action/commit/b102c1ef05bb72c8959efd84f482b2a4284d7af3))

### BREAKING CHANGES

* Although I do not know what could break, because this action
runs with its own Node.js version, such change in the build environment might
break something unexpectedly. For example, Node.js prefers IPV6 to IPV4a since
17. However, there are no known problems or migration steps necessary.

## [1.4.8](https://github.com/prantlf/setup-v-action/compare/v1.4.7...v1.4.8) (2023-09-16)

### Bug Fixes

* Remove emergency logging ([d335abf](https://github.com/prantlf/setup-v-action/commit/d335abfd7def4daf9214a8080066221f67e2d210))

## [1.4.7](https://github.com/prantlf/setup-v-action/compare/v1.4.6...v1.4.7) (2023-09-16)

### Bug Fixes

* Execute make.bat on windows using spawn ([a22fc94](https://github.com/prantlf/setup-v-action/commit/a22fc94c13d66da1925134de83353092bd3aa7f8))

## [1.4.6](https://github.com/prantlf/setup-v-action/compare/v1.4.5...v1.4.6) (2023-09-16)

### Bug Fixes

* Call make.bat on windows ([fca2c43](https://github.com/prantlf/setup-v-action/commit/fca2c43d7cf1242d671c34d2bca722caf2f273ad))
* Move the whole downloaded v directory on windows ([2a79071](https://github.com/prantlf/setup-v-action/commit/2a7907156a433ca7c08b17601715d87765e574f1))

## [1.4.5](https://github.com/prantlf/setup-v-action/compare/v1.4.4...v1.4.5) (2023-06-14)

### Bug Fixes

* Fix dependency check ([b6c2e18](https://github.com/prantlf/setup-v-action/commit/b6c2e18484159ee76322ecc0a3b858d0af643a2c))

## [1.4.4](https://github.com/prantlf/setup-v-action/compare/v1.4.3...v1.4.4) (2023-06-14)

### Bug Fixes

* Look for the manifest in the workspace ([4c9489e](https://github.com/prantlf/setup-v-action/commit/4c9489e54799b3f229c954a665463a4b4e46af90))

## [1.4.3](https://github.com/prantlf/setup-v-action/compare/v1.4.2...v1.4.3) (2023-06-14)

### Bug Fixes

* Retry network requests if they fail ([71a508d](https://github.com/prantlf/setup-v-action/commit/71a508de215d5833eec5378f8e280f80e8b1f5ef))

## [1.4.2](https://github.com/prantlf/setup-v-action/compare/v1.4.1...v1.4.2) (2023-06-14)

### Bug Fixes

* Enable outputs ([ffc265b](https://github.com/prantlf/setup-v-action/commit/ffc265be7cf719c05f0dbd6865548178331d20d6))
* Simplify reading boolean inputs ([13fea1b](https://github.com/prantlf/setup-v-action/commit/13fea1bd67a546a3f3aba357eb199ef46a9847be))

## [1.4.1](https://github.com/prantlf/setup-v-action/compare/v1.4.0...v1.4.1) (2023-06-13)

### Bug Fixes

* Fix default values of boolean flags ([f8ba659](https://github.com/prantlf/setup-v-action/commit/f8ba6592228d3590a738958e513b66fbf5057fab))

# [1.4.0](https://github.com/prantlf/setup-v-action/compare/v1.3.0...v1.4.0) (2023-06-13)

### Features

* Allow specifying the token using inputs ([1838820](https://github.com/prantlf/setup-v-action/commit/1838820b648e009914d59cedf4fff01b46c506cc))
* Install module dependencies automatically ([54c865d](https://github.com/prantlf/setup-v-action/commit/54c865df9ffbba38e347c6ae28085ef96ae39a32))

# [1.3.0](https://github.com/prantlf/setup-v-action/compare/v1.2.3...v1.3.0) (2023-06-12)

### Features

* Build V from sources ([8bb9ac3](https://github.com/prantlf/setup-v-action/commit/8bb9ac34a14ec7a61b3318b9549fd47ba2984a66))

## [1.2.3](https://github.com/prantlf/setup-v-action/compare/v1.2.2...v1.2.3) (2023-06-12)

### Bug Fixes

* Do not rewrite compiler files ([6573527](https://github.com/prantlf/setup-v-action/commit/65735270d795986b6d86d9224946e144b77b1175))

## [1.2.2](https://github.com/prantlf/setup-v-action/compare/v1.2.1...v1.2.2) (2023-06-12)

### Bug Fixes

* Ensure files needed by the compiler ([34d5b11](https://github.com/prantlf/setup-v-action/commit/34d5b114b899ccc19068ed903b842d38fd668648))

## [1.2.1](https://github.com/prantlf/setup-v-action/compare/v1.2.0...v1.2.1) (2023-06-12)

### Bug Fixes

* Move the directory with the V compiler out of the repo ([fdeafc0](https://github.com/prantlf/setup-v-action/commit/fdeafc016240f951e8d9b346e7c88ece41806a4f))

# [1.2.0](https://github.com/prantlf/setup-v-action/compare/v1.1.2...v1.2.0) (2023-06-12)

### Features

* Add more logging ([2b1b717](https://github.com/prantlf/setup-v-action/commit/2b1b7178c8f3766d4009f6ac87f2bbc145a180c0))

## [1.1.2](https://github.com/prantlf/setup-v-action/compare/v1.1.1...v1.1.2) (2023-06-12)

### Bug Fixes

* Update build output ([a2e9a99](https://github.com/prantlf/setup-v-action/commit/a2e9a9967c53593a68647993c15617f42a596935))

## [1.1.1](https://github.com/prantlf/setup-v-action/compare/v1.1.0...v1.1.1) (2023-06-12)

### Bug Fixes

* Disable outputs temporarily ([4482ea7](https://github.com/prantlf/setup-v-action/commit/4482ea743b5e5d87fcecb72ed115913493b9e96a))

# [1.1.0](https://github.com/prantlf/setup-v-action/compare/v1.0.1...v1.1.0) (2023-06-12)

### Bug Fixes

* Fix a typo in action manifest ([31a2398](https://github.com/prantlf/setup-v-action/commit/31a2398dcf8eec13717ada1ee50e44d1ce30281d))

### Features

* Set an icon and colour ([5b17b6e](https://github.com/prantlf/setup-v-action/commit/5b17b6ed7233a9955750e38242208718294e15ee))

## [1.0.1](https://github.com/prantlf/setup-v-action/compare/v1.0.0...v1.0.1) (2023-06-12)

### Bug Fixes

* Rename the action to be unique ([4af5e85](https://github.com/prantlf/setup-v-action/commit/4af5e85a17e536be075ef322eca2278ee1ec5b11))

## 0.0.1 (2023-06-12)

Initial release
