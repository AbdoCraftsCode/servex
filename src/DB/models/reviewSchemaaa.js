// models/Review.js
import mongoose from "mongoose";
import { ServiceModelll } from "./serviceSchemaaa.js";

// Schema للصور (مثل الصور في الخدمة)
const imageSchema = new mongoose.Schema(
    {
        secure_url: { type: String, required: true },
        public_id: { type: String, required: true }
    },
    { _id: false }
);

const reviewSchema = new mongoose.Schema(
    {
        // معرف الخدمة المقيّمة
        service: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Serviceee", // حسب اسم موديل الخدمة عندك
            required: true
        },

        // معرف صاحب الخدمة (المقدم)
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // أو "Provider" حسب موديلك
            required: true
        },

        // معرف الذي قام بالتقييم (العميل)
        reviewer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // التقييم (نجوم من 1 إلى 5)
        rating: {
            type: Number,
            required: true,
            min: [1, "التقييم يجب أن يكون على الأقل 1"],
            max: [5, "التقييم لا يمكن أن يتجاوز 5"]
        },


        booking: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Bookinggggg",
       
        },
        // تعليق أو مراجعة نصية (اختياري)
        comment: {
            type: String,
            trim: true,
            default: ""
        },

        // صور قبل الخدمة (اختياري - مصفوفة صور)
        beforeImages: [imageSchema],

        // صور بعد الخدمة (اختياري - مصفوفة صور)
        afterImages: [imageSchema],

        // حالة التقييم (مثل مفعل/معطل لو عايز مراجعة إدارية)
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

// Indexes لتحسين الأداء
reviewSchema.index({ service: 1 });
reviewSchema.index({ provider: 1 });
reviewSchema.index({ reviewer: 1 });
reviewSchema.index({ rating: -1 }); // لترتيب حسب التقييم

// Pre-save hook لو عايز تحدث متوسط التقييم في الخدمة تلقائيًا
reviewSchema.post("save", async function (doc) {
    try {
        // استخدم اسم الموديل اللي سجلته بالضبط
        const Review = mongoose.model("Review"); // اسم الموديل "Review" زي ما سجلته

        const reviews = await Review.find({ service: doc.service });

        const totalRatings = reviews.length;
        const avgRating = totalRatings > 0
            ? reviews.reduce((sum, rev) => sum + rev.rating, 0) / totalRatings
            : 0;

        await ServiceModelll.findByIdAndUpdate(doc.service, {
            averageRating: parseFloat(avgRating.toFixed(1)),
            ratingsCount: totalRatings
        });
    } catch (error) {
        console.error("خطأ في تحديث متوسط التقييم:", error);
        // مش هنرمي error عشان ميوقفش الـ save
    }
});

export const ReviewModel = mongoose.model("Review", reviewSchema);