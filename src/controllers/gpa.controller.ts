import { Request, Response,  } from "express";
import { AuthRequest } from "../middlewares/auth.middlware.js";
import { User } from '../models/users.js';
import { calculateAcademicStats } from "../helpers/gpa_cala.js";


export const manage_semesters_courses = async (req: AuthRequest, res: Response) => {
    const id = req.user?.id;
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
        
        const stats = calculateAcademicStats (updatedUser.semesters, updatedUser.requirements);
    
        return res.status(200).json(stats);
    } catch(error) {
        return res.status(500).json({ message: "Internal serval error", error });
    }
};

export const get_my_stats = async (req: AuthRequest, res: Response) => {

    const id = req.user?.id;

    try {

        const user = await User.findById(id);

        if (!user) {
            return res.status(400).json({ message: "User not found." })
        }

        const stats = calculateAcademicStats (user.semesters, user.requirements);
    
        return res.status(200).json(stats);

    } catch (error) {

        return res.status(500).json({ message: "Internal serval error", error });
    }
}

export const updateRequirements = async (req: AuthRequest, res: Response) => {
  try {
    const id = req.user?.id;
    const { humanRights, summerTraining1, summerTraining2 } = req.body;

    const updates: Record<string, boolean> = {};
    if (typeof humanRights === 'boolean') updates['requirements.humanRights'] = humanRights;
    if (typeof summerTraining1 === 'boolean') updates['requirements.summerTraining1'] = summerTraining1;
    if (typeof summerTraining2 === 'boolean') updates['requirements.summerTraining2'] = summerTraining2;

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ message: 'No valid requirements provided' });
    }

    const updatedUser = await User.findByIdAndUpdate(
        id,
        { $set: updates },
        { returnDocument: 'after' }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    const stats = calculateAcademicStats (updatedUser.semesters, updatedUser.requirements);
    
    return res.status(200).json(stats);
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};