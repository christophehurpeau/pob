"use strict";

// oxlint-disable-next-line import-js/no-unresolved, import/no-webpack-loader-syntax
const myModule = require("my-loader!./my-module");

exports.myModule = myModule;
