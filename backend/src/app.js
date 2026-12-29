import express from 'express'
import cors from 'cors'
import router from './routes/index.route.js'

const app = express()

app.use(cors({
    origin:process.env.CORS,
    credentials: true
}))
app.use(express.json())
app.use(express.urlencoded())

app.use("/api/v1/", router)

export default app