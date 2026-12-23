import pool from "../config/db";

async function createUser(email: string, password: string) {

    const result = await pool.query(
        `
    INSERT INTO register.signup
    (email , password)        
    VALUES($1,$2)
    RETURNING *
    `,
    [email , password]
    )

    // console.log(result);

    return result.rows[0]

}

export default createUser