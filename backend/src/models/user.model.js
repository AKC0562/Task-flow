import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: [8, "Password must be at least 8 characters long"]
    },
    avatar:{
        type: String,
    },
    isActive:{
        type: Boolean,
        default: true
    }
},{
    timestamps: true
})

export const User = mongoose.model("User", userSchema);
