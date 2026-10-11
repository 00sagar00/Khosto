import express from "express";
import {
  loginUser,
  registerUser,
  loginAdmin,
} from "../controllers/UserController.js";

const userRouter = express.Router();

//user registration route
userRouter.post("/register", registerUser);

//user login route

userRouter.post("/login", loginUser);

//admin login route
userRouter.post("/admin", loginAdmin);

export default userRouter;
