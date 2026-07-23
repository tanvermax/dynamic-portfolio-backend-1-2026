// trouser.route.ts
import { Router } from "express";
import { TrouserController } from "./trouser.controller";
import { multerUpload } from "../../../config/multer.config";
import { cheakAuth } from "../../../middleware/cheakAuth";

const router = Router();

// Multiple image upload fields support
const uploadFields = multerUpload.fields([
  { name: "productImages", maxCount: 10 },
  { name: "sizeChartImage", maxCount: 1 },
]);

// ✅ POST Routes
router.post(
  "/create-trouser",
  uploadFields,
  TrouserController.createTrouser
);

// ✅ GET Routes (Slug আগে রাখুন, যাতে id এর সাথে কনফ্লিক্ট না হয়)
router.get("/slug/:slug", TrouserController.getTrouserBySlug); // ✅ NEW
router.get("/", TrouserController.getAllTrousers);
router.get("/:id", TrouserController.getTrouserDetails);

// ✅ PATCH Routes
router.patch(
  "/:id",
  uploadFields,
  TrouserController.updateTrouser
);

// ✅ DELETE Routes
router.delete(
  "/:id",
  TrouserController.deleteTrouser
);

export const TrouserRoute = router;