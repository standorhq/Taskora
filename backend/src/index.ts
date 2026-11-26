import "dotenv/config";
import cors from "cors";
import express from "express";
import session from "express-session";
import passport from "passport";
import { config } from "./config/app.config";
import connectDatabase from "./config/database.config";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import authRoutes from "./routes/auth.route";
import memberRoutes from "./routes/member.route";
import projectRoutes from "./routes/project.route";
import taskRoutes from "./routes/task.route";
import userRoutes from "./routes/user.route";
import workspaceRoutes from "./routes/workspace.route";
import "./config/passport.config";

const app = express();
const api = express.Router();

app.use(
  cors({
    origin: config.FRONTEND_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());
app.use(
  session({
    secret: config.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: config.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24,
    },
  })
);
app.use(passport.initialize());
app.use(passport.session());

api.use("/auth", authRoutes);
api.use("/user", userRoutes);
api.use("/workspace", workspaceRoutes);
api.use("/project", projectRoutes);
api.use("/task", taskRoutes);
api.use("/member", memberRoutes);
app.use(config.BASE_PATH, api);
app.use(errorHandler);

void connectDatabase().then(() => {
  app.listen(Number(config.PORT), () => {
    console.log(`Taskora API listening on port ${config.PORT}`);
  });
});
