// Starts Next. The `dev` script must stay free of quotes: ShipStudio runs it without a shell,
// so quotes reach the command as literal characters. Arguments go to `next dev`.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "dev", "--turbopack", ...process.argv.slice(2)], { stdio: "inherit" });

const stop = () => child.kill();
child.on("exit", (code) => {
  process.exitCode = code ?? 0;
});

process.on("SIGINT", stop);
process.on("SIGTERM", stop);
process.on("SIGHUP", stop);
