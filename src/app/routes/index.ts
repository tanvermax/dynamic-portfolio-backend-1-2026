import { OrderRoute } from './../modules/order/OrderCart.route';
import { Router } from "express"
import { UserRoutes } from "../modules/user/user.route";
import { TrouserRoute } from '../modules/product/trouser/trouser.route';
import { AuthRoute } from '../modules/auth/auth.routs';
import { OfferRoute } from '../modules/offer/offer.route';
import { AnalyticsRoute } from '../analytics/analytics.route';

export const router = Router();

const moduleRoutes = [
    {
        path: "/user",
        route: UserRoutes
    },
    // {
    //     path: "/agent",
    //     route: AgentRouter
    // },
    {
        path: "/auth",
        route: AuthRoute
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
    route: TrouserRoute, // 👈 Registered Trouser API Route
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
        route:OrderRoute
    },
      {
    path: "/offers",
    route: OfferRoute,
  },
  {
    path: "/analytics",
    route: AnalyticsRoute,
  },


    // {
    //     path: "/pricestocks",
    //     route:PriceStocks
    // }
]



moduleRoutes.forEach((route) => {
    {
        router.use(route.path, route.route)

    }
});