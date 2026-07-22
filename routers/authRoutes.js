import express from "express";
import { handleSignUp, handleLogIn } from "../controllers/authControllers.js";

const router = express.Router();

router.get("/signup", (req, res) => { res.render("signup") });
router.get("/login", (req, res) =>{ res.render("login") });
router.post("/signup", handleSignUp);
router.post("/login", handleLogIn)

export default router;