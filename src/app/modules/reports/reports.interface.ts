// src/modules/reports/reports.interface.ts
export type ReportType =
  | "sales"
  | "orders"
  | "products"
  | "users"
  | "shipments";

export type DateRange =
  | "today"
  | "yesterday"
  | "last7days"
  | "last30days"
  | "last90days"
  | "lastyear";