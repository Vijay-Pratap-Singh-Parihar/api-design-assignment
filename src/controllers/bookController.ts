import { type Request, type Response, type NextFunction } from "express";
import { createBook, getBookById } from "../services/bookService";
import { HttpError } from "../utils/httpError";

export const createBookHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { title, author } = req.body;
    if (!title || !author) {
      throw new HttpError(400, "title and author are required");
    }

    const book = await createBook({ title, author });
    res.status(201).json(book);
  } catch (error) {
    next(error);
  }
};

export const getBookByIdHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const id = String(req.params.id ?? "");
    const book = await getBookById(id);
    res.status(200).json(book);
  } catch (error) {
    next(error);
  }
};
