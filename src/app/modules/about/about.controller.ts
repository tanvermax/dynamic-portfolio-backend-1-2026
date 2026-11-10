import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { AboutService } from "./about.service";

const getAbout = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await AboutService.getAbout();
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

const updateAbout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await AboutService.updateAbout(req.body);
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

export const AboutController = { getAbout, updateAbout };