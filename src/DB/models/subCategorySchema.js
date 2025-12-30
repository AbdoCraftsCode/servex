import mongoose from "mongoose";

const subCategorySchema = new mongoose.Schema(
    {
        name: {
            en: { type: String, required: true, trim: true },
            ar: { type: String, required: true, trim: true }
        },
        description: {
            en: { type: String, required: true, trim: true },
            ar: { type: String, required: true, trim: true }
        },
        image: {
            secure_url: { type: String },
            public_id: { type: String }
        },
        mainCategory: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "MainCategoryyy",
            required: true
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { timestamps: true }
);

export const SubCategoryModel = mongoose.model(
    "SubCategoryyy",
    subCategorySchema
);
