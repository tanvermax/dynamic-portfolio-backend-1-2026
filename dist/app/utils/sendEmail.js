"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendAdminNotification = exports.sendOrderConfirmation = exports.sendEmail = void 0;
/* eslint-disable @typescript-eslint/no-explicit-any */
const ejs_1 = __importDefault(require("ejs"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const path_1 = __importDefault(require("path"));
const env_1 = require("../config/env");
const AppError_1 = __importDefault(require("../errorHelper/AppError"));
const transporter = nodemailer_1.default.createTransport({
    secure: false,
    auth: {
        user: env_1.envVarse.EMAIL_SENDER.SMTP_USER,
        pass: env_1.envVarse.EMAIL_SENDER.SMTP_PASS
    },
    port: Number(env_1.envVarse.EMAIL_SENDER.SMTP_PORT),
    host: env_1.envVarse.EMAIL_SENDER.SMTP_HOST,
    tls: {
        rejectUnauthorized: false
    }
});
const sendEmail = (_a) => __awaiter(void 0, [_a], void 0, function* ({ to, subject, templateName, templateData, attachments }) {
    try {
        const templatePath = path_1.default.join(__dirname, `templates/${templateName}.ejs`);
        const html = yield ejs_1.default.renderFile(templatePath, templateData);
        const info = yield transporter.sendMail({
            from: env_1.envVarse.EMAIL_SENDER.SMTP_FORM,
            to: to,
            subject: subject,
            html: html,
            attachments: attachments === null || attachments === void 0 ? void 0 : attachments.map(attachment => ({
                filename: attachment.filename,
                content: attachment.content,
                contentType: attachment.contentType
            }))
        });
        console.log(`✉️ Email sent to ${to}: ${info.messageId}`);
    }
    catch (error) {
        console.log("email sending error", error.message);
        throw new AppError_1.default(401, "Email error");
    }
});
exports.sendEmail = sendEmail;
// ✅ অর্ডার কনফার্মেশন ইমেইল (ইউজারের জন্য)
const sendOrderConfirmation = (order) => __awaiter(void 0, void 0, void 0, function* () {
    const { email, shippingAddress, orderedItems, grandTotal, totalPrice, paymentStatus, _id } = order;
    yield (0, exports.sendEmail)({
        to: email,
        subject: `অর্ডার কনফার্মেশন #${_id}`,
        templateName: "order-confirmation",
        templateData: {
            orderId: _id,
            name: shippingAddress.name || "প্রিয় গ্রাহক",
            items: orderedItems.map((item) => ({
                name: item.productName,
                size: item.size,
                quantity: item.quantity,
                price: item.price,
            })),
            totalPrice: grandTotal || totalPrice,
            shippingAddress: shippingAddress,
            paymentMethod: "Cash on Delivery",
            paymentStatus: paymentStatus,
        },
    });
});
exports.sendOrderConfirmation = sendOrderConfirmation;
// ✅ অ্যাডমিন নোটিফিকেশন ইমেইল
const sendAdminNotification = (order) => __awaiter(void 0, void 0, void 0, function* () {
    const adminEmail = env_1.envVarse.ADMIN_EMAIL || "admin@ekdaam.com";
    yield (0, exports.sendEmail)({
        to: adminEmail,
        subject: `🔔 নতুন অর্ডার #${order._id}`,
        templateName: "order-admin",
        templateData: {
            orderId: order._id,
            customerName: order.shippingAddress.name,
            customerEmail: order.email,
            customerPhone: order.shippingAddress.phone,
            items: order.orderedItems.map((item) => ({
                name: item.productName,
                size: item.size,
                quantity: item.quantity,
                price: item.price,
            })),
            totalPrice: order.grandTotal || order.totalPrice,
            shippingAddress: order.shippingAddress,
            paymentMethod: "Cash on Delivery",
            paymentStatus: order.paymentStatus,
        },
    });
});
exports.sendAdminNotification = sendAdminNotification;
