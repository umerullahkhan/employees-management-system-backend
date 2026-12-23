import { Router } from "express";
import { rateLimit } from 'express-rate-limit'
import  loginController  from "../controllers/login.controller";
import validateLogin from "../middlewares/validate.login";

const router = Router()

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 15, 
    ipv6Subnet: 56, 
})


router.post(`/login`, limiter, validateLogin, loginController)

export default router