// trouser.route.ts
import { Router } from "express";
import { TrouserController } from "./trouser.controller";
import { multerUpload } from "../../../config/multer.config";

const router = Router();

const uploadFields = multerUpload.fields([
  { name: "productImages", maxCount: 10 },
  { name: "sizeChartImage", maxCount: 1 },
]);

// ✅ POST Routes
router.post("/create-trouser", uploadFields, TrouserController.createTrouser);

// ✅ GET Routes
router.get("/categories", TrouserController.getAllCategories); // 🔥 নতুন: সব ক্যাটাগরি
router.get("/category/:category", TrouserController.getTrousersByCategory); // 🔥 নতুন: ক্যাটাগরি ভিত্তিক
router.get("/by-slug/:slug", TrouserController.getTrouserBySlug);
router.get("/", TrouserController.getAllTrousers);
router.get("/:id", TrouserController.getTrouserDetails);

// ✅ PATCH Routes
router.patch("/:id", uploadFields, TrouserController.updateTrouser);

// ✅ DELETE Routes
router.delete("/:id", TrouserController.deleteTrouser);

export const TrouserRoute = router;