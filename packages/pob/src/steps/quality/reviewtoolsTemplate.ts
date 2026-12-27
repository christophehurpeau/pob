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
  /** undefined without tests */
  testRunner: string | undefined;
  installPlaywrightBrowserCommand: string;
  mongodbBinaryCacheKeyFile: string;
  packageManagerRun: (script: string) => string;
  packageManagerExec: (command: string) => string;
}

const junitFile = "junit.xml";

/** The test script, that writes a junit file too. */
const testStep = (
  testRunner: string,
  packageManagerRun: (script: string) => string,
): string[] => {
  const test = packageManagerRun("test");
  switch (testRunner) {
    case "vitest":
      return [
        `        run: ${test} --reporter=default --reporter=junit --outputFile.junit=${junitFile}`,
      ];
    case "node":
      // options after the files of the script would be read as files
      return [
        `        run: ${test}`,
        "        env:",
        `          NODE_OPTIONS: --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=${junitFile}`,
      ];
    case "bun":
      return [
        `        run: ${test} --reporter=junit --reporter-outfile=${junitFile}`,
      ];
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
 * api, tests. No secret: the job signs in with its own identity, which github
 * does not give to the pull requests of forks nor of dependabot.
 */
export const renderReviewtoolsWorkflow = (
  options: ReviewtoolsWorkflowOptions,
): string => {
  const reviewtools = (command: string): string =>
    options.packageManagerExec(
      `reviewtools ${command} --project ${options.project}`,
    );
  const testSteps = options.testRunner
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
        "      - name: Test",
        ...testStep(options.testRunner, options.packageManagerRun),
        "",
        "      - name: Report the tests",
        "        if: ${{ !cancelled() }}",
        `        run: ${reviewtools("tests")} ${junitFile}`,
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
    "  group: reviewtools-${{ github.ref }}",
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
    `        run: ${reviewtools("dependencies")}`,
    ...(options.build
      ? [
          "",
          "      - name: Build",
          `        run: ${options.packageManagerRun("build")}`,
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
    ...testSteps,
  ].join("\n")}\n`;
};
