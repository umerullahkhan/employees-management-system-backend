import { Request, Response } from "express";
import bcrypt from "bcrypt";
import findUser from "../models/login.model";
import generateToken from "../utils/jwt";

async function loginController(req: Request, res: Response) {

    try {

        const { email, password } = req.body;

        const user = await findUser(email);

        if (!user) {
            return res.status(401).json({
                message: "User not found"
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "wrong password"
            });
        }

        const token = generateToken(user.email, user.role, user.id);

        res.status(200).json({
            message: "Login successful",
            token: token
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Login failed"
        });

    }
}

export default loginController;