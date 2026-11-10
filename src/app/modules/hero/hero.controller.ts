import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { HeroService } from "./hero.service";

const getHero = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await HeroService.getHero();
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

const updateHero = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await HeroService.updateHero(req.body);
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};

// ✅ নতুন
const deleteHero = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    await HeroService.deleteHero();
    res.status(httpStatus.OK).json({
      success: true,
      message: "Hero content deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};

export const HeroController = { getHero, updateHero, deleteHero };