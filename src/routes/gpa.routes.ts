import { Router } from "express";


export const gpaRouter = Router();

gpaRouter.get("/me");

gpaRouter.patch("/add_term_courses");