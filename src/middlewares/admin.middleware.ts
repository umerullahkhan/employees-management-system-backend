import { Request , Response , NextFunction } from "express";

export function adminMiddleware(req : Request , res :Response , next : NextFunction ) {
 
    const user = (req as any).user;

    if (user.role !== "admin") {
        
        return res.status(403).json(
            "only admin can access it"
        )
    }

    next()

}