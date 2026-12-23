import { Request, Response, NextFunction } from "express";
import { Employee } from "../types/employee.types";


async function validateCreateEmployee(req: Request, res: Response, next: NextFunction) {
    const { name, department }: Employee = req.body

    if (!name || !department) {
        return res.status(400).json({
            message: "Name and Department are required"
        })
    }

    next()

}

async function validateDeleteEmployee(req: Request, res: Response, next: NextFunction) {

    const id = Number(req.params.id)

    if (!id || id < 0) {
        
        return res.status(400).json({
            message:"Invalid employee id"
        })
    }
    next()
}

export{
    validateCreateEmployee,
    validateDeleteEmployee
}