// src/middleware/validationRequest.ts
import { NextFunction, Request, Response } from "express";
import { ZodObject } from "zod";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const validateRequest = (ZodSchema: ZodObject<any>) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // 🔥 Form-data parsing (existing)
      if (req.body && req.body.data) {
        try {
          req.body = JSON.parse(req.body.data);
        } catch (parseError) {
          console.error("Failed to parse req.body.data:", parseError);
          return res.status(400).json({
            success: false,
            message: "Invalid JSON in form data",
            errorSources: [],
          });
        }
      }

      // 🔥 Check if schema has "body" key
      const schemaKeys = Object.keys(ZodSchema.shape);
      const hasBodyKey = schemaKeys.includes("body");

      if (hasBodyKey) {
        // 🔥 Wrapper format — wrap body/params/query
        const parsed = await ZodSchema.parseAsync({
          body: req.body || {},
          params: req.params || {},
          query: req.query || {},
        });
        req.body = parsed.body;
      } else {
        // 🔥 Direct format — সরাসরি body validate
        req.body = await ZodSchema.parseAsync(req.body || {});
      }

      next();
    } catch (error) {
      next(error);
    }
  };