"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const OrderCart_route_1 = require("./../modules/order/OrderCart.route");
const express_1 = require("express");
const user_route_1 = require("../modules/user/user.route");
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
    // {
    //     path: "/auth",
    //     route: AuthRoute
    // },
    // {
    //     path: "/transaction",
    //     route: TransactionRoute
    // },
    // {
    //     path: "/admin",
    //     route: AdminRouter
    // },
    // {
    //     path: "/product",
    //     route: ProductRoute
    // },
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
