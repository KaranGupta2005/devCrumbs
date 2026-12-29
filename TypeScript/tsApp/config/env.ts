import dotenv from "dotenv";
import {z} from "zod";

dotenv.config();

const envSchema=z.object({
    PORT:z.coerce.number().int().positive().default(5000),
    CORS_ORIGIN:z.string().default("http://localhost:5173"),
    MONGO_URL:z.string().min(1,"MONGO URL is required"),
    NODE_ENV:z.enum(["development" , "production" , "test"]).default("development")
});

export const env=envSchema.parse(process.env);

