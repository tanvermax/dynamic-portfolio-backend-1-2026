"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrouserRoute = void 0;
const express_1 = require("express");
const trouser_controller_1 = require("./trouser.controller");
const multer_config_1 = require("../../../config/multer.config");
const router = (0, express_1.Router)();
// Multiple image upload fields support
const uploadFields = multer_config_1.multerUpload.fields([
    { name: "productImages", maxCount: 10 },
    { name: "sizeChartImage", maxCount: 1 },
]);
router.post("/create-trouser", uploadFields, trouser_controller_1.TrouserController.createTrouser);
router.get("/", trouser_controller_1.TrouserController.getAllTrousers);
router.get("/:id", trouser_controller_1.TrouserController.getTrouserDetails);
router.patch("/:id", uploadFields, trouser_controller_1.TrouserController.updateTrouser);
router.delete("/:id", trouser_controller_1.TrouserController.deleteTrouser);
exports.TrouserRoute = router;
