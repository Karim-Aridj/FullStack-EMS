import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { getProfile, UpdateProfile } from "../controllers/profileController.js";


const profileRouter = Router();


profileRouter.get("/", protect, getProfile)
profileRouter.post("/", protect, UpdateProfile)


export default profileRouter;