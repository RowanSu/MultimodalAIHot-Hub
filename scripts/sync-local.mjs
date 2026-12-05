import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { parseArgs } from "node:util";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const config = JSON.parse(await readFile(path.join(root, "hub.config.json"), "utf8"));
const { values } = parseArgs({ options: { date: { type: "string" } } });
const website = path.resolve(root, config.websitePath);
const script = path.join(website, "scripts/export-research-hub.ts");
const args = ["--env-file-if-exists=.env", script, "--base", config.apiBase, "--site", config.site, "--out", root];
if (values.date) args.push("--date", values.date);
const result = spawnSync(process.execPath, args, { cwd: website, stdio: "inherit" });
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
