import { Router } from "express";
import heathRoute from "./health.route.js";
const router = Router()

router.use("/health",heathRoute)

export default router