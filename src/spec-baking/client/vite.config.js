import { defineConfig } from "vite";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";


export default defineConfig({
  input: 'index.html',
  plugins: [{
    name: "inline-session-launch",
    configureServer(server) {
      server.watcher.add(sessionLaunchFile);
      server.watcher.on("change", (file) => {
        if (file === sessionLaunchFile) server.ws.send({ type: "full-reload" });
      });
    },
    transformIndexHtml(html) {
      const marker = "<!-- session-launch-script -->";
      const sessionLaunchFile = fileURLToPath(new URL("./session-launch.js", import.meta.url));
      if (html.split(marker).length !== 2) throw new Error("Expected one session launch script marker");
      return html.replace(marker, `<script>\n${readFileSync(sessionLaunchFile, "utf8")}</script>`);
    },
  }],
  build: {
    license: { fileName: "licenses.md" },
    sourcemap: true,
  },
});
