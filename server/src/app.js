import express from "express"
import userRouter from "../src/routes/user.route.js";
import cors from "cors";
import { errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/v1/users", userRouter);

app.use(errorHandler);

export default app;