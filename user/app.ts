import type { Express } from "express";
import router from "./route";

const appCalls = (app: Express) => {
  app.get("/", (req, res) => {
    res.send("YOu are in user teritry call /user");
  });

  app.use("/user", router);

  app.all("{*splat}", (req, res) => {
    res.status(404).send("Not found");
  });
};

export default appCalls;
