



import mongoose, { Schema, Types, model } from "mongoose";

export const roletypes = { User: "User", Admin: "Admin", Owner: "Owner" };
export const providerTypes = { system: "system", google: "google" };

const userSchema = new Schema({
    fullName: { type: String,  },
    role: { type: String,  },
    email: { type: String, sparse: true, trim: true },
    phone: { type: String,  sparse: true, trim: true },

    // password: { type: String },
    isConfirmed: { type: Boolean, default: false },
    // carNumber: { type: Number, default: 0 },
    isAgree: { type: Boolean, default: false },

    // kiloPrice: { type: Number, default: 0 },
    totalPoints: { type: Number, default: 0 },
    // modelcar: { type: String, default: null },
    accountType: {
        type: String,
        enum: ['User', 'ServiceProvider', 'Owner', 'manager', 'staff','Admin'],
        // required: true
    },


    providerType: {
        type: String,
        enum: ["individual", "company"],
        // required: true
    },

    businessName: {
        type: String,
    
        trim: true
    },

    personalIdentity: {
        secure_url: { type: String, },
        public_id: { type: String,  }
    },

    businessRegister: {
        secure_url: { type: String,  },
        public_id: { type: String, }
    },



    fcmToken: { type: String, default: null },
    isOnline: { type: Boolean, default: false },
    isBlock: { type: Boolean, default: false },
    userId: String,
    // OTPs
    emailOTP: String,
    forgetpasswordOTP: String,
    attemptCount: Number,
    otpExpiresAt: Date,
    blockUntil: { type: Date },


    // Insurancedocuments: {
    //     secure_url: { type: String, default: null },
    //     public_id: { type: String, default: null }
    // },

    // profiePicture: {
    //     secure_url: { type: String, default: null },
    //     public_id: { type: String, default: null }
    // },


    profie: {
        secure_url: { type: String, default: null },
        public_id: { type: String, default: null }
    },




    lan: {
        type: String,
    
    },
    status: {
        type: String,
        enum: ["accepted", "rejected"],
        default: "rejected"
    },
    hasWonContest: { type: Boolean, default: false }, // لو فاز قبل كده
    lastContestWinDate: Date,
    pendingUpgrade: { // جائزة ترقية معلقة للحجز القادم
        type: mongoose.Schema.Types.ObjectId,
        ref: "Serviceee",
        default: null
    },


    address: {
        fullAddress: { type: String,  },

    },

    location: {
        latitude: { type: Number, },
        longitude: { type: Number,  }
    }

}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
}); 


const Usermodel = mongoose.model("User", userSchema);
userSchema.index({ location: "2dsphere" });
export default Usermodel;

export const scketConnections = new Map();
export const onlineUsers = new Map();
