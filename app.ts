import "dotenv/config";
import express from "express";
import authRouter from "./routers/authRouter.js";


const app = express();

app.use(express.json());


app.set("trust proxy", 1); // trust first proxy

import session from "express-session";
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || "default_secret",
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false },
});

app.use(sessionMiddleware);

app.use(authRouter);



const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log("Server is running on port", PORT));