import pool from "../config/db";

async function createTask(task: string, due_date: string, employee_id: number) {
    const result = await pool.query(`
     INSERT INTO employee.tasks
        (task, due_date, employee_id)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [task, due_date, employee_id]
    )

    return result.rows[0];

}

// ------------------------------------------------------

async function getPendingTasks(userId: number) {

    const result = await pool.query(
        `
        SELECT tasks.*
        FROM employee.tasks
        JOIN employee.employees
        ON tasks.employee_id = employees.employee_id
        WHERE employees.employee_id = $1
        AND tasks.status = 'pending'
        `,
        [userId]
    );

    return result.rows;
}

// ----------------------------------------------------

async function updateTaskStatus(
    taskId: number,
    userId: number,
    status: string
) {
    const result = await pool.query(
        `
        UPDATE employee.tasks
        SET status = $1
        FROM employee.employees
        WHERE employee.tasks.id = $2 
        AND employee.tasks.employee_id = employee.employees.employee_id
        AND employee.employees.employee_id = $3
        RETURNING employee.tasks.*
        `,
        [status, taskId, userId]
    );

    return result.rows[0];
}

export {
    createTask,
    getPendingTasks,
    updateTaskStatus
}

// update task mai FROM employee.employees yeh id include kr rahi hai 