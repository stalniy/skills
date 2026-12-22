# Changelog

## [0.0.12](https://github.com/stalniy/skills/compare/v0.0.11...v0.0.12) (2026-12-22)


### Features

* adds main pain point detection at jd matches skill ([#33](https://github.com/stalniy/skills/issues/33)) ([039d656](https://github.com/stalniy/skills/commit/039d656cc638e158cbfd2a07d80830574579d7aa))

## [0.0.11](https://github.com/stalniy/skills/compare/v0.0.10...v0.0.11) (2026-12-11)


### Bug Fixes

* adds explicit instruction to wait on empty next response ([#31](https://github.com/stalniy/skills/issues/31)) ([694c2fa](https://github.com/stalniy/skills/commit/694c2fae24964ff8e39e61a1aeb7dfb979a84299))

## [0.0.10](https://github.com/stalniy/skills/compare/v0.0.9...v0.0.10) (2026-12-10)


### Bug Fixes

* enforce model events next loop while server is up running ([#30](https://github.com/stalniy/skills/issues/30)) ([6fd8609](https://github.com/stalniy/skills/commit/6fd8609cdd04b64ae5fe24dbcf9b37e3428b1cfd))
* ensure model starts browser when spec review is requested and fixes sha256 divergance for session-launch.js ([#28](https://github.com/stalniy/skills/issues/28)) ([be17221](https://github.com/stalniy/skills/commit/be172217244595ab06ed1790f8f109d5f1bfb6ff))

## [0.0.9](https://github.com/stalniy/skills/compare/v0.0.8...v0.0.9) (2026-12-08)


### Code Refactoring

* changes the prompt for starting server so it is not marked as problematic by snyk ([#25](https://github.com/stalniy/skills/issues/25)) ([2510206](https://github.com/stalniy/skills/commit/251020631f98bf46e8ce5c09578ae51d2a3423a6))

## [0.0.8](https://github.com/stalniy/skills/compare/v0.0.7...v0.0.8) (2026-12-08)


### Features

* adds impeccable ai skill ([#24](https://github.com/stalniy/skills/issues/24)) ([565a0e8](https://github.com/stalniy/skills/commit/565a0e8cfb808483ce441f9f219449210462b72a))
* adds possibility to raise not asked concern ([#23](https://github.com/stalniy/skills/issues/23)) ([671239d](https://github.com/stalniy/skills/commit/671239d8b1f70939d7dfd816e80150bc3ddd7e09))
* adds toggles for functions nad requirements nodes ([#22](https://github.com/stalniy/skills/issues/22)) ([a9920f4](https://github.com/stalniy/skills/commit/a9920f47e847f845d0d836341083689ec5d729e2))
* consolidates model conversation and review status ([#19](https://github.com/stalniy/skills/issues/19)) ([d83b70c](https://github.com/stalniy/skills/commit/d83b70ca6d173ca42feaad61d0803222b9f82280))
* improves design ([#21](https://github.com/stalniy/skills/issues/21)) ([47fd11a](https://github.com/stalniy/skills/commit/47fd11a506979b62d6dee8a969384f442d829d80))

## [0.0.7](https://github.com/stalniy/skills/compare/v0.0.6...v0.0.7) (2026-12-07)


### Bug Fixes

* adds client to spec-baking skill ([#17](https://github.com/stalniy/skills/issues/17)) ([bf4255b](https://github.com/stalniy/skills/commit/bf4255bd0a5986b8b49550813b0688b7d347ea23))

## [0.0.6](https://github.com/stalniy/skills/compare/v0.0.5...v0.0.6) (2026-11-26)


### Features

* adds built version of spec-baking skill ([#14](https://github.com/stalniy/skills/issues/14)) ([757a14d](https://github.com/stalniy/skills/commit/757a14ddede576edab85d363f8fbaf4ccea0f5b8))
* adds job description matching skill ([#15](https://github.com/stalniy/skills/issues/15)) ([5ec930a](https://github.com/stalniy/skills/commit/5ec930a8acec2c2998df222c0a902e87fa59c0c9))
* adds spec-baking skill with app inside ([#13](https://github.com/stalniy/skills/issues/13)) ([f0ef531](https://github.com/stalniy/skills/commit/f0ef531aa5022da5c10257e2dd03d49aae25e526))


### Code Refactoring

* refactors spec-grilling evals to be extraction based not judge based ([#11](https://github.com/stalniy/skills/issues/11)) ([826935d](https://github.com/stalniy/skills/commit/826935d0342da0292db7a98a9c3e641a90580644))

## [0.0.5](https://github.com/stalniy/skills/compare/v0.0.4...v0.0.5) (2026-11-19)


### Features

* adds spec-review skill ([a104744](https://github.com/stalniy/skills/commit/a1047446ef8738b55a1fe5f6136a435e27cf5345))
* extract spec-learning into a separate skill ([e1db9e9](https://github.com/stalniy/skills/commit/e1db9e959d2b9fb57f82fe9bd1989e78b1a736bf))


### Code Refactoring

* extracts evals out of skills into top level folder ([c27c25f](https://github.com/stalniy/skills/commit/c27c25fa72b1ace52f15f5d35f6606b81ed0f531))
* shortens spec-grilling skill ([65681cf](https://github.com/stalniy/skills/commit/65681cfc085b8270614790eba8aba974dadb595a))

## [0.0.4](https://github.com/stalniy/skills/compare/v0.0.3...v0.0.4) (2026-10-15)


### Bug Fixes

* adds architectural invariants ([2ceaa4f](https://github.com/stalniy/skills/commit/2ceaa4f1f45978be6d41f0c165b68518512a1eef))

## [0.0.3](https://github.com/stalniy/skills/compare/v0.0.2...v0.0.3) (2026-10-07)


### Features

* adds spec-complexity-reduction skill ([#4](https://github.com/stalniy/skills/issues/4)) ([76d0c01](https://github.com/stalniy/skills/commit/76d0c015ba231746d9275ef973338e46d4f3ffa6))
* exposes decision graph during interactive grilling ([#2](https://github.com/stalniy/skills/issues/2)) ([ec7e44b](https://github.com/stalniy/skills/commit/ec7e44be9fd45a8f3db3e9d5f0249396b89c81c2))


### Bug Fixes

* copy desicion-graph into different skills to make skill self-contained ([8ce5a80](https://github.com/stalniy/skills/commit/8ce5a80edfb13a8914da07f480fc74c1184db2df))

## [0.0.2](https://github.com/stalniy/skills/compare/v0.0.1...v0.0.2) (2026-10-07)


### Features

* adds skills ([f3a3409](https://github.com/stalniy/skills/commit/f3a34092c30a8eedf7aaab8021a9080bddaa55af))
