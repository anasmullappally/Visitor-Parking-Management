import express from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/", (req, res) => {
  res.send("Welcome to the Visitor Parking Management System API");
});

export default app;
