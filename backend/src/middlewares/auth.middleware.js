import jwt from 'jsonwebtoken'
import { success } from 'zod'

export const authentication = (req,res,next)=>{
    try {const authHeader = req.header.authorization

    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({
            success:false,
            message:"Authentication token required"
        })
    }

    const token = authHeader.split(" ")[1]

    const decoded = jwt.verify(
        token,
        process.env.JWT_ACCESS_SECRET
    )
    req.user = {
        id: decoded.sub
    }
    next()}
    catch(error){
        return res.status(401).json({
            success:false,
            message:"Invaid or expired token"
        })
    }
}