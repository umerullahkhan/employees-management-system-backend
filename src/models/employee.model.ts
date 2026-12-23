import pool from "../config/db";

async function createEmployee(name: string, department: string, experience: string, userId: number) {

    const result = await pool.query(
        `
        INSERT INTO employee.employees
        (name, department, experience, employee_id)
        VALUES ($1,$2,$3,$4)
        RETURNING *
        `,
        [name, department, experience, userId]

    );

    return result.rows[0]

};

async function getEmployee(id: number) {

    const result = await pool.query(`
        SELECT * FROM employee.employees
        WHERE employee_id = $1
    `,
        [id]
    );


    return result.rows

};

async function deleteEmployee(userId: number) {

    const result = await pool.query(
        `
        DELETE FROM employee.employees
        WHERE employee_id = $1
        RETURNING *
        `,
        [userId]
    );


    return result.rows[0]

};

// -----------------------------------------------------------------------

async function getAllEmployees(pgNum : number) {

    const offset = (pgNum - 1) * 3

    const result = await pool.query(`
        SELECT * FROM employee.employees
        ORDER BY employee_id 
        LIMIT 3 OFFSET $1 
        `,
        [offset]
    )

    return result.rows

}

async function updateSalary(employee_id: number , salary : number) {
    
    const result = await pool.query(`
        UPDATE employee.employees
        SET salary = $2
        WHERE employee_id = $1  
        RETURNING *
        `,
        [employee_id,salary]
    )
    return result.rows
}


async function searchEmployee(name: string) {
    
    const result = await pool.query(`
        SELECT * FROM employee.employees
        WHERE name ILIKE $1         
        `,
        [`%${name}%`]
    )

    return result
}


export {
    createEmployee,
    getEmployee,
    deleteEmployee,
    getAllEmployees,
    updateSalary,
    searchEmployee
}