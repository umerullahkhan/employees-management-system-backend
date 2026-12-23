import pool from "../config/db";

async function taskSetup() {

    await pool.query(`
        CREATE TABLE IF NOT EXISTS employee.tasks (
            id SERIAL PRIMARY KEY,
            task VARCHAR(255) NOT NULL,
            status VARCHAR(20) NOT NULL DEFAULT 'pending',
            due_date DATE NOT NULL,

            employee_id INTEGER NOT NULL
                REFERENCES employee.employees(employee_id)
                ON DELETE CASCADE
        )
    `);

    console.log("TASK TABLE CREATED")

}

export default taskSetup