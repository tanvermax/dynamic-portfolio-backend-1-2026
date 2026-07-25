"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const OrderCart_route_1 = require("./../modules/order/OrderCart.route");
const express_1 = require("express");
const user_route_1 = require("../modules/user/user.route");
const trouser_route_1 = require("../modules/product/trouser/trouser.route");
const auth_routs_1 = require("../modules/auth/auth.routs");
const offer_route_1 = require("../modules/offer/offer.route");
const analytics_route_1 = require("../analytics/analytics.route");
exports.router = (0, express_1.Router)();
const moduleRoutes = [
    {
        path: "/user",
        route: user_route_1.UserRoutes
    },
    // {
    //     path: "/agent",
    //     route: AgentRouter
    // },
    {
        path: "/auth",
        route: auth_routs_1.AuthRoute
    },
    // {
    //     path: "/transaction",
    //     route: TransactionRoute
    // },
    // {
    //     path: "/admin",
    //     route: AdminRouter
    // },
    {
        path: "/trouser",
        route: trouser_route_1.TrouserRoute, // 👈 Registered Trouser API Route
    },
    // {
    //     path: "/alldata",
    //     route: AlldataRoute
    // },
    // {
    //     path: "/otp",
    //     route: OtpRouter
    // },
    // {
    //     path: "/sku",
    //     route: SkuRouter
    // },
    {
        path: "/orders",
        route: OrderCart_route_1.OrderRoute
    },
    {
        path: "/offers",
        route: offer_route_1.OfferRoute,
    },
    {
        path: "/analytics",
        route: analytics_route_1.AnalyticsRoute,
    },
    // {
    //     path: "/pricestocks",
    //     route:PriceStocks
    // }
];
moduleRoutes.forEach((route) => {
    {
        exports.router.use(route.path, route.route);
    }
});
