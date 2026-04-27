import { type Request, type Response, type NextFunction } from "express";
import { createBook, getBookById } from "../services/bookService";
import { HttpError } from "../utils/httpError";

export const rpcGetBookHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { id } = req.body;
    if (!id) {
      throw new HttpError(400, "id is required");
    }

    const book = await getBookById(id);
    res.status(200).json({ result: book });
  } catch (error) {
    next(error);
  }
};

export const rpcCreateBookHandler = async (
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
    res.status(201).json({ result: book });
  } catch (error) {
    next(error);
  }
};
