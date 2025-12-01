import express from  "express"
import cors from "cors";
import dotenv from "dotenv";
import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import ratelimit from "./config/upstash.js";
import ratelimiter from "./middleware/rateLimiter.js";
import path from "path"

dotenv.config();

const app=express();
const PORT=process.env.PORT || 5001;
const __dirname=path.resolve()

app.use(express.json()) ;
app.use(ratelimiter);

if(process.env.NODE_ENV !== "production")
{
    app.use(cors(
        {
            origin:"http://localhost:5173",
        }
    ));
}


app.use("/api/notes",notesRoutes);

if(process.env.NODE_ENV === "production")
{
    app.use(express.static(path.join(__dirname,"../Frontend/dist")));

    app.get("*",(req,res)=>{
        res.sendFile(path.join(__dirname,"../Frontend/dist/index.html"));
    })
}

connectDB().then(
app.listen(5001,()=>{
    console.log("Server Started on PORT : 5001");
})
); // after Database connection,app should start.