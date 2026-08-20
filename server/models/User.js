const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["farmer", "trader", "miller", "user", "admin"],
        required: true,
        default: "user"
    },
    phone: { type: String, default: "" },
    location: { type: String, default: "" },
    address: { type: String, default: "" },
    avatar: { type: String, default: "/images/account.png" },
    isActive: { type: Boolean, default: true },
    isVerified: { type: Boolean, default: true }
}, { timestamps: true });

userSchema.set("toJSON", {
    transform: (doc, ret) => {
        delete ret.password;
        return ret;
    }
});

module.exports = mongoose.model("User", userSchema);
