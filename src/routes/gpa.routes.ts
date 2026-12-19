import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middlware.js";
import { courses_validation } from "../middlewares/courses.middleware.js";
import { get_my_stats, manage_semesters_courses } from "../controllers/gpa.controller.js";


export const gpaRouter = Router();

gpaRouter.get("/me", get_my_stats);

gpaRouter.post("/add_term_courses", verifyToken, courses_validation, manage_semesters_courses);