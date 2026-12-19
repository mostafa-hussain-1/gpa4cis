import { Request, Response,  } from "express";
import { AuthRequest } from "../middlewares/auth.middlware.js";
import { User } from '../models/users.js';


export const manage_semesters_courses = async (req: AuthRequest, res: Response) => {
    const id = req.user;
    const { year, term, courses } = req.body;

    try {

        if (courses.length === 0) {
            const updatedUser = await User.findByIdAndUpdate(
                id,
                { $pull: { semesters: { year, term } } },
                { returnDocument: 'after' }
            );
            if (!updatedUser) return res.status(404).json({ message: 'User not found' });
        }

        let updatedUser = await User.findOneAndUpdate(
        {
            _id: id,
            semesters: { $elemMatch: { year, term } },
        },
        {
            $set: { 'semesters.$.courses': courses },
        },
        { returnDocument: 'after' }
        );

        if (!updatedUser) {
            updatedUser = await User.findByIdAndUpdate(
                id,
                {
                    $push: {
                        semesters: {
                            $each: [{ year, term, courses }],
                            $sort: { year: 1, term: 1 },
                        },
                    },
                },
                { returnDocument: 'after' }
            );
        }
        
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
    
        return res.status(201).json({ semesters: updatedUser.semesters });
    } catch(error) {
        return res.status(500).json({ message: "Internal serval error" });
    }
};

