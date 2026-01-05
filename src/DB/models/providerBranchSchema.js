// models/ProviderBranch.js
import mongoose from "mongoose";

const providerBranchSchema = new mongoose.Schema(
    {
        // معرف مقدم الخدمة (الـ Provider)
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",  // أو "User" حسب اسم موديل مقدم الخدمة عندك
            required: true
        },

        // اسم الفرع الذي يكتبه مقدم الخدمة يدويًا (مثل: فرع الملقا، فرع جدة الفرعي...)
        branchName: {
            type: String,
            required: true,
            trim: true,
            maxlength: [100, "اسم الفرع لا يمكن أن يتجاوز 100 حرف"]
        },

        // المدينة التي يختارها مقدم الخدمة من الفروع الموجودة في جدول Branch
        city: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Branchcc",    // الـ Branch اللي عملناه سابقًا (cityName + location)
            required: true
        },

        // تاريخ إضافة هذا الفرع لمقدم الخدمة
        addedAt: {
            type: Date,
            default: Date.now   // يُملأ تلقائيًا بتاريخ اليوم عند الإنشاء
        },

        // حالة الفرع (مفعل / معطل) - اختياري لكن مفيد
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true } // يضيف createdAt و updatedAt تلقائيًا
);

// Indexes لتحسين الأداء
providerBranchSchema.index({ provider: 1 });
providerBranchSchema.index({ city: 1 });
providerBranchSchema.index({ provider: 1, city: 1 }); // composite index

export const ProviderBranchModel = mongoose.model("ProviderBranch", providerBranchSchema);