import { registerSchema } from "../validators/auth.validator";
import { registerUser } from "../services/auth.service";
import { success } from "zod";

export const register = async(req, res)=>{

    try{const result = registerSchema.safeParse(req.body)      

if(!result.success){
    return res.status(400).json({
        success: false,
        message: "Validation falied",
        error: result.error.issues.map(issues => ({
            field: issues.path.join("."),
            message: issues.message
        }))
    })
}

const user = await registerUser(result.data)

return res.status(201).json({
    success: true,
    message: "User register successfull",
    data: user
})}
catch(error){
    return res.status(error.statusCode || 500).json({
        success: false,
        message: error.statusCode ?error.message : "Internal Server error"
    })
}
}