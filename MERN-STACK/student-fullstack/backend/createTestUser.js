

// import pool from "./config/db.js";
// import bcrypt from "bcrypt";


// async function createTestUser() {
//     try{
//         const email="liya@gmail.com";
//         const password="liya123";
//         const hashedPassword=await bcrypt.hash(password,10);


//         await pool.query(
//             `INSERT INTO project_users
//             (email,password_hash) 
//             VALUES ($1,$2)
//             ON CONFLICT (email) DO NOTHING`,
//             [email,hashedPassword]
//         );
//         console.log("Test user created successfully");
//     }

//     catch(error){
//         console.log("Error creating test user",error);
//     }
//     finally{
//         await pool.end();
//     }
// }

// createTestUser();





             //  AI CODE


import pool from "./config/db.js";
import bcrypt from "bcryptjs";

async function createTestUser() {
    try {

        const email = "liya@gmail.com";
        const password = "liya123";

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            `INSERT INTO project_users
            (email, password_hash)
            VALUES ($1, $2)
            ON CONFLICT (email)
            DO UPDATE SET password_hash = EXCLUDED.password_hash
            RETURNING user_id, email`,
            [email, hashedPassword]
        );

        console.log("Test user created successfully!");
        console.log(result.rows);

    } catch (error) {

        console.error("Error creating test user:", error.message);

    } finally {

        await pool.end();

    }
}

createTestUser();             
