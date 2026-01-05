// models/Service.js
import mongoose from "mongoose";

const discountSchema = new mongoose.Schema(
    {

        type: {
            type: String,
            enum: ["percentage", "fixed"],
            required: true
        },
        // قيمة الخصم (مثل: 20 لـ 20% أو 50 لـ 50 ريال)
        value: {
            type: Number,
            required: true,
            min: [0, "قيمة الخصم لا يمكن أن تكون سالبة"]
        },
        // تاريخ بداية الخصم
        startDate: {
            type: Date,
            required: true
        },
        // تاريخ نهاية الخصم
        endDate: {
            type: Date,
            required: true
        },
        // هل الخصم مفعّل حاليًا أم لا
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { _id: false } // لا نحتاج _id منفصل للخصم
);

const serviceSchema = new mongoose.Schema(
    {
        // معرف مقدم الخدمة
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // أو "Provider" حسب موديلك
            required: true
        },

        // الفرع الذي تُقدَّم فيه الخدمة (من ProviderBranch)
        providerBranch: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ProviderBranch",
            required: true
        },

        // القسم الرئيسي (Main Category)
        mainCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "MainCategoryyy",
            required: true
        },

        // القسم الفرعي (Sub Category)
        subCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubCategoryyy",
            required: true
        },

        // اسم الخدمة (يمكن يكون مخصص من مقدم الخدمة)
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: [150, "اسم الخدمة لا يمكن أن يتجاوز 150 حرف"]
        },

        // وصف الخدمة
        description: {
            type: String,
            required: true,
            trim: true
        },

        averageRating: {
            type: Number,
            min: [0, "التقييم لا يمكن أن يكون سالبًا"],
            max: [5, "التقييم لا يمكن أن يتجاوز 5"],
            default: 0
        },

        // عدد المراجعات
        ratingsCount: {
            type: Number,
            default: 0
        },

        includes: [
            {
                type: String,
                trim: true
            }
        ],

        // تعليمات أو شروط الخدمة (Instructions / Notes / Requirements)
        instructions: {
            type: String,
            trim: true,
            default: ""
        },




        images: [
            {
                secure_url: { type: String, required: true },
                public_id: { type: String, required: true }
            }
        ],

        price: {
            type: Number,
            required: true,
            min: [0, "السعر لا يمكن أن يكون سالباً"]
        },

        // الخصم (اختياري)
        discount: {
            type: discountSchema,
            default: null // null يعني لا يوجد خصم
        },

        // حالة الخدمة (مفعلة أو معطلة من مقدم الخدمة)
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

// Indexes لتحسين الأداء والاستعلامات الشائعة
serviceSchema.index({ provider: 1 });
serviceSchema.index({ providerBranch: 1 });
serviceSchema.index({ mainCategory: 1 });
serviceSchema.index({ subCategory: 1 });
serviceSchema.index({ provider: 1, providerBranch: 1 });
serviceSchema.index({ "discount.isActive": 1, "discount.endDate": 1 }); // للخصومات النشطة

export const ServiceModelll = mongoose.model("Serviceee", serviceSchema);