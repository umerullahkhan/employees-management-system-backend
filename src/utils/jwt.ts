import jwt from "jsonwebtoken";

function generateToken(email: string, role: string, userId: number) {

    const token = jwt.sign(
        {
            email: email,
            role: role,
            id: userId
        },
        process.env.JWT_SECRET as string,
        { expiresIn: "1h" }
    );

    return token;
}

export default generateToken;