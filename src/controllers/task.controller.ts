import { Request, Response } from "express";
import { Task } from "../types/taskTypes";
import {createTask,getPendingTasks,updateTaskStatus} from "../models/file.model";

async function createTaskController(req : Request, res : Response ) {
    
    const {task , due_date, employee_id} : Task = req.body

    const result = await createTask(task,due_date,employee_id)

    res.json(result)

}

async function getPendingTasksController(req : Request, res : Response ) {
    
    const user = (req as any).user

    const result = await getPendingTasks(user.id)

    res.json(result)
}

async function updateTaskController(req : Request, res : Response) {
    
    const user = (req as any).user
    const taskId = Number(req.params.id)
    const { status } = req.body

    const result = await updateTaskStatus(taskId,user.id,status)

    res.json(result)

}

export {
    createTaskController,
    getPendingTasksController,
    updateTaskController
}