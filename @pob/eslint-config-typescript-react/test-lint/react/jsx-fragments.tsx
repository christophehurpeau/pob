import { Fragment, Fragment as Fragment2 } from "react";
import { Fragment as JsxRuntimeFragment } from "react/jsx-runtime";

export const fragment = (
  // oxlint-disable-next-line react/jsx-fragments
  <Fragment>
    <div />
    <div />
  </Fragment>
);

export const aliasedFragment = (
  // oxlint-disable-next-line react/jsx-fragments
  <Fragment2>
    <div />
    <div />
  </Fragment2>
);

// not reported by oxlint: Fragment not imported from react
export const jsxRuntimeFragment = (
  <JsxRuntimeFragment>
    <div />
    <div />
  </JsxRuntimeFragment>
);

export const Valid = (
  <>
    <div />
    <div />
  </>
);

export const ValidWithKey = ["a", "b"].map((name) => (
  <Fragment key={name}>
    <div />
    <div />
  </Fragment>
));
