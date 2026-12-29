import mongoose from "mongoose";

const connectDB = async() => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}/loginForm`)
        console.log(`\n MongoDB Connected !!!! DB Host : ${connectionInstance.connection.host}`);
        
    } catch (error) {
        console.error("MongoDb connection error", error);
        
    }
}

export default connectDB