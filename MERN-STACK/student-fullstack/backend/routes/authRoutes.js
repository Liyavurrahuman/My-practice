
         //MY CODE 


// import express from 'express';
// import pool from '../config/db.js';
// import bcrypt from 'bcrypt';

// const router = express.Router();

// // /login API

// router.post('/login', async (req, res) => {
  

//   try {
//     const { email, password } = req.body;

//     if (!email || !password) {
//       return res.status(401).json({ message: 'Invalid credentials' });
//     }
// //find user by email

// const result = await pool.query
// (
//     'SELECT * FROM project_users WHERE email = $1', [email]
// );
//    if (result.rows.length === 0) {
//         return res.status(401).json
//         ({ message: 'Invalid credentials' });

//    }
// //verify password

//         const ismatch = await bcrypt.compare(password, result.rows[0].password);
//         if (!ismatch) {
//             return res.status(401).json
//             ({ message: 'Invalid credentials' });
//         }
        
//         res.status(200).json
//         ({ message: 'Login successful',
//             user:{
//               user_id:user.user_id,
//                email:user.email }
//         });

//   }
//         catch (error) {
//           console.log(error.message);
//           res.status(500).json({ 
//             message: 'Server error' 
//           });
//         }
// }
// );
// export default router;




                    //AI CODE



import express from 'express';
import pool from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

// Login API

router.post('/login', async (req, res) => {

    try {

        const { email, password } = req.body;

        // Check empty fields
        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password required'
            });
        }

        // Find user by email
        const result = await pool.query(
            'SELECT * FROM project_users WHERE email = $1',
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        // Get user details
        const user = result.rows[0];

        // Verify password
        const isMatch = await bcrypt.compare(
            password,
            user.password_hash
        );

        if (!isMatch) {
            return res.status(401).json({
                message: 'Invalid credentials'
            });
        }

        // Login successful
        // res.status(200).json({
        //     message: 'Login successful',

        //     user: {
        //         user_id: user.user_id,
        //         email: user.email
        //     }
        // });

        //create JWT token
        const token = jwt.sign(
            { user_id: user.user_id, 
                email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

       // Send token in response
        res.status(200).json({
            message: 'Login successful',
            token: token,
            user: {
                user_id: user.user_id,
                email: user.email
            }
        }); 





    } catch (error) {

        console.log('Login error:', error.message);

        res.status(500).json({
            message: 'Server error'
        });

    }

});

export default router;

