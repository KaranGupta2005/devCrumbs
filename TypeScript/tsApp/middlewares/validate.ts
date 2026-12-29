import { Request, Response, NextFunction} from "express";
import {ZodType} from "zod";

export const validate=(schema:ZodType)=>
(req:Request , res:Response , next:NextFunction)=>{
    const result=schema.safeParse({
        body:req.body,
        params:req.params,
        query:req.query
    })
}