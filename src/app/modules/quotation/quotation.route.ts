import { Router } from "express";
import { quotationController } from "./quotation.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { Role } from "../user/user.interface";
import { validateRequest } from "../../middleware/validationRequest";
import { createQuotationZodSchema } from "./quotation.validation";

const router = Router();

router.post("/request", validateRequest(createQuotationZodSchema), quotationController.requestQuotation);

router.get("/all", cheakAuth(Role.ADMIN, Role.SUPER_ADMIN), quotationController.getAllQuotations);
router.patch("/respond/:id", cheakAuth(Role.ADMIN, Role.SUPER_ADMIN), quotationController.respondToQuotation);

export const QuotationRoutes = router;