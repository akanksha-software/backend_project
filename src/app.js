import express from "express"
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cookieParser());

app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") ||
        "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders:["Content-type","Authorization"],
}))

//importing routes
import healhCheckRouter from "./routes/healthCheck.route.js"
import authRouter from "./routes/auth.route.js"

app.use("/api/v1/healthcheck", healhCheckRouter);
app.use("/api/v1/auth/", authRouter)






export default app;