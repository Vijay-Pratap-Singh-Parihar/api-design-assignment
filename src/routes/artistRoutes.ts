import { Router } from "express";
import {
  createArtistHandler,
  getArtistByNameHandler,
  getArtistsHandler,
} from "../controllers/artistController";
import { basicAuthMiddleware } from "../middlewares/basicAuth";

export const artistRouter = Router();

artistRouter.use(basicAuthMiddleware);

artistRouter.get("/", getArtistsHandler);
artistRouter.post("/", createArtistHandler);
artistRouter.get("/:artistname", getArtistByNameHandler);
