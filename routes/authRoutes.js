import express from "express";
import AuthController from "../controllers/authController.js";

import UserModel from "../models/userModel.js";
export const authRouter = express.Router();

authRouter.get("/login", AuthController.Login);
authRouter.get("/signup", AuthController.Register);




const router = express.Router();

// Register user
authRouter.post("/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;

    const existingUser = await UserModel.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).send("User already exists");
    }

  

    await UserModel.create({
      email,
      password,
      name,
    });

    res.status(201).send("User registered");
  } catch (error) {
    console.error(error);
    res.status(500).send("Server Error");
  }
});

export default router;

