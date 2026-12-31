/* oxlint-disable eslint/no-template-curly-in-string -- github actions expressions */
import type { PackageManager } from "../../engine/config.ts";
import {
  generatedHeader,
  mongodbCache,
  namedInstall,
  setupPackageManager,
} from "./ciTemplates.ts";

export interface ReviewtoolsWorkflowOptions {
  /** of the reviewtools server */
  url: string;
  /** names the reports, the packages of a monorepo being measured together */
  project: string;
  packageManager: PackageManager;
  disableYarnGitCache: boolean;
  nodeMajorVersion: string;
  build: boolean;
  /** globs of the built files, from the root */
  bundles: readonly string[];
  /** declaration files of the entries, from the root */
  definitions: readonly string[];
  /** builds what the bundles, the public api and the coverage read */
  importedPackagesBuild: string;
  /** undefined without tests */
  testRunner: string | undefined;
  /** glob of the directories that hold the sources, from the root */
  sources: string;
  installPlaywrightBrowserCommand: string;
  mongodbBinaryCacheKeyFile: string;
  packageManagerRun: (script: string) => string;
  packageManagerExec: (command: string) => string;
}

interface Coverage {
  command: string;
  env: Record<string, string>;
  /** the lcov file it writes */
  file: string;
}

/**
 * The files that no test loads count too, but with bun, which cannot: without
 * them, code without any test would not lower the coverage.
 */
const getCoverage = (
  testRunner: string,
  {
    sources,
    packageManagerRun,
  }: Pick<ReviewtoolsWorkflowOptions, "packageManagerRun" | "sources">,
): Coverage => {
  switch (testRunner) {
    case "vitest":
      return {
        command: [
          packageManagerRun("test:coverage:generate"),
          "--coverage.reporter=lcovonly",
          // the config of the repository may write it elsewhere
          "--coverage.reportsDirectory=coverage",
          `'--coverage.include=${sources}/**/*.{js,jsx,ts,tsx}'`,
          "'--coverage.exclude=**/*.stories.*'",
        ].join(" "),
        env: {},
        file: "coverage/lcov.info",
      };
    case "node":
      return {
        command: packageManagerRun("test:coverage:generate"),
        // an option after the files of the script would be read as a file
        env: { NODE_OPTIONS: "--test-coverage-include-all" },
        file: "generated-docs/coverage.lcov",
      };
    case "bun":
      return {
        command: `${packageManagerRun("test")} --coverage --coverage-reporter=lcov`,
        env: {},
        file: "coverage/lcov.info",
      };
    default:
      throw new Error(`Invalid runner: "${testRunner}"`);
  }
};

const multiline = (command: string, files: readonly string[]): string[] => [
  "        run: >-",
  `          ${command}`,
  ...files.map((file) => `          "${file}"`),
];

/**
 * What a pull request changes, compared with main: dependencies, size, public
 * api, coverage. No secret: the job signs in with its own identity, which github
 * does not give to the pull requests of forks nor of dependabot.
 */
export const renderReviewtoolsWorkflow = (
  options: ReviewtoolsWorkflowOptions,
): string => {
  const reviewtools = (command: string): string =>
    options.packageManagerExec(
      `reviewtools ${command} --project ${options.project}`,
    );
  const coverage =
    options.testRunner === undefined
      ? undefined
      : getCoverage(options.testRunner, options);
  const coverageSteps = coverage
    ? [
        ...(options.installPlaywrightBrowserCommand
          ? [
              "",
              "      - name: Install Playwright chromium",
              `        run: ${options.installPlaywrightBrowserCommand}`,
            ]
          : []),
        ...(options.mongodbBinaryCacheKeyFile
          ? ["", ...mongodbCache(options.mongodbBinaryCacheKeyFile)]
          : []),
        "",
        "      - name: Generate Test Coverage",
        `        run: ${coverage.command}`,
        "        env:",
        "          CI: true",
        ...Object.entries(coverage.env).map(
          ([name, value]) => `          ${name}: ${value}`,
        ),
        "",
        "      - name: Report the coverage",
        `        run: ${reviewtools("coverage")} ${coverage.file}`,
      ]
    : [];
  return `${[
    ...generatedHeader,
    "name: Reviewtools",
    "on:",
    "  push:",
    "    branches: [main]",
    "  pull_request:",
    "",
    "permissions:",
    "  contents: read",
    "  id-token: write",
    "",
    "concurrency:",
    "  group: reviewtools-${{ github.event_name == 'push' && github.sha || github.ref }}",
    "  # each commit of main may be what a pull request is compared with",
    "  cancel-in-progress: ${{ github.event_name == 'pull_request' }}",
    "",
    "jobs:",
    "  reviewtools:",
    "    if: github.actor != 'dependabot[bot]' && (github.event_name == 'push' || github.event.pull_request.head.repo.full_name == github.repository)",
    "    runs-on: ubuntu-latest",
    "    env:",
    `      REVIEWTOOLS_URL: ${JSON.stringify(options.url)}`,
    "    steps:",
    "      - uses: actions/checkout@v7",
    "        with:",
    "          # the history tells which commit to compare with",
    "          fetch-depth: 0",
    "",
    ...setupPackageManager(options.packageManager),
    "      - uses: actions/setup-node@v7",
    "        with:",
    `          node-version: ${options.nodeMajorVersion}`,
    "",
    ...namedInstall({ ...options, withNpm: true }),
    "",
    "      - name: Report the dependencies",
    `        run: ${reviewtools("dependencies")} --audit`,
    ...(options.build
      ? [
          "",
          "      - name: Build",
          `        run: ${options.importedPackagesBuild}`,
        ]
      : []),
    ...(options.bundles.length > 0
      ? [
          "",
          "      - name: Report the size",
          ...multiline(reviewtools("size"), options.bundles),
        ]
      : []),
    ...(options.definitions.length > 0
      ? [
          "",
          "      - name: Report the public api",
          ...multiline(reviewtools("api"), options.definitions),
        ]
      : []),
    ...coverageSteps,
  ].join("\n")}\n`;
};
