import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { EducationService } from "./education.service";

const getAll = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(httpStatus.OK).json({
      success: true,
      data: await EducationService.getAll(),
    });
  } catch (err) { next(err); }
};

const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await EducationService.createOne(req.body);
    res.status(httpStatus.CREATED).json({ success: true, data });
  } catch (err) { next(err); }
};

const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await EducationService.updateOne(req.params.id, req.body);
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await EducationService.deleteOne(req.params.id);
    res.status(httpStatus.OK).json({ success: true, message: "Deleted" });
  } catch (err) { next(err); }
};

export const EducationController = { getAll, create, update, remove };