import Router from "express";
import { create_user, changePass, logIn } from "../controllers/user_auth.controller.js";
import { verifyToken } from "../middlewares/auth.middlware.js";
import { isCorrectPassword, isPasswordValid, usernameValidation } from "../middlewares/user.middleware.js";


export const userRouter = Router();


userRouter.post("/signup", usernameValidation, isPasswordValid, create_user);


userRouter.patch("/changepassword", verifyToken, isCorrectPassword, isPasswordValid, changePass);


userRouter.post("/login", logIn);