import {
    createEmployee,
    getEmployee,
    deleteEmployee,
    getAllEmployees,
    updateSalary,
    searchEmployee
}
    from "../models/employee.model";

import { getPendingTasks } from "../models/file.model";

import { Employee } from "../types/employee.types";

import { Request, Response } from "express";


async function createEmployeeController(req: Request, res: Response) {

    const { name, department, experience }: Employee = req.body

    const user = (req as any).user;

    const employee = await createEmployee(
        name,
        department,
        experience,
        user.id
    )

    res.json(employee)

}

async function getEmployeeController(req: Request, res: Response) {

    const user = (req as any).user;
    const pgNum = Number(req.query.page)

    if (user.role === "admin") {

        const employees = await getAllEmployees(pgNum)
        res.json(employees)

        return

    }

    const employee = await getEmployee(user.id)

    const pendingTask = await getPendingTasks(user.id)

    res.json({
        employee,
        pendingTask
    })

}


async function getSearchController(req: Request, res: Response) {

    const name = req.body.name;

    const search = await searchEmployee(name);

    res.json(search);

}


async function deleteEmployeeController(req: Request, res: Response) {

    const user = (req as any).user;

    if (user.role === "admin") {

        const id = Number(req.params.id)

        const employee = await deleteEmployee(
            id
        )
        res.json(employee)

        return
    }

    const id = user.id

    const employee = await deleteEmployee(id)

    res.json(employee)

}

async function updateSalaryController(req: Request, res: Response) {

    const user = (req as any).user;

    if (user.role === "admin") {

        const { employee_id, salary } = req.body

        const employee = await updateSalary(employee_id, salary)

        if (!employee) {
            return res.sendStatus(404).json({ error: "Employee not found" })
        }

        res.json(employee)

        return
    }

    res.json({ message: "only admin can change this!" })

}

export {
    createEmployeeController,
    getEmployeeController,
    deleteEmployeeController,
    updateSalaryController,
    getSearchController
};