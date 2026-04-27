import { Artist, type ArtistDocument } from "../models/Artist";
import { HttpError } from "../utils/httpError";

interface CreateArtistInput {
  name: string;
  genre: string;
  albumCount: number;
  username: string;
}

export const listArtists = async (
  offset: number,
  limit: number,
): Promise<{ total: number; offset: number; limit: number; data: ArtistDocument[] }> => {
  const [data, total] = await Promise.all([
    Artist.find().skip(offset).limit(limit).sort({ createdAt: -1 }),
    Artist.countDocuments(),
  ]);

  return { total, offset, limit, data };
};

export const createArtist = async (
  payload: CreateArtistInput,
): Promise<ArtistDocument> => {
  try {
    return await Artist.create(payload);
  } catch (error: unknown) {
    const err = error as { code?: number };
    if (err.code === 11000) {
      throw new HttpError(409, "username already exists");
    }
    throw error;
  }
};

export const getArtistByName = async (
  artistName: string,
): Promise<ArtistDocument> => {
  const artist = await Artist.findOne({ name: artistName });
  if (!artist) {
    throw new HttpError(404, "artist not found");
  }
  return artist;
};
