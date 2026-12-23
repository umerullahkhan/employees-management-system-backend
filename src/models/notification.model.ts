import pool from "../config/db";

async function notiModel() {

    const result = await pool.query(`
        INSERT INTO employee.notification(employee_id)
        SELECT employee_id from employee.tasks
        where status = 'pending'
        RETURNING *
        `)
}

export default notiModel