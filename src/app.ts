import express from "express";
import { graphqlHTTP } from "express-graphql";
import { graphQLSchema } from "./graphql/schema";
import { errorHandler } from "./middlewares/errorHandler";
import { requestLogger } from "./middlewares/requestLogger";
import { artistRouter } from "./routes/artistRoutes";
import { bookRouter } from "./routes/bookRoutes";
import { rpcRouter } from "./routes/rpcRoutes";

export const app = express();

app.use(express.json({ limit: "2mb" }));
app.use(requestLogger);

app.use("/artists", artistRouter);
app.use("/books", bookRouter);
app.use("/", rpcRouter);
app.use(
  "/graphql",
  graphqlHTTP({
    schema: graphQLSchema,
    graphiql: true,
  }),
);

app.use(errorHandler);
