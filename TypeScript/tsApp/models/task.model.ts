import mongoose from "mongoose";
import { Schema } from "mongoose";
import { minLength } from "zod";

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minLength: 2
    },
    description: String,
    status: {
        type: String,
        enum: ["tod-do", "in-progress", "done"],
        default: "to-do"
    },
    priority: {
        type: String,
        enum: ["low", "medium", "high"],
        default: "medium"
    }
}, { timestamps: true });

export const Task=mongoose.model("Task" , taskSchema);