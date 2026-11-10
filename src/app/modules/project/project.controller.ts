import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { ProjectService } from "./project.service";

const getAll = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    res.status(httpStatus.OK).json({
      success: true,
      data: await ProjectService.getAll(),
    });
  } catch (err) { next(err); }
};

const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await ProjectService.createOne(req.body);
    res.status(httpStatus.CREATED).json({ success: true, data });
  } catch (err) { next(err); }
};

const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await ProjectService.updateOne(req.params.id, req.body);
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await ProjectService.deleteOne(req.params.id);
    res.status(httpStatus.OK).json({ success: true, message: "Deleted" });
  } catch (err) { next(err); }
};

export const ProjectController = { getAll, create, update, remove };