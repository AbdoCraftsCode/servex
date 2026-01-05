// models/Coupon.js
import mongoose from "mongoose";
import { nanoid } from "nanoid";

const couponSchema = new mongoose.Schema({
    code: {
        type: String,
        unique: true,
        required: true
    },
    type: {
        type: String,
        enum: ["percentage", "fixed"],
        required: true
    },
    value: {
        type: Number,
        required: true,
        min: 0
    },
    // صالح لكل الخدمات أو خدمة معينة؟
    applicableTo: {
        type: String,
        enum: ["all_services", "specific_service"],
        default: "all_services"
    },
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Serviceee",
        default: null
    },
    // من أنشأ الكوبون (المسابقة)
    createdByContest: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Contest"
    },
    // الفائز اللي حصل عليه
    winner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    // حالة الكوبون
    isUsed: {
        type: Boolean,
        default: false
    },
    usedAt: Date,
    usedInBooking: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Bookinggggg"
    },
    // تاريخ الانتهاء (اختياري - مثل 30 يوم من الفوز)
    expiresAt: {
        type: Date,
        required: true
    }
}, { timestamps: true });

couponSchema.index({ code: 1 });
couponSchema.index({ winner: 1 });
couponSchema.index({ isUsed: 1 });

export const CouponModel = mongoose.model("Coupon", couponSchema);