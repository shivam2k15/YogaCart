import type { Request, Response } from "express";
import service from "./service";

export const create = async (req: Request, res: Response) => {
  const { id, quantity } = req.body;
  const created = await service.create({ id, quantity });
  res.send(created);
};

export default { create };
