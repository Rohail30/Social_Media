import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./src/config/dbConnection.js";
import authRoute from './src/routes/authRoute.js';
import cookieParser from "cookie-parser";

dotenv.config();
connectDB();

// securityMiddleware(app);

const app = express();
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res)=> {
    res.send("Hello");
});

app.use('/api/auth', authRoute);

app.listen(process.env.PORT, () => {
    console.log("Server is running!");
});