#!/usr/bin/env node
// togeda: Togeda's headless command line (https://github.com/leonidstern/togeda-cli).
"use strict";
const { spawnSync } = require("node:child_process");
const name = "@leonidstern/togeda-" + process.platform + "-" + process.arch;
let exe;
try { exe = require.resolve(name + "/bin/togeda"); } catch {
  process.stderr.write("togeda: no build for this computer (" + process.platform + " " + process.arch + "). It runs on Macs with Apple Silicon and on Linux x64 and arm64; if this is one, install again without --no-optional (it needs " + name + ").\n");
  process.exit(1);
}
const r = spawnSync(exe, process.argv.slice(2), { stdio: "inherit" });
if (r.error) { process.stderr.write("togeda: " + r.error.message + "\n"); process.exit(1); }
if (r.signal) process.kill(process.pid, r.signal);
process.exit(r.status === null ? 1 : r.status);
