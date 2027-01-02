import { registerSchema } from "../validators/auth.validator.js";
import { registerUser } from "../services/auth.service.js";
import { loginUser } from "../services/auth.service.js";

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

export const login = async(req, res)=>{
    try {
        const{email,password} = req.body

        if(!email||!password){
            return res.status(400).json({
                success:false,
                message:"Email and password is required"
            })
        }

        const result = await loginUser({email,password})

        return res.status(200).jaon({
            success:true,
            message:"Login successfull",
            data:result
        })
    } catch (error) {
        return res.status(401).json({
            success: false,
            message:error.message
        })
    }
}