import pool from "../config/db";

async function registerSetup() {

    await pool.query(`
        CREATE SCHEMA IF NOT EXISTS register
    `);

    await pool.query(`
        CREATE TABLE IF NOT EXISTS register.signup(
            id SERIAL PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            role VARCHAR(20) NOT NULL DEFAULT 'employee'
        )
    `);

    console.log("SIGNUP SCHEMA AND TABLE CREATED");
}

export default registerSetup;