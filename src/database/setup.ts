import pool from "../config/db";

async function setup() {

    await pool.query(`
        CREATE SCHEMA IF NOT EXISTS employee
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS employee.employees (
            name VARCHAR(20) NOT NULL,
            department VARCHAR(30) NOT NULL,
            experience VARCHAR(20) NOT NULL,
            salary NUMERIC(11,0) NOT NULL DEFAULT 0 ,
            role VARCHAR(20) NOT NULL DEFAULT 'employee',
            employee_id INTEGER UNIQUE
                REFERENCES register.signup(id)
        )
    `);

    console.log("Schema and table created");
}

export default setup;
