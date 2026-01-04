import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.route";
import reportRoutes from "./routes/reports.route";
import usersRoutes from "./routes/users.route";
import commentRoutes from "./routes/comments.route";
import statsRoutes from "./routes/stats.route";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/comments", commentRoutes);
app.use("/api/stats", statsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Serveur démarré sur le port ${PORT}`));
