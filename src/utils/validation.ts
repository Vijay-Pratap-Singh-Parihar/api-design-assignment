import { HttpError } from "./httpError";

export const parsePagination = (
  offsetValue: unknown,
  limitValue: unknown,
): { offset: number; limit: number } => {
  const offset = Number(offsetValue ?? 0);
  const limit = Number(limitValue ?? 10);

  if (!Number.isInteger(offset) || offset < 0) {
    throw new HttpError(400, "offset must be a non-negative integer");
  }

  if (!Number.isInteger(limit) || limit <= 0 || limit > 100) {
    throw new HttpError(400, "limit must be an integer between 1 and 100");
  }

  return { offset, limit };
};
