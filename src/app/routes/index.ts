import { Router } from "express";
import { UserRoutes } from "../modules/user/user.route";
import { AuthRoute } from "../modules/auth/auth.routs";
import { ProductRoutes } from "../modules/product/product.route";
import { TrackingRoutes } from "../modules/tracking/tracking.route";
import { QuotationRoutes } from "../modules/quotation/quotation.route";
import { AnalyticsRoutes } from "../modules/analytics/analytics.route";
import { RFQRoutes } from "../modules/rfq/rfq.route";
import { ContactRoutes } from "../modules/contact/contact.route";
import { CategoryRoutes } from "../modules/category/category.route";
import { SubcategoryRoutes } from "../modules/subcategory/subcategory.route";
import { OrderRoutes } from "../modules/order/order.route";
import { ShipmentRoutes } from "../modules/shipment/shipment.route";
import { ReportsRoutes } from "../modules/reports/reports.route";

export const router = Router();

const moduleRoutes = [
  {
    path: "/user",
    route: UserRoutes,
  },
  {
    path: "/auth",
    route: AuthRoute,
  },
  { path: "/products", route: ProductRoutes },
  { path: "/tracking", route: TrackingRoutes },
  { path: "/quotations", route: QuotationRoutes },
  { path: "/analytics", route: AnalyticsRoutes },
  {path: "/rfq",route: RFQRoutes,},
  { path: "/contact", route: ContactRoutes },
  { path: "/categories", route: CategoryRoutes }, // 🔥 NEW
  { path: "/subcategories", route: SubcategoryRoutes }, // 🔥 NEW
  { path: "/order",route: OrderRoutes,},
  { path: "/shipment", route: ShipmentRoutes },
  { path: "/reports", route: ReportsRoutes },

];

moduleRoutes.forEach((route) => {
  {
    router.use(route.path, route.route);
  }
});
