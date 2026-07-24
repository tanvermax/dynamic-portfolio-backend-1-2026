"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrouserRoute = void 0;
// trouser.route.ts
const express_1 = require("express");
const trouser_controller_1 = require("./trouser.controller");
const multer_config_1 = require("../../../config/multer.config");
const router = (0, express_1.Router)();
const uploadFields = multer_config_1.multerUpload.fields([
    { name: "productImages", maxCount: 10 },
    { name: "sizeChartImage", maxCount: 1 },
]);
// ✅ POST Routes
router.post("/create-trouser", uploadFields, trouser_controller_1.TrouserController.createTrouser);
// ✅ GET Routes
router.get("/categories", trouser_controller_1.TrouserController.getAllCategories); // 🔥 নতুন: সব ক্যাটাগরি
router.get("/category/:category", trouser_controller_1.TrouserController.getTrousersByCategory); // 🔥 নতুন: ক্যাটাগরি ভিত্তিক
router.get("/by-slug/:slug", trouser_controller_1.TrouserController.getTrouserBySlug);
router.get("/", trouser_controller_1.TrouserController.getAllTrousers);
router.get("/:id", trouser_controller_1.TrouserController.getTrouserDetails);
// ✅ PATCH Routes
router.patch("/:id", uploadFields, trouser_controller_1.TrouserController.updateTrouser);
// ✅ DELETE Routes
router.delete("/:id", trouser_controller_1.TrouserController.deleteTrouser);
exports.TrouserRoute = router;
