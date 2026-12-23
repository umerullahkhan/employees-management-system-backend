import { Router } from "express";
import { rateLimit } from 'express-rate-limit'
import signupController from "../controllers/signup.controller";
import validatesignUp from "../middlewares/validate.signup";

const router = Router();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 15, 
    ipv6Subnet: 56, 
})

router.post("/signup", limiter, validatesignUp, signupController);

export default router;