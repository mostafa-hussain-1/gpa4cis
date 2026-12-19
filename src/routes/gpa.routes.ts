import { Router } from "express";
import { verifyToken } from "../middlewares/auth.middlware.js";
import { courses_validation } from "../middlewares/courses.middleware.js";
import { get_my_stats, manage_semesters_courses, updateRequirements } from "../controllers/gpa.controller.js";


export const gpaRouter = Router();

gpaRouter.get("/me", verifyToken, get_my_stats);

gpaRouter.post("/manage_courses", verifyToken, courses_validation, manage_semesters_courses);

gpaRouter.patch("/requirements", verifyToken, updateRequirements);