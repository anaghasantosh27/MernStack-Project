import express from "express";
import { registerAdmin, loginAdmin } from "../controllers/adminControllers.js";

const router = express.Router();

router.post("/Register", registerAdmin);
router.post("/Login", loginAdmin); 

export default router;