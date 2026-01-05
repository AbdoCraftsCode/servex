
import mongoose from "mongoose";

const contestSchema = new mongoose.Schema({
    name: { type: String, required: true }, // مثل "مسابقة الأسبوع 1 - يناير 2026"
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    prizeType: {
        type: String,
        enum: ["service_upgrade", "discount_percentage", "discount_fixed", "cashback", "free_service"],
        required: true
    },
    prizeValue: { type: Number }, // مثل 20 لـ 20% أو 100 لـ 100 ريال
    targetServiceUpgrade: { type: mongoose.Schema.Types.ObjectId, ref: "Serviceee" }, // لو الجائزة ترقية لخدمة معينة
    winnersCount: { type: Number, default: 1 }, // عدد الفائزين
    winners: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // الفائزين بعد السحب
    isActive: { type: Boolean, default: true },
    status: {
        type: String,
        enum: ["upcoming", "running", "finished"],
        default: "upcoming"
    }
}, { timestamps: true });

export const ContestModel = mongoose.model("Contest", contestSchema);