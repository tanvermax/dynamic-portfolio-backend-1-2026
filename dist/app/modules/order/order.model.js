"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderModel = void 0;
// order.model.ts
const mongoose_1 = require("mongoose");
const orderSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
    orderedItems: [
        {
            _id: false,
            // ⚠️ খেয়াল রাখবেন: আপনার Product Model-এর নাম Mongoose-এ যেভাবে রেজিস্টার্ড (যেমন 'Alldata' বা 'Product') হুবহু সেটাই ref-এ দিতে হবে।
            product: { type: mongoose_1.Schema.Types.ObjectId, ref: 'Trouser', required: true },
            quantity: { type: Number, required: true },
            price: { type: Number, required: true },
            size: { type: String }
        }
    ],
    totalPrice: { type: Number, required: true },
    status: {
        type: String,
        enum: ['Pending', 'Paid', 'Shipped', 'Completed', 'Cancelled'],
        default: 'Pending'
    },
    paymentStatus: {
        type: String,
        enum: ['Pending', 'Success', 'Failed'],
        default: 'Pending'
    },
    trackingId: { type: String },
    courierName: { type: String },
    grandTotal: { type: Number },
    transactionId: { type: String },
    shippingAddress: {
        name: { type: String },
        phone: { type: Number },
        address: { type: String },
        shippingArea: {
            type: String,
            enum: ['inside', 'outside']
        }
    }
}, {
    timestamps: true
});
orderSchema.index({ userId: 1 });
orderSchema.index({ status: 1 });
orderSchema.index({ createdAt: -1 });
exports.OrderModel = (0, mongoose_1.model)('Order', orderSchema);
