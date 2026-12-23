import { Request, Response, NextFunction } from "express";

async function validateSignUp(req: Request, res: Response, next: NextFunction) {

    const { email, password } = req.body

    if (!email || !password) {
        res.json({ message: "required fields are not provided" })
        return
    }
    next()
}

export default validateSignUp