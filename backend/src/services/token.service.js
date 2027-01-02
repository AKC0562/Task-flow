import jwt from 'jsonwebtoken'

export const generateAccessToken = (userId)=>{
    const secret = process.env.JWT_ACCESS_SECRET

    if(!secret){
        throw new Error("JWT is missing!")
    }

    const token = jwt.sign(
        {
            sub: userId.toString()
        },
        secret,
        {
            expiresIn: "15m"
        }
    )
    return token
}