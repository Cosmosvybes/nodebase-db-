import { Router } from "express";
import { close, open, readdir, readFile, writeFile } from "fs";
import jwt from "jsonwebtoken";
export const router = Router();

router.get("/", (req, res) => {
  res.status(200).send({ res: "Hello world --people" });
});

router.post("/sign-in/user/account", (req, res) => {
  const { email, password } = req.body
  console.log(email, password);
  res.status(200).send({ email, password });

  // try {
  //   readdir(".", { encoding: "utf-16le" }, (err, files) => {
  //     if (err) throw err;
  //     if (!files.includes("auth.json")) {
  //       res.status(404).send({ response: "No Auth record found" });
  //     }
  //     readFile("auth.json", { encoding: "utf-8" }, (err, chunk) => {
  //       if (err) throw err;
  //       let authCred = JSON.parse(chunk);
  //       if (!authCred) return;
  //       const { email_, password_ } = authCred;
  //       if (email_ == email) {
  //         if (password_ === password) {
  //           const token = jwt.sign({ email }, "secret", { expiresIn: "1h" });
  //           authCred.token = token;
  //           console.log(token);
  //           // console.log("success::: auth passed!!!");
  //         } else {
  //           console.log("Incorrect password");
  //         }
  //       } else {
  //         console.log("Not past authenctication record found");
  //       }
  //     });
  //   });
  // } catch (error) {
  //   console.log(error);
  // }
});
