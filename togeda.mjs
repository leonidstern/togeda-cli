#!/usr/bin/env node
// togeda: Togeda's headless command line (https://github.com/leonidstern/togeda-cli).
import { enableCompileCache } from "node:module";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
try { enableCompileCache?.(join(homedir(), ".togeda", "cache", "v8")); } catch { /* an older Node */ }
// A running `togeda serve` of this same package takes the command (client.mjs): no start, projects already open.
{
  const { viaServe } = await import("./client.mjs");
  const r = await viaServe(process.argv.slice(2), fileURLToPath(new URL("./togeda-main.mjs", import.meta.url)));
  if (r) { (r.code ? process.stderr : process.stdout).write(r.out); process.exit(r.code); }
}
const { main } = await import("./togeda-main.mjs");
try {
  await main(process.argv.slice(2));
  process.exit(process.exitCode ?? 0);
} catch (e) { process.stderr.write(`${e?.message ?? e}\n`); process.exit(1); }
