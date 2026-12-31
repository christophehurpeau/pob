/* oxlint-disable typescript/no-unsafe-call */

// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-expect-error
getAllJSDocTagsOfKind(kind);
// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-expect-error
getAllJSDocTagsOfKind(kind);

// no effect after the first statement, not reported: see ban-ts-comment-nocheck.ts
// @ts-nocheck
// oxlint-disable-next-line typescript/ban-ts-comment
// @ts-check

// @ts-expect-error some explanation
getAllJSDocTagsOfKind(kind);
