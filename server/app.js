import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";


const app = express();

dotenv.config();

app.use(cors());
app.use(express.json());
app.use(cookieParser());


export default app;
