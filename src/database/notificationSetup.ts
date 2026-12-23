import pool from "../config/db";

async function notificationSetup() {
    await pool.query(`
    CREATE TABLE IF NOT EXISTS employee.notification(
    id SERIAL,
    employee_id INTEGER NOT NULL
        REFERENCES employee.employees(employee_id)
        ON DELETE CASCADE,
    message VARCHAR(20) NOT NULL DEFAULT 'complete your task'
    )
    `)
}

export default notificationSetup