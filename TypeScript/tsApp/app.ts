import express from "express";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env";
import router from "./routes/index";
import { notFoundHandler } from "./middlewares/notFound";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

// middleware
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());

// routes
app.use("/api", router);

// 404 & error handling
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
