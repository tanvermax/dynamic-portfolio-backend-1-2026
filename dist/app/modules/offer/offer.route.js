"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OfferRoute = void 0;
const express_1 = require("express");
const offer_controller_1 = require("./offer.controller");
const router = (0, express_1.Router)();
// ✅ অফার রাউট
router.post("/create", offer_controller_1.OfferController.createOffer);
router.get("/", offer_controller_1.OfferController.getAllOffers);
router.get("/by-slug/:slug", offer_controller_1.OfferController.getOfferBySlug);
router.get("/:id", offer_controller_1.OfferController.getOfferById);
router.patch("/:id", offer_controller_1.OfferController.updateOffer);
router.delete("/:id", offer_controller_1.OfferController.deleteOffer);
exports.OfferRoute = router;
