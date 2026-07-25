"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderModel = void 0;
// order.model.ts
const mongoose_1 = require("mongoose");
const orderSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: 'User' },
    email: { type: String },
    orderedItems: [
        {
            _id: false,
            product: { type: String, ref: 'Trouser', required: true },
            productName: { type: String, required: true }, // ✅ নতুন
            productImage: { type: String }, // ✅ নতুন
            category: { type: String }, // ✅ নতুন
            quantity: { type: Number, required: true },
            price: { type: Number, required: true },
            size: { type: String },
            color: { type: String }, // ✅ নতুন
        }
    ],
    totalPrice: { type: Number, required: true },
    grandTotal: { type: Number },
    trackingId: { type: String },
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
    courierName: { type: String },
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
