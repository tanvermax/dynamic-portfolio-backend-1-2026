// src/modules/rfq/rfq.constant.ts
import { IndustryType, DeliveryTimeline, PaymentTerms, RFQPriority } from "./rfq.interface";

export const IndustryOptions = [
  { value: IndustryType.RMG, label: "Ready-Made Garments & Textiles" },
  { value: IndustryType.CONSTRUCTION, label: "Construction & Infrastructure" },
  { value: IndustryType.POWER, label: "Power, Energy & Electrical" },
  { value: IndustryType.PHARMA, label: "Pharmaceuticals & Healthcare" },
  { value: IndustryType.OTHER, label: "Other Industrial Sector" },
];

export const DeliveryOptions = [
  { value: DeliveryTimeline.URGENT, label: "Urgent (Within 3–5 Days)" },
  { value: DeliveryTimeline.STANDARD, label: "Standard (7–14 Days)" },
  { value: DeliveryTimeline.SCHEDULED, label: "Scheduled Monthly Delivery" },
];

export const PaymentOptions = [
  { value: PaymentTerms.CASH, label: "Advance / Bank Transfer" },
  { value: PaymentTerms.LC, label: "Letter of Credit (L/C)" },
  { value: PaymentTerms.CREDIT, label: "30-Day Corporate Credit" },
];

export const PriorityOptions = [
  { value: RFQPriority.STANDARD, label: "Standard (48-72 Hours)" },
  { value: RFQPriority.HIGH, label: "High (24 Hours)" },
  { value: RFQPriority.URGENT, label: "Urgent (4 Hours)" },
];

export const RFQStatusOptions = [
  { value: "PENDING", label: "Pending" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "APPROVED", label: "Approved" },
  { value: "REJECTED", label: "Rejected" },
  { value: "QUOTED", label: "Quoted" },
  { value: "CONVERTED_TO_ORDER", label: "Converted to Order" },
];