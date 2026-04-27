import { Router } from "express";
import { rpcCreateBookHandler, rpcGetBookHandler } from "../controllers/rpcController";

export const rpcRouter = Router();

rpcRouter.post("/getBook", rpcGetBookHandler);
rpcRouter.post("/createBook", rpcCreateBookHandler);
