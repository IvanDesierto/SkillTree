import express from "express";
import roadmapRoutes from "./routes/roadmapRoutes.js";
import achievementRoutes from "./routes/achievementRotes.js";
const app = express();

const PORT = 3000


app.use("/api/achievements", achievementRoutes);

app.use("/api/roadmaps", roadmapRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
})