import { Schema, model, type Document } from "mongoose";

export interface ArtistDocument extends Document {
  name: string;
  genre: string;
  albumCount: number;
  username: string;
}

const artistSchema = new Schema<ArtistDocument>(
  {
    name: { type: String, required: true, trim: true },
    genre: { type: String, required: true, trim: true },
    albumCount: { type: Number, required: true, min: 0 },
    username: { type: String, required: true, unique: true, trim: true },
  },
  { timestamps: true },
);

export const Artist = model<ArtistDocument>("Artist", artistSchema);
