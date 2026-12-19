import { Request, Response,  } from "express";
import { AuthRequest } from "../middlewares/auth.middlware.js";
import { User } from '../models/users.js';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"



export const create_user = async (req: Request, res: Response) => {

    const { user_name, password } = req.body;

    try {
        const newUser = new User({
            user_name,
            password,
        })

        await newUser.save();

        const token = jwt.sign(
            { id: newUser._id }, 
            process.env.JWT_SECRET as string, 
            { expiresIn: '30d' }
        );

        return res.status(201).json({
            message: "Created Successfully",
            token,
            user: newUser
        });
    } catch (error) {
        console.error("Error creating user:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const changePass = async (req: AuthRequest, res: Response) => {
    const id = req.user;
    const { password } = req.body;

    try {
        const updatedUser = await User.findByIdAndUpdate(id, {password: password}, { returnDocument: 'after'});

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ message: "Password changed succsessfully" });
    } catch(error) {
        console.error("Error updating password:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

export const logIn = async (req: Request, res: Response) => {

    try {

        const { userName, password } = req.body;

        const cleanUserName = userName.trim().toLowerCase();
        
        if (!cleanUserName || !password) {
            return res.status(400).json({message: "Please enter username and password"})
        }

        const user = await User.findOne({ cleanUserName }).select('+password');

        if (!user) {
            return res.status(400).json({message: "Username or password is incorrect"})
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({message: "Username or password is incorrect"})
        }

        const token = jwt.sign(
            { id: user._id }, 
            process.env.JWT_SECRET as string, 
            { expiresIn: '30d' }
        );

        user.password = ""

        return res.status(200).json({
            message: "Log in successfuly",
            token,
            user: user
        });

    }
    catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }

}