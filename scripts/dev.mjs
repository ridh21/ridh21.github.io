import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const args = process.argv.slice(2);
const portIndex = args.findIndex(arg => arg === "--port" || arg === "-p");
const port = portIndex >= 0 ? args[portIndex + 1] : process.env.PORT || "3123";
const host = "127.0.0.1";
process.env.AGENTATION_CORS_ORIGINS = "http://" + host + ":" + port;

const { startHttpServer } = await import("agentation-mcp");
const feedback = startHttpServer(4747, undefined, { host });
const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const site = spawn(process.execPath, [next, "dev", "--hostname", host, ...args], {
  stdio: "inherit",
  env: { ...process.env, PORT: String(port) },
});
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => site.kill(signal));
}
site.on("exit", code => {
  feedback.close();
  feedback.closeAllConnections();
  process.exitCode = code ?? 0;
});
