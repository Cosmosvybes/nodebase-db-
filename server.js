import express from "express";
import { router } from "./routes/route.js";
import bodyParser from "body-parser";

const app = express();
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use("/api", router);

export default app;
