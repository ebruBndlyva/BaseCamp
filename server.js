import express from "express";
import expressLayouts from "express-ejs-layouts";
import { fileURLToPath } from "url";
import { dirname } from "path";
import path from "path";
import DB from "./config/db.js";
import { homeRouter } from "./routes/homeRoutes.js";
import { authRouter } from "./routes/authRoutes.js";
import { projectRouter } from "./routes/projectRoutes.js";
import "./models/associations.js"
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 8080;


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(expressLayouts);
app.set("layout", "layout");
app.use(express.static(path.join(__dirname, "public")));

app.use("/", homeRouter);
app.use("/auth", authRouter);
app.use("/projects", projectRouter);

DB.sync({ force: false }).then(() => {
  app.listen(
    PORT,
    console.log("Server is running on port: http://localhost:" + PORT)
  );
});
