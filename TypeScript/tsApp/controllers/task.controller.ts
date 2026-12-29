import {Request , Response} from "express";
import * as service from "../services/task.service";

export const createTask=async (req:Request , res:Response)=>{
    const task=await service.createTask(req.body);

    res.status(201).json({
        success:true,
        data:task
    });
};

export const getTasks=async(req:Request , res:Response)=>{
    const tasks=await service.getTasks();

    res.status(200).json({
        success:true,
        data:tasks
    });
};

export const getTask = (async (req: Request, res: Response) => {
  const task = await service.getTask(req.params.id as string);

  res.json({ success: true, data: task });
});

export const updateTask = (async (req: Request, res: Response) => {
  const task = await service.updateTask(req.params.id as string, req.body);

  res.json({ success: true, data: task });
});

export const deleteTask = (async (req: Request, res: Response) => {
  await service.deleteTask(req.params.id as string);

  res.json({ success: true, message: "Task deleted" });
});