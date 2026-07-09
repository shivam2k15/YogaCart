import type { Request, Response } from "express";
import service from "./service";

export const read = async (req: Request, res: Response) => {
  res.send({ id: "7543", name: "shivam", orders: 2 });
};

export default { read };
