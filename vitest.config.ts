import { configDefaults, defineConfig } from "vitest/config";

// Git sets these when it runs a hook, and pre-push runs the tests: `git init`,
// `git commit` in a temp directory would act on this repository instead.
for (const name of ["GIT_DIR", "GIT_WORK_TREE", "GIT_INDEX_FILE"]) {
  Reflect.deleteProperty(process.env, name);
}

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, "@pob/eslint-plugin/**", ".claude/**"],
  },
});
