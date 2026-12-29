export const AppError extends Error{
    constructor(
        message:string,
        public statusCode:number=500
    ){
        super(message);
    }
}