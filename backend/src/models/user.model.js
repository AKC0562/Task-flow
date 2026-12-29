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


userSchema.pre("save",async function () {
    if(!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 12)
})

userSchema.method.compairPassword = async function(candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password)
}

export const User = mongoose.model("User", userSchema);
