---
paths:
  - "packages/pob/src/**"
---

# Generator decisions come from the pob config

When a step needs to know whether a package uses a feature, it reads the pob config option that describes it (`packages/pob/src/engine/config.ts`); when no option exists, add one rather than detecting the feature from the package's files or dependencies. Detection only proposes a value for an option when initializing or migrating a project. An option is explicit, testable and stable across `pob update`, while detection drifts with the project's files.
