import mongoose from "mongoose";

const mainCategorySchema = new mongoose.Schema(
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
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }
    },
    { timestamps: true }
);

export const MainCategoryModel = mongoose.model(
    "MainCategoryyy",
    mainCategorySchema
);
