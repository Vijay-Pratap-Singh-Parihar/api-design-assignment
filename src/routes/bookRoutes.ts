import { Router } from "express";
import { createBookHandler, getBookByIdHandler } from "../controllers/bookController";

export const bookRouter = Router();

bookRouter.get("/:id", getBookByIdHandler);
bookRouter.post("/", createBookHandler);
