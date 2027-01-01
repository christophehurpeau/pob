// 2.sibling
// oxlint-disable-next-line import-js/order
import { foo } from "./foo.mjs";

// 1. node "builtin" modules
// oxlint-disable-next-line import-js/order
import fs from "node:fs";

fs.readFile(foo, "utf8");
