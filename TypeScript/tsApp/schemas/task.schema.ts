import { z } from "zod";

export const createTaskSchema = z.object({
    body: z.object({
        title: z.string().trim().min(2),
        description: z.string().optional().nullable(),
        status: z.enum(["to-do", "in-progress", "done"]).optional().default("to-do"),
        priority: z.enum(["low", "medium", "high"]).optional().default("medium")
    }),
});

export const updateTaskSchema = z.object({
    params: z.object({
        id: z.string().regex(/^[0-9a-fA-F]{24}$/),
    }),
    body: z.object({
        title: z.string().min(3).optional(),
        description: z.string().optional(),
        status: z.enum(["todo", "in-progress", "done"]).optional(),
        priority: z.enum(["low", "medium", "high"]).optional(),
    }).refine(d => Object.keys(d).length > 0),
});