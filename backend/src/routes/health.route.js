import { Router } from "express";
import { success } from "zod";

const heathRoute = Router()

heathRoute.get("/",(req,res)=>{
    res.status(200)
    .json({
        success: true,
        message: "Task flow API is running",
        status: "OK"
    })
})

export default heathRoute