import { User } from "../models/user.model";

export const registerUser = async(userData)=>{
    const {name,email,password} = userData

    const existingUser = await User.findOne({email})

    if(existingUser){
        const error = new Error("Email already registered")
        error.statusCode = 409
        throw error
    }

    try {

        const user = await User.create({
            name,
            email,
            password
        })

        return {
            id: user._id,
            name: user.name,
            email: user.email,
            createdAt : user.createdAt
        }
        
    } catch (error) {
        if(error.code === 1100){
            const dublicateError = new Error("Email already registered")
            dublicateError.statusCode = 409
            throw dublicateError
        }
    }
}