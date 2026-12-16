// Runs Next and the schema type watcher together; stops both when either exits.
// The `dev` script must stay free of quotes: ShipStudio runs it without a shell,
// so quotes reach the command as literal characters. Arguments go to `next dev`.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const run = (bin, args) =>
  spawn(process.execPath, [require.resolve(bin), ...args], { stdio: "inherit" });

const children = [
  run("next/dist/bin/next", ["dev", "--turbopack", ...process.argv.slice(2)]),
  run("tsx/cli", ["watch-typegen.ts"]),
];

const stop = () => children.forEach((child) => child.kill());

// The first child to exit decides the exit code.
let first = true;
for (const child of children) {
  child.on("exit", (code) => {
    if (first) process.exitCode = code ?? 0;
    first = false;
    stop();
  });
}

process.on("SIGINT", stop);
process.on("SIGTERM", stop);
process.on("SIGHUP", stop);
