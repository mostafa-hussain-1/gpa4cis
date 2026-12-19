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
    semesters: {
        type: [
            {
                year: {
                    type: Number,
                    required: true,
                },
                term: {
                    type: Number,
                    enum: [1, 2, 3],
                    required: true,
                },
                courses: [
                    {
                        course_id: { type: String, required: true },
                        grade: { type: String, required: true },
                        _id: false,
                    },
                ],
            },
        ],
        default: [],
    },
    requirements: {
        humanRights: { type: Boolean, default: false },
        summerTraining1: { type: Boolean, default: false },
        summerTraining2: { type: Boolean, default: false },
    },
}))