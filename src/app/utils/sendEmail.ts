/* eslint-disable @typescript-eslint/no-explicit-any */
import ejs from "ejs";
import nodemailer from "nodemailer";
import path from "path";
import { envVarse } from "../config/env";
import AppError from "../errorHelper/AppError";

const transporter = nodemailer.createTransport({
    secure: false,
    auth: {
        user: envVarse.EMAIL_SENDER.SMTP_USER,
        pass: envVarse.EMAIL_SENDER.SMTP_PASS
    },
    port: Number(envVarse.EMAIL_SENDER.SMTP_PORT),
    host: envVarse.EMAIL_SENDER.SMTP_HOST,
    tls: {
        rejectUnauthorized: false 
    }
})

interface SendEmailOptions {
    to: string,
    subject: string;
    templateName: string;
    templateData?: Record<string, any>
    attachments?: {
        filename: string,
        content: Buffer | string,
        contentType: string
    }[]
}

export const sendEmail = async ({
    to,
    subject,
    templateName,
    templateData,
    attachments
}: SendEmailOptions) => {
    try {
        const templatePath = path.join(__dirname, `templates/${templateName}.ejs`)
        const html = await ejs.renderFile(templatePath, templateData)
        const info = await transporter.sendMail({
            from: envVarse.EMAIL_SENDER.SMTP_FORM,
            to: to,
            subject: subject,
            html: html,
            attachments: attachments?.map(attachment => ({
                filename: attachment.filename,
                content: attachment.content,
                contentType: attachment.contentType
            }))
        })
        console.log(`✉️ Email sent to ${to}: ${info.messageId}`);
    } catch (error: any) {
        console.log("email sending error", error.message);
        throw new AppError(401, "Email error")
    }
}

// ✅ অর্ডার কনফার্মেশন ইমেইল (ইউজারের জন্য)
export const sendOrderConfirmation = async (order: any) => {
    const { email, shippingAddress, orderedItems, grandTotal, totalPrice, paymentStatus, _id } = order;

    await sendEmail({
        to: email,
        subject: `অর্ডার কনফার্মেশন #${_id}`,
        templateName: "order-confirmation",
        templateData: {
            orderId: _id,
            name: shippingAddress.name || "প্রিয় গ্রাহক",
            items: orderedItems.map((item: any) => ({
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
};

// ✅ অ্যাডমিন নোটিফিকেশন ইমেইল
export const sendAdminNotification = async (order: any) => {
    const adminEmail = envVarse.ADMIN_EMAIL || "admin@ekdaam.com";

    await sendEmail({
        to: adminEmail,
        subject: `🔔 নতুন অর্ডার #${order._id}`,
        templateName: "order-admin",
        templateData: {
            orderId: order._id,
            customerName: order.shippingAddress.name,
            customerEmail: order.email,
            customerPhone: order.shippingAddress.phone,
            items: order.orderedItems.map((item: any) => ({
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
};