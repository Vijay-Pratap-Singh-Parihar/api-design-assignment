import { Types } from "mongoose";
import { Book, type BookDocument } from "../models/Book";
import { HttpError } from "../utils/httpError";

interface CreateBookInput {
  title: string;
  author: string;
}

export const createBook = async (payload: CreateBookInput): Promise<BookDocument> => {
  return Book.create(payload);
};

export const getBookById = async (id: string): Promise<BookDocument> => {
  if (!Types.ObjectId.isValid(id)) {
    throw new HttpError(400, "invalid book id");
  }

  const book = await Book.findById(id);
  if (!book) {
    throw new HttpError(404, "book not found");
  }
  return book;
};
