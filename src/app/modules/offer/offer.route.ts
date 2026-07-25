import { Router } from "express";
import { OfferController } from "./offer.controller";

const router = Router();

// ✅ অফার রাউট
router.post("/create", OfferController.createOffer);
router.get("/", OfferController.getAllOffers);
router.get("/by-slug/:slug", OfferController.getOfferBySlug);
router.get("/:id", OfferController.getOfferById);
router.patch("/:id", OfferController.updateOffer);
router.delete("/:id", OfferController.deleteOffer);

export const OfferRoute = router;