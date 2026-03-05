import mongoose, { Schema } from "mongoose";

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        minlength: 3
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'] // simple email validation
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    }
}, { timestamps: true }

);

export const User = mongoose.model("User", userSchema);