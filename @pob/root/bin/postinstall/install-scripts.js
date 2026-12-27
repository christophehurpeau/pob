import { writeFileIfChanged } from "./writeFileIfChanged.js";

const addPobRootPostinstallInScript = (pkg, scriptName) => {
  if (!pkg.scripts[scriptName]) {
    pkg.scripts[scriptName] = "pob-root-postinstall";
  } else if (!pkg.scripts[scriptName].includes("pob-root-postinstall")) {
    pkg.scripts[scriptName] =
      `pob-root-postinstall ; ${pkg.scripts.postinstall}`;
  }
};

export default function installScripts({ pkg, pm }) {
  if (!pkg.scripts) pkg.scripts = {};
  if (pkg.name === "pob-monorepo") return;

  if (pm.name === "yarn") {
    delete pkg.scripts.postinstallDev;
    delete pkg.scripts.prepare;
    addPobRootPostinstallInScript(pkg, "postinstall");
  } else {
    delete pkg.scripts.postinstall;
    addPobRootPostinstallInScript(pkg, "prepare");
  }

  writeFileIfChanged("package.json", `${JSON.stringify(pkg, null, 2)}\n`);
}
