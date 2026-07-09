import { createProxyMiddleware } from "http-proxy-middleware";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

const app = express();
dotenv.config();
app.use(cors());
app.use(
  "/order",
  createProxyMiddleware({
    target: "http://localhost:3001/order",
    changeOrigin: true,
    on: {
      error: (err, req, res) => {
        console.log(err);
        res.end("something went wrong with order");
      },
    },
  }),
);

app.use(
  "/user",
  createProxyMiddleware({
    target: "http://localhost:3004/user",
    changeOrigin: true,
  }),
);

app.use(
  "/notif",
  createProxyMiddleware({
    target: "http://localhost:3005/notification",
    changeOrigin: true,
    on: {
      error: (err, req, res) => {
        console.log(err);
        res.end("something went wrong with notif");
      },
    },
  }),
);

app.all("{*splat}", (req, res) => {
  res.status(404).send("Not found");
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log("running on port: ", port);
});
