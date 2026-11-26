import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { MessageService } from "./message.service";

const createMessage = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await MessageService.createMessage(req.body);
    res.status(httpStatus.CREATED).json({
      success: true,
      message: "Message sent successfully",
      data,
    });
  } catch (err) {
    next(err);
  }
};

const getAllMessages = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await MessageService.getAllMessages();
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) {
    next(err);
  }
};


const markRead = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await MessageService.markAsRead(req.params.id);
    res.status(httpStatus.OK).json({ success: true, data });
  } catch (err) { next(err); }
};

const deleteMsg = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await MessageService.deleteMessage(req.params.id);
    res.status(httpStatus.OK).json({ success: true, message: "Deleted" });
  } catch (err) { next(err); }
};

// export-এ যোগ করো:
export const MessageController = { createMessage, getAllMessages, markRead, deleteMsg };
