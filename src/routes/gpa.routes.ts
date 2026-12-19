import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middlware.js";
import { courses_validation } from "../middlewares/courses.middleware.js";
import { manage_semesters_courses } from "../controllers/gpa.controller.js";


export const gpaRouter = Router();

gpaRouter.get("/me");

gpaRouter.post("/add_term_courses", verifyToken, courses_validation, manage_semesters_courses);