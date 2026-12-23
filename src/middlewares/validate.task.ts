import { Request , Response , NextFunction } from "express";

async function validateTaskUpdate(req : Request , res : Response , next : NextFunction) {
    
    const {task , due_date, employee_id} = req.body

    if (!task || !due_date || !employee_id) {
        res.json({ message: "required fields are not provided" })
        return
    }

    next()

}

export default validateTaskUpdate