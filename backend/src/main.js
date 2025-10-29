import express from "express";
import { config } from "./config/config.js";
import cors from "cors";
import userRouter from "./router/user.js";
import { connectDB } from "./config/bdConnect.js";

const PORT = config.app.port;
const app = express();
app.use(express.json());
app.use(cors());

await connectDB();

app.get("/", (req, res) => {
  res.send("Server is running....");
});
const prefix = "/api/v1";
app.use(`${prefix}/user`, userRouter);
app.listen(PORT, () => {
  console.log("Server running on port:" + PORT);
});
