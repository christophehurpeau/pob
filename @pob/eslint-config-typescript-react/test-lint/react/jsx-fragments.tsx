import { Fragment as Fragment2 } from "react";
import { Fragment } from "react/jsx-runtime";

// not reported by oxlint: Fragment not imported from react
export const fragment1 = (
  <Fragment>
    <div />
    <div />
  </Fragment>
);

export const fragment2 = (
  // oxlint-disable-next-line react/jsx-fragments -- oxlint resolves aliases of react's Fragment
  <Fragment2>
    <div />
    <div />
  </Fragment2>
);
