import type { Express } from "express";
import router from "./route";

const appCalls = (app: Express) => {
  app.use("/order", router);

  app.all("{*splat}", (req, res) => {
    res.status(404).send("Not found");
  });
};

export default appCalls;
