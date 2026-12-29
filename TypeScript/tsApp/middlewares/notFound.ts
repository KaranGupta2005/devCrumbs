import { AppError } from "../errors/AppError";

export const notFoundHandler=()=>{
    throw new AppError("Route not found" , 404);
};