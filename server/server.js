import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import workplaceRoutes from "./routes/workplaceRoutes.js";
import accommodationRoutes from "./routes/accommodationRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api/workplaces", workplaceRoutes);
app.use("/api/accommodations", accommodationRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Welcome to WorkNest API",
    status: "Backend is running"
  });
});

app.listen(PORT, () => {
  console.log(`WorkNest server running on http://localhost:${PORT}`);
});