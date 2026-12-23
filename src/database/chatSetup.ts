import pool from "../config/db";

async function chatSetup() {
    
    await pool.query(`
        CREATE SCHEMA IF NOT EXISTS office
        `),
    await pool.query(`
        CREATE TABLE IF NOT EXISTS office.groups(
        id SERIAL PRIMARY KEY,
        department VARCHAR(255) UNIQUE NOT NULL
        )
        `)

    await pool.query(`
        CREATE TABLE IF NOT EXISTS office.group_members(
        id SERIAL PRIMARY KEY ,
        group_id INTEGER
            REFERENCES office.groups(id),
        user_id INTEGER
            REFERENCES register.signup(id),    

        UNIQUE (group_id, user_id)    
        )
        `)    

    await pool.query(`
        
        `)    

        console.log("office schema and groups , group_members table created");
        
}

export default chatSetup
