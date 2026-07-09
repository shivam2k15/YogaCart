import type { Express } from "express";
import * as dotenv from "dotenv";
import appCalls from "./app";

import express from "express";

if (process.env.NODE_ENV != "prod") {
  dotenv.config({
    path: "./.env",
  });
} else {
  dotenv.config();
}
const port = process.env.PORT || 3001;
const app: Express = express();

app.use(express.json());
appCalls(app);
app.listen(port, () => {
  console.log("running on: ", port);
});

export default app;
