import pool from "./config/db.js";
import bcrypt from "bcrypt";


async function createTestUser() {
    try{
        const email="liya@gmail.com";
        const password="liya123";
        const hashedPassword=await bcrypt.hash(password,10);


        await pool.query(
            `INSERT INTO project_users
            (email,password_hash) 
            VALUES ($1,$2)
            ON CONFLICT (email) DO NOTHING`,
            [email,hashedPassword]
        );
        console.log("Test user created successfully");
    }

    catch(error){
        console.log("Error creating test user",error);
    }
    finally{
        await pool.end();
    }
}

createTestUser();