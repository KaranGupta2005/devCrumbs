import { Task } from "../models/task.model";
import { AppError } from "../errors/AppError";

export const createTask = async (data: any) => {
    const task = await Task.create(data);

    return task;
};

export const getTasks = async () => {
    const tasks = await Task.find().sort({ createdAt: -1 });

    return tasks;
};

export const getTask = async (id: string) => {
    const task = await Task.findById(id);
    if (!task) {
        throw new AppError("Task Not Found , Invalid ID", 404);
    }

    return task;
}

export const updateTask = async (id: string, data: any) => {
    const task = await Task.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true
    });

    if (!task) {
        throw new AppError("Task Not Found", 404);
    }

    return task;
}

export const deleteTask = async (id: string) => {
    const task = await Task.findByIdAndDelete(id);

    if (!task) throw new AppError("Task not found", 404);
};