import { Router } from "express";
const router = Router();
import AuthRoutes from "./AuthRoutes.js";
import UserRoutes from "./UserRoutes.js";

router.use("/api", AuthRoutes);
router.use("/api", UserRoutes);


export default router;