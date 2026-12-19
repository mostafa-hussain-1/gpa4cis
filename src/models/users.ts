import { Schema, model } from "mongoose";

export const User = model("User", new Schema ({
    user_name: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
        minlength: 3,
        maxlength: 25,
        match: [/^\S+$/, "Username cannot contain spaces"],
    },
    password: {
        type: String,
        required: true,
        select: false,
    },
    courses: {
        type: [{
            course_id: {
                type: String,
                required: true,
            },
            grade: {
                type: String,
                required: true,
            },
            semester: {
                type: Number,
                requierd: false,
            },
        }],
        required: false,
    }
}))