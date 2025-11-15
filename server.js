
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createHttpServer } from "http";
import { createHandler } from "@titaniumnetwork-dev/ultraviolet/server";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.static(path.join(__dirname, "."), { index: "index.html" }));

const uvHandler = createHandler({});
app.use("/service", (req, res, next) => {
  uvHandler(req, res).catch(next);
});

app.get("/_health", (req, res) => res.send("ok"));

const port = process.env.PORT || 3000;
createHttpServer(app).listen(port, () => {
  console.log("Server running on port " + port);
});
