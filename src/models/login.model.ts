import pool from "../config/db";

async function findUser(email: string) {

    const result = await pool.query(
        `
        SELECT *
        FROM register.signup
        WHERE email = $1
        `,
        [email]
    );

    return result.rows[0];
}

export default findUser;