"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const user_route_1 = require("../modules/user/user.route");
const auth_routs_1 = require("../modules/auth/auth.routs");
const product_route_1 = require("../modules/product/product.route");
const tracking_route_1 = require("../modules/tracking/tracking.route");
const quotation_route_1 = require("../modules/quotation/quotation.route");
const analytics_route_1 = require("../modules/analytics/analytics.route");
const rfq_route_1 = require("../modules/rfq/rfq.route");
const contact_route_1 = require("../modules/contact/contact.route");
const category_route_1 = require("../modules/category/category.route");
const subcategory_route_1 = require("../modules/subcategory/subcategory.route");
const order_route_1 = require("../modules/order/order.route");
const shipment_route_1 = require("../modules/shipment/shipment.route");
const reports_route_1 = require("../modules/reports/reports.route");
exports.router = (0, express_1.Router)();
const moduleRoutes = [
    {
        path: "/user",
        route: user_route_1.UserRoutes,
    },
    {
        path: "/auth",
        route: auth_routs_1.AuthRoute,
    },
    { path: "/products", route: product_route_1.ProductRoutes },
    { path: "/tracking", route: tracking_route_1.TrackingRoutes },
    { path: "/quotations", route: quotation_route_1.QuotationRoutes },
    { path: "/analytics", route: analytics_route_1.AnalyticsRoutes },
    { path: "/rfq", route: rfq_route_1.RFQRoutes, },
    { path: "/contact", route: contact_route_1.ContactRoutes },
    { path: "/categories", route: category_route_1.CategoryRoutes }, // 🔥 NEW
    { path: "/subcategories", route: subcategory_route_1.SubcategoryRoutes }, // 🔥 NEW
    { path: "/order", route: order_route_1.OrderRoutes, },
    { path: "/shipment", route: shipment_route_1.ShipmentRoutes },
    { path: "/reports", route: reports_route_1.ReportsRoutes },
];
moduleRoutes.forEach((route) => {
    {
        exports.router.use(route.path, route.route);
    }
});
