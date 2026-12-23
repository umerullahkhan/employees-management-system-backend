import { Request, Response } from "express";
import bcrypt from "bcrypt";
import createUser from "../models/signup.model";
import generateToken from "../utils/jwt";

async function signupController(req: Request, res: Response) {

    try {

        const { email, password } = req.body;

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await createUser(email, hashedPassword);

        const token = generateToken(user.email, user.role, user.id);

        res.status(201).json({
            message: "User registered successfully",
            token: token
        });

    } catch (error) {

        console.log(error);


        res.status(500).json({
            message: "Registration failed"
        });

    }
}

export default signupController;