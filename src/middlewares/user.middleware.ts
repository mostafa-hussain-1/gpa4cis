import { Request, Response, NextFunction } from "express";
import { AuthRequest } from "./auth.middlware.js";
import { User } from "../models/users.js";
import bcrypt from "bcrypt";



export const usernameValidation = async (req: Request, res: Response, next: NextFunction) => {

    const username = req.body.username;

    if (typeof username !== 'string') {
        return res.status(400).json({ message: "Please Enter a valid username" })
    }

    const cleanUserName = username.trim().toLowerCase();
    try {

        if (cleanUserName.length < 3 || cleanUserName.length > 25) {
            return res.status(400).json({ message: 'Username must be between 3 and 25 characters' });
        }
        
        if (/\s/.test(cleanUserName)) {
            return res.status(400).json({ message: 'Username cannot contain spaces' });
        }
        
        const exist = await User.exists({ userName: cleanUserName });
        if (exist) {
            return res.status(409).json({ message: "Username already exists" });
        }
    } catch(error) {
        if ((error as any)?.code === 11000) {
            return res.status(409).json({ message: 'Username already exists' });
        }
        return res.status(500).json({ message: "Internal Server Error", details: error });
    }
    req.body.username = cleanUserName;
    next();
}

export const isPasswordValid = async (req: Request, res: Response, next: NextFunction) => {
    const password = req.body.password;

    if (!password) {
        return res.status(400).json({ message: "Password is required" });
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9])\S{8,}$/;
    
    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            message: "Weak password, Password must contain at least 8 characters, capital letter, small letter, numbers and special letters" 
        });
    }

    try {
        const salt = await bcrypt.genSalt(10);
        req.body.password = await bcrypt.hash(password, salt);
    } catch (error) {
        return res.status(500).json({message: "Internal Server Error", error: error})
    }

    next();
}

export const isCorrectPassword = async (req: AuthRequest, res: Response, next: NextFunction) => {

    let { oldPassword } = req.body;
    const id = req.user?.id
    
    const user: any = await User.findById(id).select('+password')
    
    const isPasswordValid = await bcrypt.compare(oldPassword, user.password)
    
    if (!isPasswordValid) {
        return res.status(400).json({message: "Old password is incorrect"})
    }

    next()
}