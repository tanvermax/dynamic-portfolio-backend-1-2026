import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IQuotation, QuotationStatus } from "./quotation.interface";
import { Quotation } from "./quotation.model";

const requestQuotation = async (payload: IQuotation) => {
  const result = await Quotation.create(payload);
  return result;
};

const getAllQuotations = async () => {
  const result = await Quotation.find().sort({ createdAt: -1 });
  return result;
};

const respondToQuotation = async (
  id: string,
  payload: { offeredPrice: number; status: QuotationStatus; adminNote?: string }
) => {
  const quotation = await Quotation.findById(id);
  if (!quotation) {
    throw new AppError(httpStatus.NOT_FOUND, "Quotation request not found");
  }

  quotation.offeredPrice = payload.offeredPrice;
  quotation.status = payload.status;
  if (payload.adminNote) quotation.adminNote = payload.adminNote;

  await quotation.save();
  return quotation;
};

export const quotationService = {
  requestQuotation,
  getAllQuotations,
  respondToQuotation,
};