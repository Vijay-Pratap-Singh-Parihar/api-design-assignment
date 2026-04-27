import { Schema, model, type Document } from "mongoose";

export interface BookDocument extends Document {
  title: string;
  author: string;
}

const bookSchema = new Schema<BookDocument>(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
  },
  { timestamps: true },
);

export const Book = model<BookDocument>("Book", bookSchema);
