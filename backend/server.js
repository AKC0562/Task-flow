import app from "./src/app.js"
import 'dotenv/config'
import connectDB from "./src/config/db.js"
const port = process.env.PORT || 8000




connectDB().then(()=>{
    app.listen(port,()=>{
    console.log(`Server is running on http://localhost:${port}`);
    
})
}
).catch((err)=>{
    console.log("MongoDb connection failed",err)
})