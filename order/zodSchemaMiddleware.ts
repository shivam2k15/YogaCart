import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

const orderSchema = z.object({
  id: z.string().length(4),
  quantity: z.number().min(1).max(10),
});

const validate = (req: Request, res: Response, next: NextFunction) => {
  const parsed = orderSchema.safeParse(req.body);
  if (parsed.success) {
    req.body = parsed.data;
    return next();
  } else {
    res
      .status(400)
      .send({ error: JSON.parse(parsed.error?.message ?? "")?.[0]?.message });
  }
};

export default validate;
