import { Request, Response,  } from "express";
import { AuthRequest } from "../middlewares/auth.middlware.js";
import { User } from '../models/users.js';
import { brotliDecompressSync } from "node:zlib";


export const add_semester_courses = async (req: AuthRequest, res: Response) => {
    const id = req.user;
    const { year, term, courses } = req.body;

    try {

        const updatedUser = await User.findByIdAndUpdate(id, 
            {
                $push: {
                    semesters: { year, term, courses },
                },
            }, { returnDocument: 'after'}
        );
        
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
    
        return res.status(201).json({ semesters: updatedUser.semesters });
    } catch(error) {
        return res.status(500).json({ message: "Internal serval error" });
    }

};

