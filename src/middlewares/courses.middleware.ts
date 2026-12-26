import { Request, Response, NextFunction } from "express";
import { COURSES } from "../models/courses.js";


const VALID_TERMS = new Set([1, 2, 3]);
const VALID_GRADES = new Set(['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'P', 'F']);

interface CleanCourse {
  course_id: string;
  grade: string;
}

export const courses_validation = (req: Request, res: Response, next: NextFunction) => {

    const { year, term, courses } = req.body;
    const currentYear = new Date().getFullYear();

    if (typeof year !== 'number' || !Number.isInteger(year) || year < 2020 || year > currentYear + 1) {
        return res.status(400).json({ message: 'Invalid academic year' });
    }

    if (typeof term !== 'number' || !VALID_TERMS.has(term) || term > 3 || term < 1) {
        return res.status(400).json({ message: 'Term must be 1 (Fall), 2 (Spring), or 3 (Summer)' });
    }

    if (!Array.isArray(courses)) {
        return res.status(400).json({ message: 'Courses must be a non-empty array' });
    }

    if (courses.length > 8) {
        return res.status(400).json({ message: 'Too many courses in a single semester' });
    }

    const seenCourses = new Set<string>();
    const cleanCourses: CleanCourse[] = [];

    for (const item of courses) {
        if (!item || typeof item !== 'object') {
            return res.status(400).json({ message: 'Each course must be an object' });
        }

        const { course_id, grade } = item;

        if (typeof course_id !== 'string' || !Object.prototype.hasOwnProperty.call(COURSES, course_id)) {
            return res.status(400).json({ message: `Invalid course_id: ${course_id}` });
        }

        if (typeof grade !== 'string' || !VALID_GRADES.has(grade)) {
            return res.status(400).json({ message: `Invalid grade for ${course_id}` });
        }

        if (seenCourses.has(course_id)) {
            return res.status(400).json({ message: `Duplicate course in the same semester: ${course_id}` });
        }

        seenCourses.add(course_id);
        cleanCourses.push({ course_id, grade });
    }

    req.body = { year, term, courses: cleanCourses };

    next();
}