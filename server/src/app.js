import express from "express";
import { router as notesRoutes } from "./routes/routes.js";
import { errorHandlerMiddleware } from "./middleware/error-handler.js";
import { notFound } from "./middleware/not-found.js";
import dotenv from "dotenv";
import { connectDB } from "./db/connectDB.js";
import { rateLimiter } from "./middleware/rateLimiter.js";
import cors from "cors";
import path from "path";

const app = express();

dotenv.config({ quiet: true });

// if (process.env.NODE_ENV !== "production") {
//   app.use(
//     cors({
//       origin: "http://localhost:5173",
//     }),
//   );
// }

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

app.use(express.json());
app.use(rateLimiter);
app.use("/api/notes", notesRoutes);
const __dirname = path.resolve();
app.use(express.static(path.join(__dirname, "../client/dist")));
app.get("/{*splat}", (req, res) => {
  res.sendFile(path.join(__dirname, "../client", "dist", "index.html"));
});
// if (process.env.NODE_ENV === "production") {
// app.use(express.static(path.join(__dirname, "../client/dist")));
// app.get("/{*splat}", (req, res) => {
//   res.sendFile(path.join(__dirname, "../client", "dist", "index.html"));
// });
// }
app.use(errorHandlerMiddleware);
app.use(notFound);

const PORT = process.env.PORT || 5001;

const start = async () => {
  try {
    await connectDB(process.env.MONGO_URI);
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is listening on port ${PORT}...`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
