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

router.post(
  "/create-trouser",
  uploadFields,
  TrouserController.createTrouser
);

router.get("/", TrouserController.getAllTrousers);
router.get("/:id", TrouserController.getTrouserDetails);

router.patch(
  "/:id",
  uploadFields,
  TrouserController.updateTrouser
);

router.delete(
  "/:id",

  TrouserController.deleteTrouser
);

export const TrouserRoute = router;