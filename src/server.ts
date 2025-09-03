import express, { Express,} from "express"
import "dotenv/config"
import { userRouter } from "./routes/userRoute";
import { connectDB } from "./config/db";
import cors from "cors"


const app: Express = express();
const port = process.env.PORT
connectDB()


app.use(express.json())
app.use(cors())

app.use("/api", userRouter)

app.listen(port, () => {
    console.log (`Our port is here http://localhost:${port}`)
});