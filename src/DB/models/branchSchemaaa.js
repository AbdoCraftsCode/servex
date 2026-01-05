// models/Branch.js
import mongoose from "mongoose";

const branchSchema = new mongoose.Schema(
    {
        cityName: {
            en: { type: String, required: true, trim: true }, // e.g., "Riyadh"
            ar: { type: String, required: true, trim: true }  // e.g., "الرياض"
        },
        location: {
            latitude: {
                type: Number,
                required: true,
                min: [-90, "خط العرض يجب أن يكون بين -90 و 90"],
                max: [90, "خط العرض يجب أن يكون بين -90 و 90"]
            },
            longitude: {
                type: Number,
                required: true,
                min: [-180, "خط الطول يجب أن يكون بين -180 و 180"],
                max: [180, "خط الطول يجب أن يكون بين -180 و 180"]
            }
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            // required: true
        }
    },
    { timestamps: true }
);

// Index لتحسين الـ geo queries في MongoDB
branchSchema.index({ location: "2dsphere" });

export const BranchModelll = mongoose.model("Branchcc", branchSchema);