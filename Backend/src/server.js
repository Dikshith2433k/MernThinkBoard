import express from  "express"
import cors from "cors";
import dotenv from "dotenv";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import ratelimit from "./config/upstash.js";
import ratelimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app=express();
const PORT=process.env.PORT || 5001;

app.use(cors(
    {
        origin:"http://localhost:5173",
    }
));
app.use(express.json()) 
app.use(ratelimiter);

app.use("/api/notes",notesRoutes);

connectDB().then(
app.listen(5001,()=>{
    console.log("Server Started on PORT : 5001");
})
); // after Database connection,app should start.