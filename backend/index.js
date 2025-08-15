import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import { connectDB } from './config/connectDB.js'
import authRouter from './routes/authRoutes.js'
import userRouter from './routes/userRoutes.js'
import categoryRouter from './routes/categoryRoutes.js'
import companyRouter from './routes/companyRoutes.js'
import jobRouter from './routes/jobRoutes.js'
import applicationRouter from './routes/applicationRouter.js'

dotenv.config()

const app = express()

const allowedOrigins = ["http://localhost:5173"]

app.use(express.json())
app.use(cors({ origin: allowedOrigins, credentials: true }))
app.use(cookieParser())

// connection to DB
connectDB()

app.get("/", (req, res) => {
  res.send("Hello")
})

app.use("/uploads", express.static("uploads"))
app.use("/auth", authRouter)
app.use("/user", userRouter)
app.use("/category", categoryRouter)
app.use("/company", companyRouter)
app.use("/job", jobRouter)
app.use("/application", applicationRouter)

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
})