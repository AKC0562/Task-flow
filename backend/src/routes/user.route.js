import { Router } from "express";
import { authentication } from "../middlewares/auth.middleware";

const userRoute = Router()

userRoute.get("/profile",authentication,()=>{

})