import { User } from "../models/user.model";
import { generateAccessToken } from "./token.service";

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

export const loginUser = async({email, password})=>{
    const user = await User.findOne({email})

    if(!user){
        throw new Error("Invalid email or password")
    }

    const isPasswordValid = await user.comparePassword(password)

    if(!isPasswordValid){
        throw new Error("Invalid email or password")
    }

    const accessToken = generateAccessToken(user._id)

    return{
        user:{
            id:user._id,
            name:user.name,
            email:user.email
        },
        accessToken
    }
}
