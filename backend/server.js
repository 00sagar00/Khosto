import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudnary.js";
import userRouter from "./routes/UserRoute.js";
import productRouter from "./routes/ProductRoute.js";

//App config

const app = express();
const port = process.env.PORT || 9000;
connectDB();
connectCloudinary();

//Middlewares
app.use(express.json());
app.use(cors());

//api endpoints

app.use("/api/products", productRouter);
app.use("/api/users", userRouter);

app.get("/", (req, res) => res.send("API is running..."));

//listen
app.listen(port, () => console.log(`Listening on localhost:${port}`));
