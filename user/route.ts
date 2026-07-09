import express from "express";
import controller from "./controller";
import validate from "./zodSchemaMiddleware";
const router = express.Router();

router.get("/", controller.read);

export default router;
