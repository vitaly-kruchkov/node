import express from "express";

const userRouter = express.Router();

userRouter.post("/login", (reg, res) => {
  res.send("login");
});

userRouter.post("/register", (reg, res) => {
  res.send("register");
});

export { userRouter };
