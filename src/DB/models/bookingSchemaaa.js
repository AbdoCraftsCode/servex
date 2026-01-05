// models/Booking.js
import mongoose from "mongoose";
import { nanoid } from "nanoid"; // لتوليد رقم طلب يونيك ديناميك (قم بتثبيت nanoid لو مفيش)

const bookingSchema = new mongoose.Schema(
    {
      
        client: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // معرف مقدم الخدمة
        provider: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User", // أو "Provider" حسب موديلك
            required: true
        },

        // معرف الخدمة
        service: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Serviceee",
            required: true
        },

        // التاريخ والوقت المطلوب
        appointmentDateTime: {
            type: Date,
            required: true
        },

        // موقع العميل
        location: {
            address: {
                type: String,
                required: true,
                trim: true
            },
            latitude: {
                type: Number,
                required: true
            },
            longitude: {
                type: Number,
                required: true
            }
        },

        // عدد النقاط المستبدلة
        pointsRedeemed: {
            type: Number,
            default: 0,
            min: [0, "عدد النقاط لا يمكن أن يكون سالبًا"]
        },

        // قيمة النقاط بالفلوس (مثل 100 ريال لـ 200 نقطة)
        pointsValue: {
            type: Number,
            default: 0,
            min: [0, "قيمة النقاط لا يمكن أن تكون سالبة"]
        },

        // كود الخصم (اختياري)
        discountCode: {
            type: String,
            trim: true,
            default: null
        },

        // السعر النهائي بعد الخصومات (يُحسب تلقائيًا)
        finalPrice: {
            type: Number,
        
            min: [0, "السعر النهائي لا يمكن أن يكون سالبًا"]
        },

        // حالة الطلب
        status: {
            type: String,
            enum: [
                "Pending",      // Pending
             "Accepted",        // Accepted
               "On the way",    // On the way
                "Started",
                     "Cancelled",
                // Started
             "In progress" ,        // In progress
             "Completed"         // Completed
            ],
            default: "Pending"
        },
        contestEntry: { type: Boolean, default: false }, // هل دخل المسابقة؟
        contestId: { type: mongoose.Schema.Types.ObjectId, ref: "Contest" }, // أي مسابقة؟

        // رقم الطلب اليونيك الديناميك (مثل: BK-123ABC456)
        orderNumber: {
            type: String,
            unique: true,
        
        }
    },
    { timestamps: true }
);

// Pre-save hook لتوليد رقم الطلب اليونيك تلقائيًا
bookingSchema.pre("save", async function (next) {
    if (!this.orderNumber) {
        let uniqueNumber;
        do {
            uniqueNumber = `BK-${nanoid(9).toUpperCase()}`; // مثال: BK-ABC123DEF
            const existing = await mongoose.models.Bookinggggg.findOne({ orderNumber: uniqueNumber });
            if (!existing) break;
        } while (true);
        this.orderNumber = uniqueNumber;
    }
    next();
});

// Indexes لتحسين البحث
bookingSchema.index({ client: 1 });
bookingSchema.index({ provider: 1 });
bookingSchema.index({ service: 1 });
bookingSchema.index({ status: 1 });


export const BookingModel = mongoose.model("Bookinggggg", bookingSchema);