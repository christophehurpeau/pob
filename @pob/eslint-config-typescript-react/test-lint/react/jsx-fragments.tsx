import { Fragment, Fragment as Fragment2 } from "react";
import { Fragment as JsxRuntimeFragment } from "react/jsx-runtime";

export const InvalidFragment = (
  // oxlint-disable-next-line react/jsx-fragments
  <Fragment>
    <div />
    <div />
  </Fragment>
);

export const InvalidAliasedFragment = (
  // oxlint-disable-next-line react/jsx-fragments
  <Fragment2>
    <div />
    <div />
  </Fragment2>
);

// oxlint-disable-next-line react/jsx-fragments
export const InvalidTextFragment = <Fragment>text</Fragment>;

// oxlint-disable-next-line react/jsx-key
export const InvalidFragmentWithoutKey = ["a", "b"].map((name) => (
  // oxlint-disable-next-line react/jsx-fragments
  <Fragment>
    <div>{name}</div>
    <div />
  </Fragment>
));

// not reported by oxlint: Fragment not imported from react
export const InvalidJsxRuntimeFragment = (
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
    <div>{name}</div>
    <div />
  </Fragment>
));
