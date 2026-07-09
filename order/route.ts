import express from "express";
import controller from "./controller";
import validate from "./zodSchemaMiddleware";
const router = express.Router();

router.post("/", validate, controller.create);

export default router;
