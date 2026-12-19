import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middlware.js";
import { courses_validation } from "../middlewares/courses.middleware.js";
import { add_semester_courses } from "../controllers/gpa.controller.js";


export const gpaRouter = Router();

gpaRouter.get("/me");

gpaRouter.patch("/add_term_courses", verifyToken, courses_validation, add_semester_courses);