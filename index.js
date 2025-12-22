import express from "express";
import { userRouter } from "./users/users.js";

const port = 8000;
const app = express();

// app.use((req, res, next) => {
//   console.log("Time", Date.now());
//   next();
// });

app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).send(err.message);
});

app.all("/hello", (req, res, next) => {
  console.log("All");
  next();
});

// const cb = (req, res, next) => {
//   console.log("CB");
//   next();
// };

app
  .route("/hello")
  .get((req, res) => {
    // res.status(201).send({ success: true });
    // res.status(200).json({ success: true });
    // res.download("/test.pdf", "tessst.pdf");
  })
  .post((req, res) => {
    res.send("Привет");
  });

app.use("/users", userRouter);

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
