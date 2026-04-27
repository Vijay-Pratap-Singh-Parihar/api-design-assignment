import { type Request, type Response, type NextFunction } from "express";
import { createArtist, getArtistByName, listArtists } from "../services/artistService";
import { HttpError } from "../utils/httpError";
import { parsePagination } from "../utils/validation";

export const getArtistsHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { offset, limit } = parsePagination(req.query.offset, req.query.limit);
    const result = await listArtists(offset, limit);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const createArtistHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { name, genre, albumCount, username } = req.body;

    if (!name || !genre || albumCount === undefined || !username) {
      throw new HttpError(400, "name, genre, albumCount, and username are required");
    }

    if (typeof albumCount !== "number" || albumCount < 0) {
      throw new HttpError(400, "albumCount must be a non-negative number");
    }

    const artist = await createArtist({ name, genre, albumCount, username });
    res.status(201).json(artist);
  } catch (error) {
    next(error);
  }
};

export const getArtistByNameHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const artistName = String(req.params.artistname ?? "");
    const artist = await getArtistByName(artistName);
    res.status(200).json(artist);
  } catch (error) {
    next(error);
  }
};
