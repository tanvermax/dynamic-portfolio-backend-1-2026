import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { ContactService } from "./contact.service";

const getContact = async (_req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await ContactService.getContact();
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

const updateContact = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await ContactService.updateContact(req.body);
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

export const ContactController = { getContact, updateContact };