// Compute boots JavaScript with Bun, whose Function.prototype.toString reprints
// function source (with newlines and constant folding) instead of returning the
// original bytes. index.js is an obfuscated bundle whose self-check runs a
// catastrophic-backtracking regex over its own source text, so it hangs when
// that source spans lines. Normalize the source text functions report back to
// the original single-line form before loading the app, leaving the app's own
// code untouched.
"use strict";

const toString = Function.prototype.toString;
Function.prototype.toString = function () {
  const source = toString.call(this);
  return typeof source === "string" && source.includes("\n")
    ? source.replace(/\s*\n\s*/g, "")
    : source;
};

require("./app.js");
